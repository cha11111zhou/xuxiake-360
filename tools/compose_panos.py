#!/usr/bin/env python3
"""Compose the refined 360 equirectangular scenes (v4: soft-focus valley haze).

Each scene is built from four paintings:
  * a forward "hero" view in the equatorial window (+-68 lon, +-36.8 lat);
  * a rear "look-back" view wrapped over [52, 308] -- it reaches 16 degrees
    under each hero rim, so the whole cross-fade is sharp painting over sharp
    painting;
  * an optional zenith square and an optional top-down square for the poles.

The two side joins are not hidden behind a fog column.  Instead both
paintings dissolve gradually into soft focus (a progressive blur that peaks
at the join, identical on either side) under a wide, very gentle veil of
valley haze -- like the misty distance of a handscroll, with no edge, no
band and no line anywhere.
"""
from __future__ import annotations

import argparse
from pathlib import Path

import numpy as np
from PIL import Image, ImageEnhance
from scipy.ndimage import gaussian_filter1d, map_coordinates

W, H = 4096, 2048
LON_HALF = 68.0
LON_FULL = 52.0
LAT_TOP = 36.8
LAT_BOT = -36.8

SCENES = {
    "tiantai": {
        "front": "天生桥瀑", "back": "天台回望", "down": "天台脚下", "sky": "天台天穹",
        "grade": dict(brightness=1.01, contrast=1.04, color=1.05, sharp=1.05),
        "mist": (204, 220, 205),
    },
    "huangshan": {
        "front": "云海奇峰", "back": "黄山回望", "down": "黄山脚下", "sky": "黄山天穹",
        "grade": dict(brightness=1.01, contrast=1.05, color=1.06, sharp=1.05),
        "mist": (223, 230, 230),
    },
    "huashan": {
        "front": "太华削成", "back": "太华回望", "down": "华山脚下", "sky": "华山天穹",
        "grade": dict(brightness=1.01, contrast=1.06, color=1.04, sharp=1.06),
        "mist": (212, 225, 229),
    },
    "lijiang": {
        "front": "碧莲玉笋", "back": "漓江回望", "down": "漓江脚下", "sky": "漓江天穹",
        "grade": dict(brightness=1.01, contrast=1.04, color=1.06, sharp=1.05),
        "mist": (206, 230, 223),
    },
    "jizushan": {
        "front": "悉檀暮灯", "back": "鸡足回望", "down": "鸡足脚下", "sky": "鸡足天穹",
        "grade": dict(brightness=1.03, contrast=1.04, color=1.06, sharp=1.05),
        "mist": (108, 110, 148),
    },
}


def smoothstep(a, b, x):
    t = np.clip((x - a) / (b - a), 0.0, 1.0)
    return t * t * (3.0 - 2.0 * t)


def grade(im: Image.Image, g: dict) -> Image.Image:
    im = ImageEnhance.Brightness(im).enhance(g["brightness"])
    im = ImageEnhance.Contrast(im).enhance(g["contrast"])
    im = ImageEnhance.Color(im).enhance(g["color"])
    return ImageEnhance.Sharpness(im).enhance(g["sharp"])


def soft_stack(a: np.ndarray, sigmas=(2.2, 4.6, 7.2)):
    """Return copies of an RGB array blurred at a few depths (sigma, sigma, sigma)."""
    out = []
    for s in sigmas:
        out.append(gaussian_filter1d(gaussian_filter1d(a, sigma=s, axis=0, mode="nearest"),
                                     sigma=s, axis=1, mode="nearest"))
    return out


def pole_extend(strip: np.ndarray, mist: np.ndarray, seed: float):
    """Place a painting band at its latitudes and continue it to +-90.

    Sky rows relax into the measured zenith tone (sampled on the sphere so
    high cloud mottles rather than smears); ground rows dissolve into mist.
    """
    bh = strip.shape[0]
    lat_half = bh / H * 90.0
    y0 = int(round(H * (0.5 - lat_half / 180.0)))
    y1 = y0 + bh
    patch = np.zeros((H, strip.shape[1], 3), dtype=np.float32)
    patch[y0:y1] = strip

    top_ref = gaussian_filter1d(strip[0], sigma=1.3, axis=0, mode="nearest")
    bot_ref = gaussian_filter1d(strip[-1], sigma=1.3, axis=0, mode="nearest")
    zen = top_ref.mean(axis=0)
    nad = bot_ref.mean(axis=0)
    w = strip.shape[1]
    xdeg = np.linspace(-180.0, 180.0, w, dtype=np.float32)

    ys = np.arange(0, y0, dtype=np.float32)
    s = (y0 - ys) / max(1, y0)
    lat_rows = (0.5 - ys / H) * 180.0
    la = np.radians(lat_rows)[:, None]
    lo = np.radians(xdeg)[None, :]
    dx = np.cos(la) * np.cos(lo)
    dy = np.cos(la) * np.sin(lo)
    dz = np.sin(la)
    n3 = (0.34 * np.sin(2.1 * dx + 1.4 * dy + 0.8 * dz + seed * 0.7)
          + 0.27 * np.sin(-1.6 * dx + 2.7 * dy + 1.3 * dz + seed * 1.3 + 1.1)
          + 0.20 * np.sin(3.8 * dx - 2.2 * dy + 2.1 * dz + seed + 2.4)
          + 0.12 * np.sin(-5.1 * dx - 3.4 * dy + 3.6 * dz + seed * 0.4 + 0.6))
    stay = 1.0 - smoothstep(0.62, 0.97, s)[:, None]
    tint = np.stack([10.0 * n3, 11.0 * n3, 13.0 * n3], axis=-1)
    sky = zen[None, None, :] + tint * stay[:, :, None]
    t = smoothstep(0.006, 0.085, s)[:, None, None]
    patch[:y0] = top_ref[None, :, :] * (1.0 - t) + sky * t

    ys2 = np.arange(y1, H, dtype=np.float32)
    s2 = (ys2 - y1 + 1.0) / max(1, H - y1)
    t2 = smoothstep(0.015, 0.22, s2)[:, None, None]
    floor_tone = (nad * 0.20 + mist * 0.80)[None, None, :]
    nn = (0.5 * np.sin(xdeg[None, :] * 0.35 + lat_rows[:1].T * 0 + seed)
          + 0.3 * np.sin(xdeg[None, :] * 0.61 + 1.3 * seed + 1.7)
          + 0.2 * np.sin(xdeg[None, :] * 1.03 + 2.9 * seed + 0.4))
    amp = (16.0 * np.clip(np.sin(np.pi * np.clip(s2, 0.0, 1.0)), 0.0, 1.0) ** 0.55)[:, None]
    target2 = floor_tone + (nn * amp)[:, :, None]
    calm = smoothstep(0.80, 0.995, s2)[:, None, None]
    target2 = target2 * (1.0 - calm) + floor_tone * calm
    patch[y1:] = bot_ref[None, :, :] * (1.0 - t2) + target2 * t2
    return np.clip(patch, 0.0, 255.0), zen, floor_tone[0, 0]


def rear_base(back: Image.Image, scene: dict):
    """Wrap the look-back painting over [52, 308]; hidden front sector mirrored."""
    span = 360.0 - 2.0 * LON_FULL                 # 256
    y0 = int(round(H * (0.5 - span * 0.25 / 180.0)))
    y1 = int(round(H * (0.5 + span * 0.25 / 180.0)))
    bh = y1 - y0
    b = np.asarray(back.resize((W, bh), Image.LANCZOS), dtype=np.float32)
    wtop = (1.0 - smoothstep(0.0, 0.10, np.arange(bh, dtype=np.float32) / bh))[:, None, None]
    b = b * (1.0 - wtop) + gaussian_filter1d(b, sigma=120.0, axis=1, mode="nearest") * wtop
    q = (np.arange(W, dtype=np.float32) + 0.5) / W * 360.0
    u = np.where(q <= span, q, np.clip(span - (q - span), 0.0, span))
    idx = np.clip(np.round(u / span * (W - 1)).astype(np.int32), 0, W - 1)
    strip = np.take(b, idx, axis=1)
    sp, _z, _n = pole_extend(strip, np.array(scene["mist"], dtype=np.float32), 9.0)
    x_start = int(round((LON_FULL + 180.0) / 360.0 * W))
    return np.roll(sp, x_start - 1, axis=1)


def compose(scene: dict, gen_dir: Path) -> np.ndarray:
    front = grade(Image.open(gen_dir / f"{scene['front']}.png").convert("RGB"), scene["grade"])
    back = grade(Image.open(gen_dir / f"{scene['back']}.png").convert("RGB"), scene["grade"])
    mist = np.array(scene["mist"], dtype=np.float32)

    out = rear_base(back, scene)
    lon_deg = ((np.arange(W, dtype=np.float32) + 0.5) / W * 360.0 - 180.0)

    # ---- hero window ----
    fw = int(round(W * (2.0 * LON_HALF) / 360.0))
    y0 = int(round(H * (0.5 - LAT_TOP / 180.0)))
    y1 = int(round(H * (0.5 - LAT_BOT / 180.0)))
    f = np.asarray(front.resize((fw, y1 - y0), Image.LANCZOS), dtype=np.float32)
    hero, _fz, _fn = pole_extend(f, mist, 17.0)
    hero_blur = soft_stack(hero, (1.5, 3.0, 4.6))
    x0 = (W - fw) // 2
    lon_h = lon_deg[x0:x0 + fw]
    d = np.abs(lon_h)
    # progressive soft focus: begins around 42 deg, deepest at the rim
    m1 = smoothstep(56.5, 62.5, d)[None, :, None]
    m2 = smoothstep(59.5, 65.0, d)[None, :, None]
    m3 = smoothstep(62.0, 67.2, d)[None, :, None]
    hb = hero * (1 - m1) + hero_blur[0] * m1
    hb = hb * (1 - m2) + hero_blur[1] * m2
    hb = hb * (1 - m3) + hero_blur[2] * m3

    lat = (0.5 - (np.arange(H, dtype=np.float32) + 0.5) / H) * 180.0
    wob = (2.3 * np.sin(lat * 0.115 + 1.1) + 1.2 * np.sin(lat * 0.27 + 0.6) + 0.55 * np.sin(lat * 0.53 + 2.3))
    centre = 60.4 + 0.72 * wob
    half = 2.9
    alpha = (1.0 - smoothstep(centre[:, None] - half, centre[:, None] + half, d[None, :]))[:, :, None]

    # ---- rear near the joins: same progressive soft focus, measured from the seam ----
    ds = np.abs(np.abs(lon_deg) - LON_HALF)              # deg from nearest join, same both sides
    rb = soft_stack(out, (1.5, 3.0, 4.6))
    b1 = (1.0 - smoothstep(1.0, 13.0, ds))[None, :, None]
    b2 = (1.0 - smoothstep(0.5, 8.0, ds))[None, :, None]
    b3 = (1.0 - smoothstep(0.0, 4.0, ds))[None, :, None]
    out = out * (1 - b1) + rb[0] * b1
    out = out * (1 - b2) + rb[1] * b2
    out = out * (1 - b3) + rb[2] * b3

    out[:, x0:x0 + fw, :] = out[:, x0:x0 + fw, :] * (1.0 - alpha) + hb * alpha

    # ---- gentle veil of valley haze, widest at the join, no edge ----
    local = gaussian_filter1d(gaussian_filter1d(out, sigma=48.0, axis=1, mode="wrap"), sigma=18.0, axis=0, mode="nearest")
    haze_d = np.minimum(np.abs(lon_deg - LON_HALF), np.abs(lon_deg + LON_HALF))
    haze = 0.58 * np.exp(-0.5 * (haze_d / 6.4) ** 2) + 0.08 * np.exp(-0.5 * (haze_d / 19.0) ** 2)
    veil = np.clip(haze, 0.0, 1.0)[None, :, None] * (1.0 - smoothstep(50.0, 66.0, np.abs(lat))[:, None, None])
    col = local * 0.5 + mist[None, None, :] * 0.5
    out = out * (1.0 - veil) + col * veil

    # converge toward one clean tone at the poles
    cap = smoothstep(84.0, 90.0, np.abs(lat))[:, None, None]
    zen = np.array([0, 0, 0], dtype=np.float32)
    out = out * (1.0 - cap) + (local * 0.6 + mist * 0.4) * cap

    # ---- zenith square onto the upper cap ----
    if scene.get("sky"):
        sky_art = grade(Image.open(gen_dir / f"{scene['sky']}.png").convert("RGB"), scene["grade"])
        sk = np.asarray(sky_art.resize((1024, 1024), Image.LANCZOS), dtype=np.float32)
        ymid = H // 2
        lat_up = (0.5 - (np.arange(0, ymid, dtype=np.float32) + 0.5) / H) * 180.0
        lat_edge = abs(LAT_TOP)
        rho_up = np.clip((90.0 - lat_up) / (90.0 - lat_edge), 0.0, 1.0)
        lon_u = ((np.arange(W, dtype=np.float32) + 0.5) / W * 360.0 - 180.0) * (np.pi / 180.0)
        kx = (0.5 + 0.5 * rho_up[:, None] * np.cos(lon_u)[None, :]) * (sk.shape[1] - 1)
        ky = (0.5 + 0.5 * rho_up[:, None] * np.sin(lon_u)[None, :]) * (sk.shape[0] - 1)
        kx, ky = np.broadcast_arrays(kx, ky)
        sky_s = np.empty((kx.shape[0], kx.shape[1], 3), dtype=np.float32)
        for c in range(3):
            sky_s[:, :, c] = map_coordinates(sk[:, :, c], [ky, kx], order=1, mode="nearest")
        ye = int(np.clip(round(H * (0.5 - (lat_edge + 1.0) / 180.0)), 0, ymid - 1))
        edge_col = gaussian_filter1d(out[ye], sigma=10.0, axis=0, mode="wrap")
        wgt = smoothstep(1.0, 0.60, rho_up)[:, None, None]
        sky_s = sky_s * wgt + edge_col[None, :, :] * (1.0 - wgt)
        sa = smoothstep(lat_edge, lat_edge + 7.2, lat_up)[:, None, None]
        out[:ymid] = out[:ymid] * (1.0 - sa) + sky_s * sa

    # ---- top-down square onto the lower cap ----
    if scene.get("down"):
        ground = grade(Image.open(gen_dir / f"{scene['down']}.png").convert("RGB"), scene["grade"])
        g = np.asarray(ground.resize((1024, 1024), Image.LANCZOS), dtype=np.float32)
        ymid = H // 2
        abs_lat = ((np.arange(ymid, H, dtype=np.float32) + 0.5) / H - 0.5) * 180.0
        lat_edge = 52.0
        rho = np.clip((90.0 - abs_lat) / (90.0 - lat_edge), 0.0, 1.0)
        lon_r = ((np.arange(W, dtype=np.float32) + 0.5) / W * 360.0 - 180.0) * (np.pi / 180.0)
        gx = (0.5 + 0.5 * rho[:, None] * np.cos(lon_r)[None, :]) * (g.shape[1] - 1)
        gy = (0.5 + 0.5 * rho[:, None] * np.sin(lon_r)[None, :]) * (g.shape[0] - 1)
        gx, gy = np.broadcast_arrays(gx, gy)
        samp = np.empty((gx.shape[0], gx.shape[1], 3), dtype=np.float32)
        for c in range(3):
            samp[:, :, c] = map_coordinates(g[:, :, c], [gy, gx], order=1, mode="nearest")
        ye = int(np.clip(round(H * (0.5 + (lat_edge - 1.2) / 180.0)), ymid, H - 1))
        edge_col = gaussian_filter1d(out[ye], sigma=12.0, axis=0, mode="wrap")
        wgt = smoothstep(1.0, 0.58, rho)[:, None, None]
        samp = samp * wgt + edge_col[None, :, :] * (1.0 - wgt)
        ga = smoothstep(lat_edge, lat_edge + 9.0, abs_lat)[:, None, None]
        out[ymid:] = out[ymid:] * (1.0 - ga) + samp * ga

        # a soft ring of low mist wraps the join, its rim wandering along the horizon
        lon_d = ((np.arange(W, dtype=np.float32) + 0.5) / W * 360.0 - 180.0)
        wob = 1.4 * np.sin(lon_d * 0.85 + 0.4) + 0.7 * np.sin(lon_d * 1.9 + 1.3)
        ring = np.exp(-0.5 * ((abs_lat[:, None] - (lat_edge + 3.4 + wob[None, :])) / 3.4) ** 2)
        ring = ring * (0.62 + 0.38 * np.sin(lon_d[None, :] * 2.4 + abs_lat[:, None] * 0.31))
        ring = (0.46 * ring)[:, :, None]
        ring_col = local[ymid:] * 0.42 + mist[None, None, :] * 0.58
        out[ymid:] = out[ymid:] * (1.0 - ring) + ring_col * ring

    rng = np.random.default_rng(19)
    out += rng.normal(0.0, 1.0, size=(H, W, 1)).astype(np.float32)
    return np.clip(out, 0.0, 255.0).astype(np.uint8)


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("--gen", default="assets/generated")
    ap.add_argument("--out", default="source/assets/scenes")
    ap.add_argument("--preview", default="assets/pano_preview")
    ap.add_argument("--scene", action="append")
    args = ap.parse_args()
    gen, out, prev = Path(args.gen), Path(args.out), Path(args.preview)
    out.mkdir(parents=True, exist_ok=True)
    prev.mkdir(parents=True, exist_ok=True)
    for key in (args.scene or list(SCENES)):
        img = compose(SCENES[key], gen)
        Image.fromarray(img).save(out / f"{key}.jpg", quality=90, subsampling=0, optimize=True, progressive=True)
        Image.fromarray(img).resize((1440, 720), Image.LANCZOS).save(prev / f"{key}.jpg", quality=90)
        print(f"{key}: {(out / (key + '.jpg')).stat().st_size / 1024:.0f} KB")


if __name__ == "__main__":
    main()
