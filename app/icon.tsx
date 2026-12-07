import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

// Browser-tab icon: "LA" in Playfair Display, the same font as the name in the nav.
export const size = { width: 64, height: 64 };
export const contentType = "image/png";

const playfair = await readFile(join(process.cwd(), "assets/PlayfairDisplay-SemiBold.ttf"));

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#0c0a09",
          borderRadius: 14,
          color: "#fafaf9",
          fontFamily: "Playfair Display",
          fontSize: 38,
          letterSpacing: -1.5,
          paddingBottom: 4,
        }}
      >
        LA
      </div>
    ),
    { ...size, fonts: [{ name: "Playfair Display", data: playfair, style: "normal", weight: 600 }] },
  );
}
