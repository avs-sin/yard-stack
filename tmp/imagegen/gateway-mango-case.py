#!/usr/bin/env python3
"""One-shot Vercel AI Gateway gpt-image-2 edit. Does not print secrets."""

from __future__ import annotations

import json
from pathlib import Path

import httpx

ROOT = Path('/Users/lyonx/Projects/yard-stack')
CAN = ROOT / 'tmp/imagegen/tropical-mango.png'
PREV = ROOT / 'output/imagegen/tropical-mango-case-gateway.png'
OUT = ROOT / 'output/imagegen/tropical-mango-case-gateway-v2.png'
META = ROOT / 'output/imagegen/tropical-mango-case-gateway-v2-meta.json'

PROMPT = """Image 1 is the official Ghost Energy Tropical Mango can. Lock that artwork exactly.
Image 2 is a previous catalog attempt. Keep its studio, lighting, carton material, camera height, and three-quarter angle.
Fix only the pack-out. Image 2 is WRONG: it is an 18-can 3-across by 6-deep tray. Replace that with a real 24-count beverage shipper: SIX cans across the front row, FOUR rows deep, 6+6+6+6=24 identical Tropical Mango cans. No 3x6. No 5x5. No 18. No extra can outside the box.
Taller corrugated walls so cans sit down inside the case. Front-row labels face the camera.
quality: high. Square 1024. Light gray sweep. No 24 PACK badge, watermark, lifestyle, or other flavors."""


def load_env() -> dict[str, str]:
    env: dict[str, str] = {}
    for line in (ROOT / '.env.local').read_text().splitlines():
        if not line or line.startswith('#') or '=' not in line:
            continue
        key, value = line.split('=', 1)
        env[key.strip()] = value.strip().strip('"').strip("'")
    return env


def main() -> None:
    env = load_env()
    token = env.get('AI_GATEWAY_API_KEY') or env.get('VERCEL_OIDC_TOKEN')
    if not token:
        raise SystemExit('missing AI_GATEWAY_API_KEY or VERCEL_OIDC_TOKEN')
    if not CAN.exists():
        raise SystemExit(f'missing reference can: {CAN}')
    if not PREV.exists():
        raise SystemExit(f'missing previous case shot: {PREV}')

    OUT.parent.mkdir(parents=True, exist_ok=True)

    with CAN.open('rb') as can_file, PREV.open('rb') as prev_file, httpx.Client(timeout=180.0) as client:
        response = client.post(
            'https://ai-gateway.vercel.sh/v1/images/edits',
            headers={'Authorization': f'Bearer {token}'},
            files=[
                ('image', ('tropical-mango.png', can_file, 'image/png')),
                ('image', ('tropical-mango-case-gateway.png', prev_file, 'image/png')),
            ],
            data={
                'model': 'openai/gpt-image-2',
                'prompt': PROMPT,
                'size': '1024x1024',
                'quality': 'high',
            },
        )

    header_keys = [
        key
        for key in response.headers
        if any(part in key.lower() for part in ('cost', 'usage', 'token', 'vercel', 'ai-gateway'))
    ]
    headers = {key: response.headers[key] for key in header_keys}

    if response.status_code >= 400:
        META.write_text(
            json.dumps(
                {
                    'ok': False,
                    'status': response.status_code,
                    'headers': headers,
                    'body': response.text[:4000],
                },
                indent=2,
            )
        )
        raise SystemExit(f'gateway {response.status_code}: {response.text[:800]}')

    payload = response.json()
    images = payload.get('data') or []
    if not images or not images[0].get('b64_json'):
        META.write_text(json.dumps({'ok': False, 'payload_keys': list(payload), 'headers': headers}, indent=2))
        raise SystemExit('no b64_json in gateway response')

    OUT.write_bytes(__import__('base64').b64decode(images[0]['b64_json']))

    usage = payload.get('usage') or {}
    input_tokens = float(usage.get('input_tokens') or usage.get('prompt_tokens') or 0)
    output_tokens = float(usage.get('output_tokens') or usage.get('completion_tokens') or 0)
    input_details = usage.get('input_tokens_details') or {}
    text_tokens = float(input_details.get('text_tokens') or 0)
    image_tokens = float(input_details.get('image_tokens') or 0)

    # Vercel model card: $5/1M input, $30/1M output.
    vercel_input = input_tokens * 5 / 1_000_000
    vercel_output = output_tokens * 30 / 1_000_000
    # OpenAI published image-model split if details exist: text $5, image $8, output $30 per 1M.
    openai_input = text_tokens * 5 / 1_000_000 + image_tokens * 8 / 1_000_000
    if text_tokens == 0 and image_tokens == 0:
        openai_input = input_tokens * 5 / 1_000_000
    openai_output = output_tokens * 30 / 1_000_000

    META.write_text(
        json.dumps(
            {
                'ok': True,
                'status': response.status_code,
                'model': 'openai/gpt-image-2',
                'size': '1024x1024',
                'quality': 'high',
                'output': str(OUT),
                'bytes': OUT.stat().st_size,
                'headers': headers,
                'usage': usage,
                'created': payload.get('created'),
                'cost_usd': {
                    'vercel_list_5_30': round(vercel_input + vercel_output, 6),
                    'openai_split_if_detailed': round(openai_input + openai_output, 6),
                    'input': round(vercel_input, 6),
                    'output': round(vercel_output, 6),
                },
            },
            indent=2,
        )
    )
    print(f'wrote {OUT} ({OUT.stat().st_size} bytes)')
    print(f'usage={json.dumps(usage)}')
    print(f'vercel_list_cost_usd={vercel_input + vercel_output:.6f}')
    print(f'openai_split_cost_usd={openai_input + openai_output:.6f}')
    print(f'cost_headers={json.dumps(headers)}')


if __name__ == '__main__':
    main()
