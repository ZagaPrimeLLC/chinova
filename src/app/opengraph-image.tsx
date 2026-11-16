import { ImageResponse } from "next/og";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#FBF8F2",
          border: "16px solid #0F4A33",
          padding: "64px",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: "96px",
            height: "96px",
            borderRadius: "9999px",
            border: "3px solid #0F4A33",
            backgroundColor: "#E6EEE8",
            marginBottom: "32px",
            fontSize: "48px",
            fontWeight: 600,
            color: "#0F4A33",
            fontFamily: "Georgia, serif",
          }}
        >
          C
        </div>
        <div
          style={{
            fontSize: "20px",
            letterSpacing: "0.24em",
            textTransform: "uppercase",
            color: "#B8892D",
            fontWeight: 600,
            marginBottom: "16px",
          }}
        >
          CHINOVA PSYCHIATRY &amp; WELLNESS
        </div>
        <div
          style={{
            fontSize: "52px",
            fontFamily: "Georgia, serif",
            color: "#0F4A33",
            textAlign: "center",
            lineHeight: 1.2,
            maxWidth: "900px",
            marginBottom: "24px",
          }}
        >
          Healing Minds · Restoring Balance · Empowering Lives
        </div>
        <div
          style={{
            width: "180px",
            height: "2px",
            backgroundColor: "#B8892D",
            marginBottom: "24px",
          }}
        />
        <div
          style={{
            fontSize: "22px",
            color: "#1B2B24",
            opacity: 0.85,
          }}
        >
          Compassionate · Personalized · Excellence
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
