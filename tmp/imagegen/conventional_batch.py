#!/usr/bin/env python3
"""Parallel Ghost Energy conventional studio shots via Vercel AI Gateway + gpt-image-2."""

from __future__ import annotations

import asyncio
import base64
import json
import time
from pathlib import Path

import httpx

ROOT = Path("/Users/lyonx/Projects/yard-stack")
ASSETS = ROOT / "public/images/ecommerce-products"
LOCKS = ROOT / "tmp/imagegen"
OUT = ROOT / "output/imagegen/conventional"
GATEWAY = "https://ai-gateway.vercel.sh/v1"
MODEL = "openai/gpt-image-2"
QUALITY = "medium"
SIZE = "1024x1024"
CONCURRENCY = 5

# OpenAI published gpt-image-2 token rates (USD / 1M).
RATE_TEXT_IN = 5.0
RATE_IMAGE_IN = 8.0
RATE_IMAGE_OUT = 30.0

STUDIO = (
    "Clean wholesale/e-commerce studio product photography. "
    "Seamless light gray studio sweep. Soft even studio lighting. Subtle contact shadow. "
    "Single product, centered, square 1024 crop with even padding. "
    "No lifestyle, garnish, party clutter, extra props, people, text overlays, or watermarks. "
    "Do not invent a new Ghost can. Preserve official artwork, colors, logo, and lettering exactly."
)

JOBS = [
    {
        "filename": "welchs-grape-studio.png",
        "sku": "sku_welch_grape",
        "kind": "can",
        "images": [LOCKS / "welchs-grape.png"],
        "prompt": (
            f"{STUDIO} Rephotograph the attached official Ghost Energy Welch's Grape slim can "
            "as a conventional can hero: 3/4 front-right, one can only. "
            "Deep vibrant purple body, vertical white GHOST script with black outline, "
            "Welch's GRAPE lockup and grape cluster. Silver aluminum rim and stay-tab."
        ),
    },
    {
        "filename": "welchs-grape-case-studio.png",
        "sku": "sku_welch_grape",
        "kind": "case",
        "images": [ASSETS / "welchs-grape-case.webp", LOCKS / "welchs-grape.png"],
        "prompt": (
            f"{STUDIO} Rephotograph the attached official Ghost Energy Welch's Grape wholesale tray "
            "as a conventional case pack: open brown corrugated tray packed with matching purple "
            "Welch's Grape cans, 3/4 front-right. Keep official can artwork and tray identity."
        ),
    },
    {
        "filename": "tropical-mango-studio.png",
        "sku": "sku_tropical_mango",
        "kind": "can",
        "images": [LOCKS / "tropical-mango.png"],
        "prompt": (
            f"{STUDIO} Rephotograph the attached official Ghost Energy Tropical Mango slim can "
            "as a conventional can hero: 3/4 front-right, one can only. "
            "Orange body, cyan/teal bands, vertical GHOST script, ghost mark, palm-tree sun badge, "
            "TROPICAL MANGO lettering. Silver aluminum rim and stay-tab."
        ),
    },
    {
        "filename": "tropical-mango-case-studio.png",
        "sku": "sku_tropical_mango",
        "kind": "case",
        "images": [ASSETS / "tropical-mango-case.webp", LOCKS / "tropical-mango.png"],
        "prompt": (
            f"{STUDIO} Rephotograph the attached official Ghost Energy Tropical Mango wholesale tray "
            "as a conventional case pack: open brown corrugated tray packed with matching Tropical Mango "
            "cans, 3/4 front-right. Keep official can artwork and tray identity."
        ),
    },
    {
        "filename": "orange-cream-studio.png",
        "sku": "sku_orange_cream",
        "kind": "can",
        "images": [LOCKS / "orange-cream.png"],
        "prompt": (
            f"{STUDIO} Rephotograph the attached official Ghost Energy Orange Cream slim can "
            "as a conventional can hero: 3/4 front-right, one can only. "
            "Orange top/bottom bands, cream torn-paper middle, black GHOST script, ghost mark, "
            "creamsicle badge, ORANGE CREAM lettering. Silver aluminum rim and stay-tab."
        ),
    },
    {
        "filename": "orange-cream-case-studio.png",
        "sku": "sku_orange_cream",
        "kind": "case",
        "images": [ASSETS / "orange-cream-case.webp", LOCKS / "orange-cream.png"],
        "prompt": (
            f"{STUDIO} Rephotograph the attached official Ghost Energy Orange Cream wholesale tray "
            "as a conventional case pack: open brown corrugated tray packed with matching Orange Cream "
            "cans, 3/4 front-right. Keep official can artwork and tray identity."
        ),
    },
    {
        "filename": "original-grape-og-studio.png",
        "sku": "sku_original_grape",
        "kind": "can",
        "images": [LOCKS / "original-grape-og.png"],
        "prompt": (
            f"{STUDIO} Rephotograph the attached official Ghost Energy Original Grape OG slim can "
            "as a conventional can hero: 3/4 front-right, one can only. "
            "Matte white graffiti body, black GHOST script, OG smiley badge, ORIGINAL lettering. "
            "Do not recolor purple. Silver aluminum rim and stay-tab."
        ),
    },
    {
        "filename": "original-grape-og-case-studio.png",
        "sku": "sku_original_grape",
        "kind": "case",
        "images": [ASSETS / "original-grape-og-case.webp", LOCKS / "original-grape-og.png"],
        "prompt": (
            f"{STUDIO} Rephotograph the attached official Ghost Energy Original Grape OG wholesale tray "
            "as a conventional case pack: open brown corrugated tray packed with matching white Original OG "
            "cans, 3/4 front-right. Keep official can artwork and tray identity. Do not recolor purple."
        ),
    },
    {
        "filename": "strawberry-watermelon-studio.png",
        "sku": "sku_strawberry_watermelon",
        "kind": "can",
        "images": [LOCKS / "strawberry-watermelon.png"],
        "prompt": (
            f"{STUDIO} Rephotograph the attached official Ghost Energy Strawberry Watermelon slim can "
            "as a conventional can hero: 3/4 front-right, one can only. "
            "Neon-pink body, lime-green bands, vertical GHOST script, ghost mascot, "
            "STRAWBERRY WATERMELON lettering. Silver aluminum rim and stay-tab."
        ),
    },
    {
        "filename": "strawberry-watermelon-case-studio.png",
        "sku": "sku_strawberry_watermelon",
        "kind": "case",
        "images": [ASSETS / "strawberry-watermelon-case.webp", LOCKS / "strawberry-watermelon.png"],
        "prompt": (
            f"{STUDIO} Rephotograph the attached official Ghost Energy Strawberry Watermelon wholesale tray "
            "as a conventional case pack: open brown corrugated tray packed with matching pink/lime "
            "Strawberry Watermelon cans, 3/4 front-right. Keep official can artwork and tray identity."
        ),
    },
    {
        "filename": "og-colada-studio.png",
        "sku": "sku_og_colada",
        "kind": "can",
        "images": [LOCKS / "og-colada.png"],
        "prompt": (
            f"{STUDIO} Rephotograph the attached official Ghost Energy OG Colada slim can "
            "as a conventional can hero: 3/4 front-right, one can only. "
            "Matte white body, pale yellow bands, vertical GHOST script, OG seal, "
            "ORIGINAL COLADA lettering. Silver aluminum rim and stay-tab."
        ),
    },
    {
        "filename": "og-colada-case-studio.png",
        "sku": "sku_og_colada",
        "kind": "case",
        "images": [ASSETS / "og-colada-case.webp", LOCKS / "og-colada.png"],
        "prompt": (
            f"{STUDIO} Rephotograph the attached official Ghost Energy OG Colada wholesale tray "
            "as a conventional case pack: open brown corrugated tray packed with matching white/yellow "
            "OG Colada cans, 3/4 front-right. Keep official can artwork and tray identity."
        ),
    },
]


def load_env() -> dict[str, str]:
    env: dict[str, str] = {}
    path = ROOT / ".env.local"
    if not path.exists():
        return env
    for line in path.read_text().splitlines():
        if not line or line.startswith("#") or "=" not in line:
            continue
        key, value = line.split("=", 1)
        env[key.strip()] = value.strip().strip('"').strip("'")
    return env


def auth_from_env(env: dict[str, str]) -> tuple[str, str]:
    if env.get("AI_GATEWAY_API_KEY"):
        return env["AI_GATEWAY_API_KEY"], "AI_GATEWAY_API_KEY"
    if env.get("VERCEL_OIDC_TOKEN"):
        return env["VERCEL_OIDC_TOKEN"], "VERCEL_OIDC_TOKEN"
    raise SystemExit("missing AI_GATEWAY_API_KEY or VERCEL_OIDC_TOKEN (names only; no secrets)")


def mime_for(path: Path) -> str:
    suffix = path.suffix.lower()
    if suffix == ".png":
        return "image/png"
    if suffix in {".jpg", ".jpeg"}:
        return "image/jpeg"
    if suffix == ".webp":
        return "image/webp"
    return "application/octet-stream"


def estimate_usd(usage: dict) -> dict[str, float]:
    input_tokens = float(usage.get("input_tokens") or usage.get("prompt_tokens") or 0)
    output_tokens = float(usage.get("output_tokens") or usage.get("completion_tokens") or 0)
    details = usage.get("input_tokens_details") or {}
    text_tokens = float(details.get("text_tokens") or 0)
    image_tokens = float(details.get("image_tokens") or 0)

    if text_tokens or image_tokens:
        input_cost = text_tokens * RATE_TEXT_IN / 1_000_000 + image_tokens * RATE_IMAGE_IN / 1_000_000
    else:
        input_cost = input_tokens * RATE_TEXT_IN / 1_000_000
    output_cost = output_tokens * RATE_IMAGE_OUT / 1_000_000
    total = input_cost + output_cost
    return {
        "input_usd": round(input_cost, 6),
        "output_usd": round(output_cost, 6),
        "estimated_usd": round(total, 6),
    }


def cost_headers(response: httpx.Response) -> dict[str, str]:
    keys = [
        key
        for key in response.headers
        if any(part in key.lower() for part in ("cost", "usage", "token", "ai-gateway", "x-vercel"))
    ]
    return {key: response.headers[key] for key in keys}


def parse_payload(payload: dict) -> tuple[bytes, dict]:
    images = payload.get("data") or []
    if not images:
        raise ValueError(f"no data in response keys={list(payload)}")
    first = images[0]
    if first.get("b64_json"):
        return base64.b64decode(first["b64_json"]), payload.get("usage") or {}
    url = first.get("url")
    if url:
        raise ValueError("url-only image response; expected b64_json")
    raise ValueError(f"no b64_json in image keys={list(first)}")


async def edit_image(client: httpx.AsyncClient, token: str, job: dict) -> httpx.Response:
    files = []
    file_handles = []
    try:
        for path in job["images"]:
            handle = path.open("rb")
            file_handles.append(handle)
            files.append(("image", (path.name, handle, mime_for(path))))
        return await client.post(
            f"{GATEWAY}/images/edits",
            headers={"Authorization": f"Bearer {token}"},
            files=files,
            data={
                "model": MODEL,
                "prompt": job["prompt"],
                "size": SIZE,
                "quality": QUALITY,
                "output_format": "png",
            },
        )
    finally:
        for handle in file_handles:
            handle.close()


async def generate_image(client: httpx.AsyncClient, token: str, job: dict) -> httpx.Response:
    return await client.post(
        f"{GATEWAY}/images/generations",
        headers={"Authorization": f"Bearer {token}", "Content-Type": "application/json"},
        json={
            "model": MODEL,
            "prompt": job["prompt"],
            "size": SIZE,
            "quality": QUALITY,
            "output_format": "png",
            "n": 1,
        },
    )


async def run_job(
    client: httpx.AsyncClient,
    token: str,
    job: dict,
    sem: asyncio.Semaphore,
) -> dict:
    async with sem:
        started = time.time()
        method = "edit"
        error = None
        response = None
        try:
            response = await edit_image(client, token, job)
            if response.status_code >= 400:
                error = f"edit {response.status_code}: {response.text[:800]}"
                method = "generate"
                response = await generate_image(client, token, job)
            if response.status_code >= 400:
                raise RuntimeError(f"{method} {response.status_code}: {response.text[:800]}")
            payload = response.json()
            image_bytes, usage = parse_payload(payload)
            dest = OUT / job["filename"]
            dest.write_bytes(image_bytes)
            costs = estimate_usd(usage)
            record = {
                "ok": True,
                "filename": job["filename"],
                "sku": job["sku"],
                "kind": job["kind"],
                "prompt": job["prompt"],
                "model": MODEL,
                "quality": QUALITY,
                "size": SIZE,
                "method": method,
                "path": str(dest),
                "bytes": dest.stat().st_size,
                "usage": usage,
                "usage_tokens": {
                    "input_tokens": usage.get("input_tokens") or usage.get("prompt_tokens") or 0,
                    "output_tokens": usage.get("output_tokens") or usage.get("completion_tokens") or 0,
                    "total_tokens": usage.get("total_tokens") or 0,
                    "text_tokens": (usage.get("input_tokens_details") or {}).get("text_tokens") or 0,
                    "image_tokens": (usage.get("input_tokens_details") or {}).get("image_tokens") or 0,
                },
                "estimated_usd": costs["estimated_usd"],
                "cost_usd": costs,
                "provider_headers": cost_headers(response),
                "elapsed_sec": round(time.time() - started, 2),
                "fallback_note": error,
            }
            print(
                f"OK {job['filename']} method={method} tokens_in={record['usage_tokens']['input_tokens']} "
                f"tokens_out={record['usage_tokens']['output_tokens']} ${costs['estimated_usd']:.4f}",
                flush=True,
            )
            return record
        except Exception as exc:
            body = ""
            headers = {}
            if response is not None:
                headers = cost_headers(response)
                try:
                    body = response.text[:800]
                except Exception:
                    body = ""
            record = {
                "ok": False,
                "filename": job["filename"],
                "sku": job["sku"],
                "kind": job["kind"],
                "prompt": job["prompt"],
                "model": MODEL,
                "quality": QUALITY,
                "size": SIZE,
                "method": method,
                "error": str(exc)[:1200],
                "error_body": body,
                "provider_headers": headers,
                "estimated_usd": 0.0,
                "elapsed_sec": round(time.time() - started, 2),
            }
            print(f"FAIL {job['filename']} method={method} err={record['error'][:240]}", flush=True)
            return record


async def main() -> None:
    env = load_env()
    token, auth_method = auth_from_env(env)
    print(f"auth={auth_method} jobs={len(JOBS)} model={MODEL} quality={QUALITY} size={SIZE}", flush=True)
    missing = [str(path) for job in JOBS for path in job["images"] if not path.exists()]
    if missing:
        raise SystemExit(f"missing reference files: {missing}")

    OUT.mkdir(parents=True, exist_ok=True)
    sem = asyncio.Semaphore(CONCURRENCY)
    timeout = httpx.Timeout(240.0, connect=30.0)
    async with httpx.AsyncClient(timeout=timeout) as client:
        results = await asyncio.gather(*(run_job(client, token, job, sem) for job in JOBS))

    succeeded = [row for row in results if row.get("ok")]
    failed = [row for row in results if not row.get("ok")]
    total_usd = round(sum(float(row.get("estimated_usd") or 0) for row in results), 6)
    manifest = {
        "model": MODEL,
        "quality": QUALITY,
        "size": SIZE,
        "auth_method": auth_method,
        "gateway": GATEWAY,
        "succeeded": len(succeeded),
        "failed": len(failed),
        "batch_estimated_usd": total_usd,
        "images": results,
    }
    (OUT / "manifest.json").write_text(json.dumps(manifest, indent=2))

    print("\nFILE\tQUALITY\tTOKENS_IN\tTOKENS_OUT\tUSD", flush=True)
    for row in results:
        tokens = row.get("usage_tokens") or {}
        print(
            f"{row['filename']}\t{QUALITY}\t{tokens.get('input_tokens', '-')}\t"
            f"{tokens.get('output_tokens', '-')}\t{row.get('estimated_usd', 0)}",
            flush=True,
        )
    print(f"\nsucceeded={len(succeeded)} failed={len(failed)} batch_usd={total_usd}", flush=True)
    print(f"manifest={OUT / 'manifest.json'}", flush=True)


if __name__ == "__main__":
    asyncio.run(main())
