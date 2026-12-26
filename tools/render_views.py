#!/usr/bin/env python3
"""Perspective QA renders that reproduce the WebGL equirect camera."""
from __future__ import annotations

import argparse
import math
from pathlib import Path

import numpy as np
from PIL import Image


def render(pano: np.ndarray, yaw_deg: float, pitch_deg: float, fov_deg: float,
           aspect: float = 1.6, width: int = 1080) -> Image.Image:
    H, W = pano.shape[:2]
    h = int(round(width / aspect))
    x = np.linspace(-1.0, 1.0, width, dtype=np.float32)[None, :]
    y = np.linspace(1.0, -1.0, h, dtype=np.float32)[:, None]
    yaw, pitch, fov = map(math.radians, (yaw_deg, pitch_deg, fov_deg))
    ty = math.tan(fov / 2.0)
    sy, cy = math.sin(yaw), math.cos(yaw)
    sp, cp = math.sin(pitch), math.cos(pitch)
    fwd = np.array([sy * cp, sp, -cy * cp], dtype=np.float32)
    right = np.array([cy, 0.0, sy], dtype=np.float32)
    up = np.array([-sy * sp, cp, cy * sp], dtype=np.float32)
    dx = fwd[0] + right[0] * x * aspect * ty + up[0] * y * ty
    dy = fwd[1] + right[1] * x * aspect * ty + up[1] * y * ty
    dz = fwd[2] + right[2] * x * aspect * ty + up[2] * y * ty
    inv = 1.0 / np.sqrt(dx * dx + dy * dy + dz * dz)
    lon = np.arctan2(dx * inv, -dz * inv)
    lat = np.arcsin(np.clip(dy * inv, -1.0, 1.0))
    u = (0.5 + lon / (2.0 * math.pi)) % 1.0
    v = np.clip(0.5 - lat / math.pi, 0.0, 1.0)
    fx = u * (W - 1)
    fy = v * (H - 1)
    x0 = np.floor(fx).astype(np.int32)
    y0 = np.floor(fy).astype(np.int32)
    x1 = np.minimum(x0 + 1, W - 1)
    y1 = np.minimum(y0 + 1, H - 1)
    tx = (fx - x0)[..., None]
    tyv = (fy - y0)[..., None]
    top = pano[y0, x0].astype(np.float32) * (1 - tx) + pano[y0, x1].astype(np.float32) * tx
    bot = pano[y1, x0].astype(np.float32) * (1 - tx) + pano[y1, x1].astype(np.float32) * tx
    out = top * (1 - tyv) + bot * tyv
    return Image.fromarray(np.clip(out, 0, 255).astype(np.uint8))


VIEWS = [
    ("front", 0, 2, 68),
    ("seamR", 70, 2, 68),
    ("behind", 180, 2, 68),
    ("seamL", -70, 2, 68),
    ("up", 0, 55, 80),
    ("down", 0, -55, 80),
]


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("scenes", nargs="+")
    ap.add_argument("--out", default="assets/cam_preview")
    ap.add_argument("--yaw", type=float, nargs="+")
    args = ap.parse_args()
    out = Path(args.out)
    out.mkdir(parents=True, exist_ok=True)
    views = VIEWS if not args.yaw else [(f"yaw{int(y)}", y, 2, 68) for y in args.yaw]
    for scene in args.scenes:
        path = Path("source/assets/scenes") / f"{scene}.jpg"
        pano = np.asarray(Image.open(path).convert("RGB"))
        for name, yaw, pitch, fov in views:
            im = render(pano, yaw, pitch, fov)
            im.save(out / f"{scene}-{name}.jpg", quality=88)
            print(f"{scene}-{name}.jpg")


if __name__ == "__main__":
    main()
