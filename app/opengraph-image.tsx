import { ImageResponse } from "next/og";

export const alt = "Smart Metro Tech — Where Innovation Defies Limits";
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
          justifyContent: "space-between",
          padding: "64px 72px",
          backgroundColor: "#FAFAFB",
          backgroundImage:
            "radial-gradient(circle at 90% 14%, rgba(37,99,235,0.12), transparent 45%), radial-gradient(circle at 8% 90%, rgba(17,20,27,0.06), transparent 42%)",
          color: "#11141B",
          fontFamily: "system-ui, -apple-system, sans-serif",
        }}
      >
        {/* Top corporate obsidian badge lockup */}
        <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
          <svg
            width="68"
            height="68"
            viewBox="0 0 64 64"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <rect x="2" y="2" width="60" height="60" rx="15" fill="#11141B" />
            <path
              d="M16 21.5C16 19 18 17 20.5 17H43.5C46 17 48 19 48 21.5V28C45.8 28 44 29.8 44 32C44 34.2 45.8 36 48 36V42.5C48 45 46 47 43.5 47H20.5C18 47 16 45 16 42.5V36C18.2 36 20 34.2 20 32C20 29.8 18.2 28 16 28V21.5Z"
              fill="#FFFFFF"
              fillOpacity="0.1"
              stroke="#FFFFFF"
              strokeOpacity="0.28"
              strokeWidth="1.4"
            />
            <path
              d="M19.5 40.5V27.2C19.5 25.8 21.1 25 22.2 25.9L32 34.3L41.8 25.9C42.9 25 44.5 25.8 44.5 27.2V40.5"
              stroke="#FFFFFF"
              strokeWidth="4.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M25.5 23.8C28.6 21.2 35.4 21.2 38.5 23.8"
              stroke="#38BDF8"
              strokeWidth="2.9"
              strokeLinecap="round"
            />
          </svg>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ display: "flex", fontSize: "30px", fontWeight: 700, letterSpacing: "-0.03em" }}>
              <span>Smart Metro&nbsp;</span>
              <span style={{ color: "#2563EB", fontWeight: 600 }}>Tech</span>
            </div>
            <div style={{ fontSize: "14px", color: "#4B5565", fontWeight: 600, letterSpacing: "0.1em", marginTop: "4px" }}>
              ESTABLISHED 18 MARCH 2021 · COLOMBO 2, SRI LANKA
            </div>
          </div>
        </div>

        {/* Center sharp headline */}
        <div style={{ display: "flex", flexDirection: "column", gap: "18px", maxWidth: "940px" }}>
          <div style={{ fontSize: "62px", fontWeight: 800, lineHeight: 1.06, letterSpacing: "-0.03em", color: "#11141B" }}>
            Where Innovation Defies Limits
          </div>
          <div style={{ fontSize: "24px", lineHeight: 1.48, color: "#4B5565" }}>
            Bus ticketing machines, timekeeping terminals, car parking ticketing systems, and versatile ticketing machines for any occasion.
          </div>
        </div>

        {/* Bottom matte obsidian pill strip */}
        <div style={{ display: "flex", alignItems: "center", gap: "12px", flexWrap: "wrap" }}>
          {[
            "Bus Ticketing",
            "Time Keeping Terminal",
            "Carpark",
            "Ticketing Machine for Any Occasion",
          ].map((label) => (
            <div
              key={label}
              style={{
                display: "flex",
                padding: "11px 20px",
                borderRadius: "10px",
                backgroundColor: "#11141B",
                color: "#FFFFFF",
                fontSize: "16px",
                fontWeight: 600,
              }}
            >
              {label}
            </div>
          ))}
        </div>
      </div>
    ),
    size,
  );
}
