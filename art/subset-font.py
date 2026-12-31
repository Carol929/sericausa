"""Cuts Noto Serif SC (SIL Open Font License) down to the characters used in Chinese headings.

    pip install fonttools brotli
    python art/subset-font.py [path to NotoSerifSC-VF.ttf]

Run it again after changing a Chinese heading. `npm run check` says when it is needed.
"""
import re
import sys
from pathlib import Path

from fontTools import subset
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer

root = Path(__file__).resolve().parent.parent
source = sys.argv[1] if len(sys.argv) > 1 else r"C:\Windows\Fonts\NotoSerifSC-VF.ttf"

# Headings come from the Chinese content; taking every character there keeps this simple and complete.
text = (root / "src/content/zh.ts").read_text(encoding="utf8")
titles = " ".join(re.findall(r'(?:title|name|group|nights|intro|citiesTitle)\s*:\s*(\[[^\]]*\]|"[^"]*"|`[^`]*`)', text))
extra = "上海应用技术大学杭州成都中医药大学，。、？！：；（）“”《》0123456789 第天晚页面没有找到返回首页"
chars = sorted({ch for ch in titles + extra if ord(ch) > 31})

font = TTFont(source)
print(font["name"].getDebugName(13))
instancer.instantiateVariableFont(font, {"wght": 600}, inplace=True)
options = subset.Options(flavor="woff2", layout_features=["*"], name_IDs=["*"], notdef_outline=True)
cut = subset.Subsetter(options)
cut.populate(text="".join(chars))
cut.subset(font)
out = root / "src/fonts/noto-serif-sc-headings.woff2"
subset.save_font(font, str(out), options)
(root / "src/fonts/noto-serif-sc-headings.txt").write_text("".join(chars), encoding="utf8")
print(len(chars), "characters,", out.stat().st_size // 1024, "KB")
