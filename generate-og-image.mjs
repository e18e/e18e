import { render } from "takumi-js";
import { writeFile, readFile } from "node:fs/promises";

const logoSvgRaw = (await readFile("./docs/public/logo.svg")).toString();
const logoSvg = logoSvgRaw
  .replace('viewBox="0 0 500 500"', 'viewBox="20 28 462 451"')
  .replace('width="500"', 'width="462"')
  .replace('height="500"', 'height="451"');
const logoDataUri = `data:image/svg+xml;base64,${Buffer.from(logoSvg).toString("base64")}`;

const image = await render(
  `
  <div tw="w-full h-full flex" style="background: #0f0d0a;">
    <div tw="absolute inset-0" style="background: radial-gradient(circle at 15% 30%, rgba(207, 140, 60, 0.18), transparent 55%), radial-gradient(circle at 85% 80%, rgba(124, 181, 96, 0.12), transparent 50%);"></div>

    <div tw="flex flex-col w-full h-full px-16 py-12 relative">

      <div tw="flex items-center" style="width: 100%;">
        <img src="${logoDataUri}" width="64" height="64" />
        <div tw="flex items-center ml-3">
          <div tw="text-2xl font-bold text-white leading-none">e18e.dev</div>
          <div tw="text-2xl ml-3 leading-none" style="color: #555;">/</div>
          <div tw="text-2xl ml-3 leading-none" style="color: #888;">blog</div>
        </div>
      </div>

      <div tw="flex flex-col flex-1 justify-center">
        <div tw="flex items-center">
          <div tw="text-8xl font-bold tracking-tight leading-none" style="color: #cf8c3c;">Framework</div>
          <div tw="text-8xl font-light tracking-tight leading-none ml-5" style="color: #f5f5f5;">Performance</div>
        </div>

        <div tw="flex mt-6" style="height: 4px; width: 140px; background: linear-gradient(90deg, #cf8c3c, #7cb560);"></div>

        <div tw="text-3xl mt-8 leading-snug" style="color: #d4d4d4; max-width: 900px;">Launching a collection of benchmarks to measure the performance of JavaScript meta-frameworks.</div>
      </div>

      <div tw="flex items-center pt-6" style="border-top: 1px solid rgba(255,255,255,0.08);">
        <div tw="text-xl leading-none" style="color: #cf8c3c;">Alexander Karan</div>
        <div tw="text-xl mx-3 leading-none" style="color: #555;">·</div>
        <div tw="text-xl leading-none" style="color: #888;">November 10, 2026</div>
      </div>

    </div>
  </div>
`,
  { width: 1200, height: 630 },
);

await writeFile("./docs/public/og/launching-the-framework-performance-project.png", image);
