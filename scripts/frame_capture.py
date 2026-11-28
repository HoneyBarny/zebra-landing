"""Put a RAW 1320x2868 capture in the same phone frame the App Store plates use
(compose_marketing.py: rim, black bezel, continuous display corners), full height,
on a transparent background. Usage: frame_capture.py <tooling_dir> <raw.png> <out.png>"""
import sys
from PIL import Image
sys.path.insert(0, sys.argv[1])
import compose_marketing as cm
raw = Image.open(sys.argv[2]).convert("RGB")
w, h = raw.size
bezel, rim = cm.BEZEL_SRC, cm.RIM_SRC          # 1320-wide reference, scale 1
e = cm.CORNER_EXTENT
ow, oh = w + 2 * bezel, h + 2 * bezel
outer = cm.aa_mask((ow, oh), cm.continuous_rect(0, 0, ow, oh, cm.extent_at(e, bezel)))
inner = cm.aa_mask((ow, oh), cm.continuous_rect(rim, rim, ow - 2 * rim, oh - 2 * rim, cm.extent_at(e, bezel - rim)))
body = Image.new("RGB", (ow, oh), cm.RIM_COLOR)
body.paste(Image.new("RGB", (ow, oh), cm.BEZEL_COLOR), (0, 0), inner)
screen = cm.aa_mask((w, h), cm.continuous_rect(0, 0, w, h, e))
out = Image.new("RGBA", (ow, oh), (0, 0, 0, 0))
out.paste(body, (0, 0), outer)
out.paste(raw, (bezel, bezel), screen)
out.save(sys.argv[3], optimize=True)
print(sys.argv[3], out.size)
