import { ImageResponse } from "next/og";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "#2b2926",
          display: "flex",
          alignItems: "flex-end",
          justifyContent: "center",
          padding: 6,
        }}
      >
        <div style={{ width: 20, height: 6, background: "#e39a5c", display: "flex" }} />
      </div>
    ),
    size,
  );
}
