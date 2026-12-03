import http from "node:http";
import zlib from "node:zlib";
import { expect, test } from "@playwright/test";

const probes = [
  { name: "header-probe.js.gz", contentType: "application/javascript" },
  { name: "header-probe.wasm.gz", contentType: "application/wasm" },
  { name: "header-probe.data.gz", contentType: "application/octet-stream" },
];

type RawResponse = {
  status: number;
  headers: http.IncomingHttpHeaders;
  body: Buffer;
};

function fetchRaw(urlPath: string): Promise<RawResponse> {
  return new Promise((resolve, reject) => {
    const req = http.get(
      { hostname: "127.0.0.1", port: 3000, path: urlPath },
      (res) => {
        const chunks: Buffer[] = [];
        res.on("data", (chunk: Buffer) => chunks.push(chunk));
        res.on("end", () => {
          resolve({
            status: res.statusCode ?? 0,
            headers: res.headers,
            body: Buffer.concat(chunks),
          });
        });
      },
    );
    req.on("error", reject);
  });
}

test("gzip build files are served with one gzip layer", async () => {
  for (const probe of probes) {
    const response = await fetchRaw(`/game/Build/${probe.name}`);
    expect(response.status).toBe(200);
    expect(response.headers["content-encoding"]).toBe("gzip");
    expect(response.headers["content-type"]).toContain(probe.contentType);
    expect(zlib.gunzipSync(response.body).toString()).toBe("probe");
  }
});
