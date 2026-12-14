#!/usr/bin/env python3
"""One high-quality conventional LAVA Espresso Martini Mix shot via AI Gateway."""

from __future__ import annotations

import json
import sys
from pathlib import Path

import httpx

sys.path.insert(0, str(Path(__file__).resolve().parent))
from conventional_batch import (  # noqa: E402
    GATEWAY,
    MODEL,
    OUT,
    ROOT,
    auth_from_env,
    cost_headers,
    estimate_usd,
    load_env,
    mime_for,
    parse_payload,
)

ASSETS = ROOT / "public/images/ecommerce-products"
SRC = ASSETS / "lava-espresso-martini.webp"
DEST = OUT / "lava-espresso-martini-studio.png"
QUALITY = "high"
SIZE = "1024x1024"

PROMPT = (
    "Clean wholesale/e-commerce studio product photography. "
    "Seamless light gray studio sweep. Soft even studio lighting. Subtle contact shadow. "
    "Single product, centered, square 1024 crop with even padding. "
    "No lifestyle, garnish, coffee beans, portafilter, leaves, extra props, people, "
    "text overlays, or watermarks. "
    "Rephotograph the attached official LAVA Espresso Martini Mix 1L bottle only. "
    "Keep the tall dark glass bottle, black cap, and official matte black label exactly: "
    "LAVA wordmark, ESPRESSO MARTINI MIX, MADE WITH COLD BREW ESPRESSO, "
    "HANDCRAFTED ARTISAN band, CONTAINS CAFFEINE badge, NON-ALCOHOLIC ONE LITER. "
    "3/4 front-right hero. Do not invent a new bottle or rewrite the label."
)


def main() -> None:
    env = load_env()
    token, auth_method = auth_from_env(env)
    if not SRC.exists():
        raise SystemExit(f"missing reference: {SRC}")
    OUT.mkdir(parents=True, exist_ok=True)
    print(f"auth={auth_method} model={MODEL} quality={QUALITY} size={SIZE}", flush=True)

    timeout = httpx.Timeout(300.0, connect=30.0)
    with SRC.open("rb") as handle, httpx.Client(timeout=timeout) as client:
        response = client.post(
            f"{GATEWAY}/images/edits",
            headers={"Authorization": f"Bearer {token}"},
            files=[("image", (SRC.name, handle, mime_for(SRC)))],
            data={
                "model": MODEL,
                "prompt": PROMPT,
                "size": SIZE,
                "quality": QUALITY,
                "output_format": "png",
            },
        )
        if response.status_code >= 400:
            print(f"edit failed {response.status_code}: {response.text[:800]}", flush=True)
            response = client.post(
                f"{GATEWAY}/images/generations",
                headers={"Authorization": f"Bearer {token}", "Content-Type": "application/json"},
                json={
                    "model": MODEL,
                    "prompt": PROMPT,
                    "size": SIZE,
                    "quality": QUALITY,
                    "output_format": "png",
                    "n": 1,
                },
            )
            method = "generate"
        else:
            method = "edit"
        if response.status_code >= 400:
            raise SystemExit(f"{method} {response.status_code}: {response.text[:800]}")

        image_bytes, usage = parse_payload(response.json())
        DEST.write_bytes(image_bytes)
        costs = estimate_usd(usage)
        record = {
            "ok": True,
            "filename": DEST.name,
            "sku": "sku_lava_espresso_martini",
            "kind": "bottle",
            "prompt": PROMPT,
            "model": MODEL,
            "quality": QUALITY,
            "size": SIZE,
            "method": method,
            "path": str(DEST),
            "bytes": DEST.stat().st_size,
            "auth_method": auth_method,
            "usage": usage,
            "estimated_usd": costs["estimated_usd"],
            "cost_usd": costs,
            "provider_headers": cost_headers(response),
        }
        (OUT / "lava-espresso-martini-studio.json").write_text(json.dumps(record, indent=2))
        print(
            f"OK {DEST.name} method={method} "
            f"in={usage.get('input_tokens')} out={usage.get('output_tokens')} "
            f"${costs['estimated_usd']:.4f}",
            flush=True,
        )


if __name__ == "__main__":
    main()
