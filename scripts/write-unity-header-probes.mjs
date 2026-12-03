import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";

const buildDir = path.join(process.cwd(), "public", "game", "Build");
fs.mkdirSync(buildDir, { recursive: true });

for (const name of [
  "header-probe.js.gz",
  "header-probe.wasm.gz",
  "header-probe.data.gz",
]) {
  fs.writeFileSync(
    path.join(buildDir, name),
    zlib.gzipSync(Buffer.from("probe")),
  );
}
