# Unity in the arcade cabinet

Embed the WebGL build in the home screen of the cabinet. Score submissions go through `/api/scores`. That route is real, and the store behind it does nothing until a database exists.

The Unity project stays in [spoonie-adventure](https://github.com/davidsjlee/spoonie-adventure). A manual Build WebGL run opens a pull request here. Merging that pull request publishes the game.

## How it sits in the app

`src/app/layout.tsx` wraps every page in `ArcadeCabinet`. Only `/` mounts Unity. Biography, store, and schedule keep the same chrome. Leaving home runs `Quit()` so the WebGL context does not keep running under another screen.

`src/app/page.tsx` checks for `public/game/Build/game.loader.js`.

- Missing loader: render `GamePlaceholder` (the title image).
- Loader present: render `UnityGame`, which fills the bezel the same way the placeholder does. The scanline overlay ignores pointer events, so clicks reach the canvas.

`public/game/Build/*` and `public/game/StreamingAssets/*` stay gitignored. The Unity workflow force-adds them on `game/webgl-*`, because a normal add would leave the pull request empty and the preview would keep the title image. Until that pull request is merged, `main` has no loader and `/` renders `GamePlaceholder`.

## Files

| Piece | Role |
|---|---|
| `src/lib/scores/types.ts` | `ScoreSubmission`, `ScoreSaveResult`, `ScoreStore` |
| `src/lib/scores/parse.ts` | Accepts a non-negative integer up to `Number.MAX_SAFE_INTEGER` |
| `src/lib/scores/store.ts` | Live store. Today `save()` resolves `{ stored: false }` |
| `src/app/api/scores/route.ts` | `POST` validates, calls the store, returns `{ ok: true, stored }` |
| `src/lib/unity/config.ts` | Build URLs, company **Pretty in Pain Studio**, product name from `siteTitle` |
| `src/lib/unity/build.ts` | Server-only check that the loader file exists |
| `src/lib/unity/types.ts` | `createUnityInstance` and `onUnityGameOver` on `window` |
| `src/components/screen/UnityGame.tsx` | Client component that boots Unity and posts scores |
| `next.config.ts` | Gzip headers for `next dev` and `next start` |
| `vercel.json` | The same headers for the Vercel CDN |

`UnityGame` keeps the Unity instance on a ref. Cleanup deletes `window.onUnityGameOver`, calls `Quit()`, and removes the loader script. A cancelled flag drops the instance when React strict mode runs the effect twice in development. `SendMessage` is on the instance type for a later web-to-C# call. Nothing sends that way yet.

`onScoreSaved` is optional. The callback runs after a successful `POST`. Pass a stable function when a leaderboard needs to refresh. An inline function is safe: it is stored on a ref and does not reboot Unity.

## Score contract

`POST /api/scores` with `{ "score": 1200 }`.

Success:

```json
{ "ok": true, "stored": false }
```

`stored` stays `false` until `src/lib/scores/store.ts` is replaced. Invalid JSON returns `400` with `{ "ok": false, "error": "Invalid JSON" }`. A score that is not a non-negative integer returns `400` with `{ "ok": false, "error": "Score must be a non-negative integer" }`.

There is no leaderboard UI and no `GET` yet.

## Gzip

Unity export settings: **Compression Format = Gzip**, **Decompression Fallback off**.

These files are served with `Content-Encoding: gzip` and their real media type:

| File | Content-Type |
|---|---|
| `*.js.gz` | `application/javascript` |
| `*.wasm.gz` | `application/wasm` |
| `*.data.gz` | `application/octet-stream` |

`*.loader.js` stays uncompressed. `streamingAssetsUrl` is `/game/StreamingAssets`.

`next dev` does not read `vercel.json`. The same rules live in `next.config.ts`, so `npm run dev` is enough on localhost. The committed `.gz` files are already gzip. This repo does not compress them again.

Loader URLs in `src/lib/unity/config.ts` match the build filenames. Company **Pretty in Pain Studio**, product **Spoonie Adventure**, and version **1.0** match Player Settings.

## Publishing the WebGL build

Build WebGL in spoonie-adventure is manual (`workflow_dispatch`). It does not run on a push to `main`, and it does not push either repo's `main`.

For each Unity commit the job clones this repo's `main`, creates `game/webgl-<commit>`, and commits:

| Staged file | Destination |
|---|---|
| `game.loader.js` | `public/game/Build/game.loader.js` |
| `game.framework.js.gz` | `public/game/Build/` |
| `game.wasm.gz` | `public/game/Build/` |
| `game.data.gz` | `public/game/Build/` |
| `StreamingAssets.zip`, when the build has any | unzipped into `public/game/StreamingAssets/` |

The script refuses to push a branch whose name does not start with `game/webgl-`. Those paths are gitignored, so the job force-adds them. Running the same Unity commit again force-updates that `game/webgl-*` branch only. If `main` already matches the build, it opens no pull request.

Merging the pull request is what publishes the game. The preview on that branch shows the canvas instead of the title image.

`WEBSITE_REPO_TOKEN` is a secret on spoonie-adventure: a fine-grained token with Contents and Pull requests write on `davidsjlee/pretty-in-pain-studio`. The Unity license secrets stay on that repo for the build itself. This site does not download the build and does not need that token.

## Unity project

1. **File → Build Profiles → Web**, then **Player Settings → Publishing Settings**. Set compression to Gzip and leave decompression fallback off.
2. Add `Assets/Plugins/WebGL/ScoreBridge.jslib`:

```javascript
mergeInto(LibraryManager.library, {
  SubmitScoreToWeb: function (score) {
    if (typeof window.onUnityGameOver === "function") {
      window.onUnityGameOver(score);
    }
  }
});
```

3. Call it from the game manager. The editor logs the score. The WebGL build calls the page.

```csharp
using System.Runtime.InteropServices;
using UnityEngine;

public class ScoreManager : MonoBehaviour
{
    [DllImport("__Internal")]
    private static extern void SubmitScoreToWeb(int score);

    public void OnGameOver(int finalScore)
    {
        #if UNITY_WEBGL && !UNITY_EDITOR
            SubmitScoreToWeb(finalScore);
        #else
            Debug.Log($"[Editor Test] Score submitted: {finalScore}");
        #endif
    }
}
```

Do not copy Unity's `index.html` into the Next app. This repo loads the build itself.

## Day-to-day loop

1. Press Play in the Unity Editor. Confirm `OnGameOver` logs the score.
2. Run Build WebGL by hand in spoonie-adventure. Review the pull request it opens on this repo from `game/webgl-<commit>`.
3. The preview should show the canvas. Finish a run and confirm the browser calls `POST /api/scores` and gets `stored: false`. Open Biography, then Home, and confirm the instance quits and boots again.
4. Merge the pull request. Vercel deploys `main` with those files and serves the `.gz` build with the headers in `vercel.json`.

## Tests

- `tests/scores.spec.ts` covers the no-op success response and the `400` cases.
- `tests/unity-headers.spec.ts` requests gzip probes written by `scripts/write-unity-header-probes.mjs` before the Playwright production build. It checks `Content-Encoding`, `Content-Type`, and that one gunzip yields the original bytes. Those probes are not a Unity build. After the first game pull request is merged, gunzip one committed `.gz` file once and confirm the result is not still gzip.
- `tests/arcade.spec.ts` accepts either the title image or `#unity-canvas`, so a local export does not fail the suite.

## Later

1. Replace the object in `src/lib/scores/store.ts` with a database-backed `ScoreStore`. Keep the `POST` body and the `{ ok, stored }` response. `stored` becomes `true` when the write succeeds.
2. Add `GET /api/scores` and a leaderboard inside the screen. `onScoreSaved` refreshes that list.
3. Attach a player id when scores become per-user. Until then a submission is a score and a timestamp.
4. To hit the API from the Unity Editor, `POST http://localhost:3000/api/scores` from the `#else` block and allow that origin on the route.
5. The cabinet joystick and buttons stay decorative until they are mapped into Unity. Web-to-game calls (mute, player name) use `unityInstance.SendMessage` on the ref `UnityGame` already holds.
6. Enable WebGL threads only if a build needs them. That adds cross-origin isolation headers and a separate pass.
