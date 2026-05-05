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
          display: "flex",
          width: "100%",
          height: "100%",
          background:
            "linear-gradient(135deg, rgba(246,239,231,1) 0%, rgba(233,219,205,1) 100%)",
          color: "#2f221b",
          padding: "64px",
          flexDirection: "column",
          justifyContent: "space-between",
          fontFamily: "Segoe UI, Arial, sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "14px",
            fontSize: 26,
            letterSpacing: "0.24em",
            textTransform: "uppercase",
            color: "#8f7d70",
          }}
        >
          <span>EL Hatab</span>
          <span>Outdoor Living</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
          <div
            style={{
              fontSize: 84,
              fontWeight: 700,
              lineHeight: 1.05,
              maxWidth: "78%",
            }}
          >
            واجهة أنيقة للأثاث الخارجي
          </div>
          <div
            style={{
              fontSize: 32,
              lineHeight: 1.6,
              maxWidth: "64%",
              color: "#6f5f54",
            }}
          >
            حركة ناعمة، ألوان هادئة، وتجربة جاهزة لربط المنتجات لاحقًا.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            gap: "14px",
            alignItems: "center",
          }}
        >
          {["Static Ready", "RTL", "Premium Hover"].map((item) => (
            <div
              key={item}
              style={{
                display: "flex",
                padding: "14px 22px",
                borderRadius: "999px",
                background: "rgba(255,255,255,0.7)",
                fontSize: 24,
                color: "#2f221b",
              }}
            >
              {item}
            </div>
          ))}
        </div>
      </div>
    ),
    size,
  );
}
