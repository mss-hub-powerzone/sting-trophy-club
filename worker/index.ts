/** Cloudflare Worker entry point for the vinext-starter template. */
import { handleImageOptimization, DEFAULT_DEVICE_SIZES, DEFAULT_IMAGE_SIZES } from "vinext/server/image-optimization";
import handler from "vinext/server/app-router-entry";

interface Env {
  ASSETS: Fetcher;
  DB: D1Database;
  IMAGES: {
    input(stream: ReadableStream): {
      transform(options: Record<string, unknown>): {
        output(options: { format: string; quality: number }): Promise<{ response(): Response }>;
      };
    };
  };
}

interface ExecutionContext {
  waitUntil(promise: Promise<unknown>): void;
  passThroughOnException(): void;
}

// Image security config. SVG sources with .svg extension auto-skip the
// optimization endpoint on the client side (served directly, no proxy).
// To route SVGs through the optimizer (with security headers), set
// dangerouslyAllowSVG: true in next.config.js and uncomment below:
// const imageConfig: ImageConfig = { dangerouslyAllowSVG: true };

const worker = {
  async fetch(request: Request, env: Env, ctx: ExecutionContext): Promise<Response> {
    const url = new URL(request.url);

    // Stream only the two shared match files. Forward ranges for seeking on mobile.
    const filmId = url.pathname === "/film-room/works.mp4" ? "1_0jMvAL6tbhFBBLlHXCBDOsNADxUaTpT"
      : url.pathname === "/film-room/focus.mp4" ? "1T9o0XBj9obv5932GXPtIeO_FIURSBx1B" : null;
    if (filmId) {
      if (!["GET", "HEAD"].includes(request.method)) return new Response(null, { status: 405 });
      const range = request.headers.get("Range");
      const upstream = await fetch("https://drive.usercontent.google.com/download?export=download&confirm=t&id=" + filmId, {
        method: request.method,
        headers: range ? { Range: range } : {},
      });
      if (!upstream.ok || !upstream.headers.get("content-type")?.startsWith("video/mp4")) {
        return new Response(null, { status: upstream.status === 416 ? 416 : 502 });
      }
      const headers = new Headers({
        "Content-Type": "video/mp4", "Accept-Ranges": "bytes",
        "Cache-Control": "private, max-age=300", "Cross-Origin-Resource-Policy": "same-origin",
      });
      for (const key of ["Content-Range", "Content-Length"]) {
        const value = upstream.headers.get(key);
        if (value) headers.set(key, value);
      }
      return new Response(upstream.body, { status: upstream.status, headers });
    }
    if (url.pathname === "/_vinext/image") {
      const allowedWidths = [...DEFAULT_DEVICE_SIZES, ...DEFAULT_IMAGE_SIZES];
      return handleImageOptimization(request, {
        fetchAsset: (path) => env.ASSETS.fetch(new Request(new URL(path, request.url))),
        transformImage: async (body, { width, format, quality }) => {
          const result = await env.IMAGES.input(body).transform(width > 0 ? { width } : {}).output({ format, quality });
          return result.response();
        },
      }, allowedWidths);
    }

    return handler.fetch(request, env, ctx);
  },
};

export default worker;
