"""Prepare layers for the Remotion sample.
bg/      graded background frames 1080x1920 (jpg), sheikh area included (graded)
person/  sheikh cutout, original colours, 1080x1458 RGBA webp (placed at y=462)
hand/    hand-only cutout for the hand beat, same geometry
"""
import sys, os, glob
import numpy as np, cv2
import mediapipe as mp

SRC = "C:/zad10/srcw"
OUT = "C:/zad10/remo/public"
TOP = 462
W, H = 1080, 1920
for d in ("bg", "person", "hand"):
    os.makedirs(f"{OUT}/{d}", exist_ok=True)

files = sorted(glob.glob(f"{SRC}/f*.jpg"))
only = [int(x) for x in sys.argv[1:]] if len(sys.argv) > 1 else None

seg = mp.solutions.selfie_segmentation.SelfieSegmentation(model_selection=0)
hands = mp.solutions.hands.Hands(static_image_mode=False, max_num_hands=2,
                                 min_detection_confidence=0.4, min_tracking_confidence=0.4)

HAND_FROM, HAND_TO = 150, 240  # frames (5.0 s .. 8.0 s)
prev = []


def grade(img):
    f = img.astype(np.float32) / 255.0
    g = f.mean(axis=2, keepdims=True)
    f = g + (f - g) * 0.25                      # strong desaturation of the garden lights
    f = f * np.array([0.62, 0.80, 1.0])[None, None, :]  # BGR: warm tint (less blue)
    f = f * 0.55
    return np.clip(f * 255, 0, 255).astype(np.uint8)


def person_mask(img):
    rgb = cv2.cvtColor(img, cv2.COLOR_BGR2RGB)
    m = seg.process(rgb).segmentation_mask.astype(np.float32)
    m = cv2.resize(m, (img.shape[1], img.shape[0]), interpolation=cv2.INTER_LINEAR)
    prev.append(m)
    if len(prev) > 3:
        prev.pop(0)
    m = np.mean(prev, axis=0)
    b = (m > 0.5).astype(np.uint8)
    b = cv2.morphologyEx(b, cv2.MORPH_OPEN, np.ones((7, 7), np.uint8))
    b = cv2.morphologyEx(b, cv2.MORPH_CLOSE, np.ones((9, 9), np.uint8))
    n, lab, st, _ = cv2.connectedComponentsWithStats(b)
    if n > 1:
        k = 1 + int(np.argmax(st[1:, cv2.CC_STAT_AREA]))
        b = (lab == k).astype(np.uint8)
    hsv = cv2.cvtColor(img, cv2.COLOR_BGR2HSV)
    h_, s_, v_ = hsv[..., 0], hsv[..., 1], hsv[..., 2]
    robe = (h_ >= 100) & (h_ <= 150) & (s_ < 150)
    skin = (h_ <= 25) & (s_ >= 25) & (v_ > 70)
    junk = (~(robe | skin)).astype(np.uint8)          # fountain tiles and garden light
    junk[:1000, :] = 0
    junk[:, 200:] = 0
    b[junk > 0] = 0
    a = cv2.GaussianBlur(b.astype(np.float32), (0, 0), 1.4)
    # lower-left corner: the fountain tiles show under the raised sleeve; fade it into the graded background
    hh, ww = a.shape
    yy, xx = np.mgrid[0:hh, 0:ww].astype(np.float32)
    corner = np.clip((xx - 120) / 180, 0, 1) + np.clip((1080 - yy) / 140, 0, 1)
    a = a * np.clip(corner, 0, 1)
    return a


def hand_mask(img, alpha):
    rgb = cv2.cvtColor(img, cv2.COLOR_BGR2RGB)
    r = hands.process(rgb)
    hm = np.zeros(alpha.shape, np.float32)
    if r.multi_hand_landmarks:
        h, w = alpha.shape
        for lm in r.multi_hand_landmarks:
            pts = np.array([[p.x * w, p.y * h] for p in lm.landmark], np.int32)
            hull = cv2.convexHull(pts)
            cv2.fillConvexPoly(hm, hull, 1.0)
        hm = cv2.dilate(hm, np.ones((25, 25), np.uint8))
        hsv = cv2.cvtColor(img, cv2.COLOR_BGR2HSV)
        skin = ((hsv[..., 0] <= 25) & (hsv[..., 1] >= 25) & (hsv[..., 2] > 60)).astype(np.uint8)
        skin = cv2.morphologyEx(skin, cv2.MORPH_CLOSE, np.ones((7, 7), np.uint8))
        skin = cv2.dilate(skin, np.ones((3, 3), np.uint8))
        hb = ((hm * skin) > 0).astype(np.uint8)
        hb = cv2.morphologyEx(hb, cv2.MORPH_CLOSE, np.ones((17, 17), np.uint8))
        cnts, _ = cv2.findContours(hb, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)
        cnts = [c for c in cnts if cv2.contourArea(c) > 1500]
        hb = np.zeros_like(hb)
        cv2.drawContours(hb, cnts, -1, 1, thickness=-1)
        hm = cv2.GaussianBlur(hb.astype(np.float32), (0, 0), 1.5)
    return np.clip(hm, 0, 1) * alpha, bool(r.multi_hand_landmarks)


found = []
for i, f in enumerate(files, start=1):
    img = cv2.imread(f)
    a = person_mask(img)
    if only and i not in only:
        continue
    # background canvas
    canvas = np.zeros((H, W, 3), np.uint8)
    canvas[TOP:, :] = img
    patch = img[0:290, 0:280]                       # stone wall left of the hood
    row = np.hstack([patch, patch[:, ::-1]] * 3)[:, :W]
    col = np.vstack([row, row[::-1], row])[:TOP + 120]
    fill = cv2.GaussianBlur(col, (0, 0), 3)
    fade = np.linspace(0.35, 1.0, TOP + 120, dtype=np.float32)[:, None, None]
    fill = (fill.astype(np.float32) * fade).astype(np.uint8)
    ramp = np.linspace(1, 0, 120, dtype=np.float32)[:, None, None]
    canvas[:TOP] = fill[:TOP]
    seam = canvas[TOP:TOP + 120].astype(np.float32)
    canvas[TOP:TOP + 120] = (fill[TOP:TOP + 120] * ramp + seam * (1 - ramp)).astype(np.uint8)
    cv2.imwrite(f"{OUT}/bg/f{i:04d}.jpg", grade(canvas), [cv2.IMWRITE_JPEG_QUALITY, 92])
    rgba = np.dstack([img, (a * 255).astype(np.uint8)])
    cv2.imwrite(f"{OUT}/person/f{i:04d}.webp", rgba, [cv2.IMWRITE_WEBP_QUALITY, 92])
    if HAND_FROM <= i <= HAND_TO:
        hm, ok = hand_mask(img, a)
        if ok:
            found.append(i)
        cv2.imwrite(f"{OUT}/hand/f{i:04d}.webp", np.dstack([img, (hm * 255).astype(np.uint8)]),
                    [cv2.IMWRITE_WEBP_QUALITY, 92])

print("frames:", len(files), "hand found in", len(found), "frames", found[:3], found[-3:] if found else "")
