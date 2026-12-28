# sericausa.com

The website of Serica, a US–China youth exchange. It has ten pages, each in English and Chinese.

**[sericausa.com](https://sericausa.com)** · **[中文](https://sericausa.com/zh/)**

![The home page's share image](public/og-en.jpg)

## How it is built

- Next.js and React, exported as plain HTML, CSS and JavaScript. There is no server or database.
- The landscapes of Shanghai, Hangzhou and Chengdu are drawn in code. The scripts in `art/` produce the layers in `public/scenes/`.
- The silk ribbon on the home page is drawn with WebGL (`src/components/SilkRibbon.tsx`).
- Scroll effects use CSS scroll-driven animations. People who ask their device for less motion get a still page.
- The Chinese title font is cut down to the characters the titles use (`art/subset-font.py`).

## Run it

```
npm install
npm run dev        # http://localhost:3210
npm run typecheck
npm run build      # writes out/
npm run check      # checks links, page metadata and title characters in out/
```

## Where things are

| Path | What it holds |
| --- | --- |
| `src/content/en.ts`, `src/content/zh.ts` | All the text, one file per language |
| `src/site.ts` | Email address, registration form and other shared facts |
| `src/views/`, `src/components/` | Pages and their parts |
| `src/app/globals.css` | Colours, layout and motion |
| `art/` | Scripts that draw the landscapes and icons |

## License

No license is given for the code, text, logo or illustrations. The Chinese title font is a subset of Noto Serif SC, under the [SIL Open Font License](src/fonts/OFL.txt).

---

Serica 中美青年交流项目官网，中英双语。网站由 Next.js 导出为静态页面，插画由 `art/` 里的代码绘制。
