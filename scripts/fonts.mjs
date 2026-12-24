// Gets Melodrama, the font of the large letters, before a build.
// Its licence (ITF Free Font License) allows hosting the original file on your
// own site, but not passing it on in a public repository, so it is not in here.
import { existsSync, mkdirSync, writeFileSync } from "node:fs";

const file = "public/fonts/melodrama.woff2";
if (!existsSync(file)) {
  const css = await fetch("https://api.fontshare.com/v2/css?f[]=melodrama@1&display=block").then((r) => r.text());
  const url = /url\('(\/\/cdn\.fontshare\.com\/[^']+\.woff2)'\)/.exec(css)?.[1];
  if (!url) throw new Error("Fontshare did not list Melodrama. Download it from https://www.fontshare.com/fonts/melodrama and save it as " + file);
  const font = Buffer.from(await fetch("https:" + url).then((r) => r.arrayBuffer()));
  if (font.toString("latin1", 0, 4) !== "wOF2") throw new Error("Fontshare did not send a font file");
  mkdirSync("public/fonts", { recursive: true });
  writeFileSync(file, font);
  console.log(`Melodrama saved, ${Math.round(font.length / 1024)} KB`);
}