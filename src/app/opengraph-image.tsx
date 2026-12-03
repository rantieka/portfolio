import { ImageResponse } from "next/og";
import { siteConfig } from "@/data/portfolio";

export const alt = `${siteConfig.fullName} — ${siteConfig.role}`;
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

const stackHighlights = [
  "React",
  "Vue.js",
  "Next.js",
  "TypeScript",
  "Tailwind CSS",
  "Jest & Cypress",
];

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          padding: "44px",
          backgroundColor: "#FDFBF9",
          backgroundImage:
            "radial-gradient(circle at 88% 14%, #F3DFE4 0%, rgba(243, 223, 228, 0) 48%), radial-gradient(circle at 12% 88%, #F7E8EC 0%, rgba(247, 232, 236, 0) 45%)",
          fontFamily: "sans-serif",
          color: "#261F22",
        }}
      >
        <div
          style={{
            width: "100%",
            height: "100%",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            padding: "52px 60px",
            backgroundColor: "#FFFFFF",
            borderRadius: "36px",
            border: "2px solid #EFE3E6",
            boxShadow: "0 20px 50px rgba(181, 101, 118, 0.10)",
          }}
        >
          {/* Top Bar */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              width: "100%",
            }}
          >
            {/* Brand Monogram */}
            <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
              <div
                style={{
                  width: "52px",
                  height: "52px",
                  borderRadius: "16px",
                  backgroundColor: "#B56576",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#FDFBF9",
                  fontSize: "28px",
                  fontWeight: 700,
                  fontFamily: "Georgia, serif",
                }}
              >
                R.
              </div>
              <div style={{ display: "flex", flexDirection: "column" }}>
                <span
                  style={{
                    fontSize: "22px",
                    fontWeight: 700,
                    color: "#261F22",
                    letterSpacing: "-0.02em",
                  }}
                >
                  {siteConfig.name}
                </span>
                <span style={{ fontSize: "14px", color: "#9A8B8F" }}>
                  Portfolio &amp; Selected Work
                </span>
              </div>
            </div>

            {/* Availability Pill */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "10px",
                padding: "10px 20px",
                borderRadius: "999px",
                backgroundColor: "#FAF4F5",
                border: "1.5px solid #EFE3E6",
                fontSize: "15px",
                fontWeight: 600,
                color: "#6B5E62",
              }}
            >
              <div
                style={{
                  width: "10px",
                  height: "10px",
                  borderRadius: "999px",
                  backgroundColor: "#B56576",
                }}
              />
              <span>{siteConfig.experienceBadge}</span>
            </div>
          </div>

          {/* Main Editorial Title */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "14px",
              marginTop: "12px",
            }}
          >
            <div
              style={{
                fontSize: "16px",
                fontWeight: 700,
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                color: "#B56576",
              }}
            >
              {siteConfig.role}
            </div>

            <div
              style={{
                fontSize: "62px",
                fontWeight: 700,
                letterSpacing: "-0.03em",
                lineHeight: 1.08,
                color: "#261F22",
              }}
            >
              {siteConfig.fullName}
            </div>

            <div
              style={{
                fontSize: "24px",
                lineHeight: 1.45,
                color: "#6B5E62",
                maxWidth: "880px",
              }}
            >
              Crafting responsive, maintainable web applications focused on
              clarity, accessibility, and thoughtful interaction design.
            </div>
          </div>

          {/* Bottom Tech Stack & Location */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              width: "100%",
              paddingTop: "26px",
              borderTop: "1.5px solid #EFE3E6",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              {stackHighlights.map((tech) => (
                <div
                  key={tech}
                  style={{
                    padding: "8px 16px",
                    borderRadius: "999px",
                    backgroundColor: "#F7E8EC",
                    color: "#9D5061",
                    fontSize: "15px",
                    fontWeight: 600,
                  }}
                >
                  {tech}
                </div>
              ))}
            </div>

            <div
              style={{
                fontSize: "16px",
                fontWeight: 500,
                color: "#9A8B8F",
              }}
            >
              {siteConfig.location}
            </div>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
