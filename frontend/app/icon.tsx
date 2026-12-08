import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

export default async function Icon() {
  const logo = await readFile(join(process.cwd(), "public", "Soft Hill Technology Logo.png"));
  const source = `data:image/png;base64,${logo.toString("base64")}`;

  return new ImageResponse(
    <div style={{ display: "flex", width: "100%", height: "100%", overflow: "hidden" }}>
      {/* ImageResponse needs the source image directly to render the emblem crop. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={source} alt="" width={348} height={116} style={{ position: "absolute", left: -74, top: -27 }} />
    </div>,
    size,
  );
}
