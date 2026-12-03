import { siteTitle } from "@/lib/arcade/site";

export const unityBuild = {
  loaderUrl: "/game/Build/game.loader.js",
  dataUrl: "/game/Build/game.data.gz",
  frameworkUrl: "/game/Build/game.framework.js.gz",
  codeUrl: "/game/Build/game.wasm.gz",
  streamingAssetsUrl: "/game/StreamingAssets",
  companyName: "Pretty in Pain Studio",
  productName: siteTitle,
  productVersion: "1.0",
} as const;

export const unityLoaderRelativePath = "public/game/Build/game.loader.js";
