import fs from "node:fs";
import path from "node:path";
import { unityLoaderRelativePath } from "./config";

export function hasUnityBuild(): boolean {
  const loaderPath = path.join(
    /* turbopackIgnore: true */ process.cwd(),
    unityLoaderRelativePath,
  );
  return fs.existsSync(loaderPath);
}
