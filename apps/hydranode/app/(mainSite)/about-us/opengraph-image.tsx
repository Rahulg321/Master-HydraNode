import { ImageResponse } from "next/og";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: "Montserrat, Arial Black, Arial, sans-serif",
          background: "#18191B",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Content */}
        <div
          style={{
            zIndex: 2,
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-start",
            justifyContent: "center",
            height: "100%",
            paddingLeft: 80,
            maxWidth: 700,
          }}
        >
          {/* Title */}
          <span
            style={{
              fontSize: 80,
              fontWeight: 900,
              letterSpacing: "-0.04em",
              lineHeight: 1.1,
              marginBottom: 32,
              color: "#fff",
              textShadow: "0 4px 24px rgba(0,0,0,0.4)",
              maxWidth: 700,
              overflow: "hidden",
              textOverflow: "ellipsis",
              display: "block",
              whiteSpace: "pre-line",
            }}
          >
            {"Hydronode AI"}
          </span>
          {/* Subtitle */}
          <span
            style={{
              fontSize: 40,
              fontWeight: 700,
              letterSpacing: "0.1em",
              color: "#fff",
              opacity: 0.7,
              marginBottom: 24,
              textTransform: "uppercase",
            }}
          >
            {"About Us"}
          </span>
          {/* Description */}
          <span
            style={{
              fontSize: 32,
              fontWeight: 400,
              color: "#fff",
              opacity: 0.7,
              textAlign: "left",
              maxWidth: 650,
              marginTop: 16,
              lineHeight: 1.3,
              overflow: "hidden",
              display: "-webkit-box",
              WebkitLineClamp: 3,
              WebkitBoxOrient: "vertical",
            }}
          >
            {
              "Empowering learners and educators with AI-driven tools for the future of remote education. Discover our mission, vision, and the team behind Hydranode."
            }
          </span>
        </div>
      </div>
    ),
    { ...size },
  );
}
