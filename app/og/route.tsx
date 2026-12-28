import { readFileSync } from "node:fs";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { getInsight } from "@/lib/insights";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const WIDTH = 1200;
const HEIGHT = 630;

const DEFAULT_TITLE = "Make Your Business Smarter. Faster. Better.";
const DEFAULT_EYEBROW = "AI-powered business transformation & technology consulting";

const NAVY_DEEP = "#0b1426";
const NAVY = "#101b32";
const CYAN = "#39c9e5";
const ON_NAVY = "#f4f6fa";

const GRID_LINES = [74, 222, 370, 518, 666, 814, 962, 1110];

type CardFont = {
  name: string;
  data: ArrayBuffer;
  weight: 400 | 500 | 600 | 700;
  style: "normal";
};

let cachedFonts: CardFont[] | undefined;

function loadFonts(): CardFont[] {
  if (!cachedFonts) {
    cachedFonts = ([400, 500, 600, 700] as const).map((weight) => {
      const file = readFileSync(join(process.cwd(), `assets/fonts/instrument-sans-${weight}.ttf`));
      const data = file.buffer.slice(file.byteOffset, file.byteOffset + file.byteLength) as ArrayBuffer;
      return { name: "Instrument Sans", data, weight, style: "normal" };
    });
  }
  return cachedFonts;
}

// The card renderer decodes JPEG and PNG but not WebP, so article art is read from
// the JPEG sibling that sits beside each source image in /public/images/insights.
const CARD_IMAGE_TYPES: Record<string, string> = {
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png"
};

function loadInsightPhoto(slug: string | null) {
  if (!slug) return null;
  const article = getInsight(slug);
  if (!article) return null;
  const src = article.image.src;
  if (!src.startsWith("/images/insights/")) return null;
  const cardSrc = src.replace(/\.webp$/i, ".jpg");
  const mime = CARD_IMAGE_TYPES[cardSrc.slice(cardSrc.lastIndexOf(".")).toLowerCase()];
  if (!mime) return null;
  try {
    const file = readFileSync(join(process.cwd(), "public", cardSrc));
    return `data:${mime};base64,${file.toString("base64")}`;
  } catch {
    return null;
  }
}

function cleanText(value: string | null, maxLength: number, fallback: string) {
  const text = (value ?? "")
    .replace(/[\u0000-\u001f\u007f]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  if (!text) return fallback;
  return text.length > maxLength ? `${text.slice(0, maxLength - 1).trimEnd()}…` : text;
}

function headlineSize(title: string) {
  if (title.length <= 34) return 76;
  if (title.length <= 50) return 68;
  if (title.length <= 68) return 60;
  if (title.length <= 86) return 52;
  if (title.length <= 105) return 46;
  return 42;
}

function LogoMark({ size }: { size: number }) {
  const unit = size / 36;
  const tile = 13 * unit;
  const radius = 3.5 * unit;
  return (
    <div style={{ display: "flex", position: "relative", width: size, height: size, flexShrink: 0 }}>
      <div
        style={{
          display: "flex",
          position: "absolute",
          left: 3 * unit,
          top: 4 * unit,
          width: tile,
          height: tile,
          borderRadius: radius,
          background: "#ffffff"
        }}
      />
      <div
        style={{
          display: "flex",
          position: "absolute",
          left: 3 * unit,
          top: 20 * unit,
          width: tile,
          height: tile,
          borderRadius: radius,
          background: "#ffffff"
        }}
      />
      <div
        style={{
          display: "flex",
          position: "absolute",
          left: 20 * unit,
          top: 20 * unit,
          width: tile,
          height: tile,
          borderRadius: radius,
          background: "#ffffff"
        }}
      />
      <div
        style={{
          display: "flex",
          position: "absolute",
          left: 22 * unit,
          top: 2 * unit,
          width: tile,
          height: tile,
          borderRadius: radius,
          background: CYAN,
          transform: "rotate(7deg)"
        }}
      />
    </div>
  );
}

function Headline({ title, width }: { title: string; width: number }) {
  return (
    <div
      style={{
        display: "flex",
        fontSize: headlineSize(title),
        fontWeight: 600,
        lineHeight: 1.08,
        letterSpacing: "-0.03em",
        color: "#ffffff",
        maxWidth: width
      }}
    >
      {title}
    </div>
  );
}

function OgCard({ title, eyebrow, photo }: { title: string; eyebrow: string; photo: string | null }) {
  return (
    <div
      style={{
        display: "flex",
        position: "relative",
        width: WIDTH,
        height: HEIGHT,
        overflow: "hidden",
        backgroundColor: NAVY_DEEP,
        color: ON_NAVY,
        fontFamily: "Instrument Sans"
      }}
    >
      {photo ? (
        <>
          <img
            src={photo}
            alt=""
            width={WIDTH}
            height={HEIGHT}
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              width: WIDTH,
              height: HEIGHT,
              objectFit: "cover"
            }}
          />
          <div
            style={{
              display: "flex",
              position: "absolute",
              inset: 0,
              background:
                "linear-gradient(90deg, rgba(11, 20, 38, 1) 0%, rgba(11, 20, 38, 0.97) 38%, rgba(11, 20, 38, 0.86) 56%, rgba(11, 20, 38, 0.44) 76%, rgba(11, 20, 38, 0.14) 100%)"
            }}
          />
          <div
            style={{
              display: "flex",
              position: "absolute",
              inset: 0,
              background:
                "linear-gradient(180deg, rgba(11, 20, 38, 0.55) 0%, rgba(11, 20, 38, 0) 30%, rgba(11, 20, 38, 0) 66%, rgba(11, 20, 38, 0.74) 100%)"
            }}
          />
        </>
      ) : (
        <>
          <div
            style={{
              display: "flex",
              position: "absolute",
              inset: 0,
              background: "radial-gradient(760px 560px at 84% 8%, rgba(57, 201, 229, 0.2), transparent 70%)"
            }}
          />
          {GRID_LINES.map((x) => (
            <div
              key={x}
              style={{
                display: "flex",
                position: "absolute",
                top: 0,
                bottom: 0,
                left: x,
                width: 1,
                background: "rgba(255, 255, 255, 0.05)"
              }}
            />
          ))}
        </>
      )}

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          position: "relative",
          width: "100%",
          height: "100%",
          padding: "58px 72px 48px"
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <LogoMark size={48} />
            <div style={{ display: "flex", flexDirection: "column", lineHeight: 1 }}>
              <span style={{ fontSize: 32, fontWeight: 600, letterSpacing: "-0.03em", color: "#ffffff" }}>
                PixeLift
              </span>
              <span
                style={{
                  marginTop: 5,
                  fontSize: 12,
                  fontWeight: 600,
                  letterSpacing: "0.32em",
                  color: CYAN
                }}
              >
                SOLUTIONS
              </span>
            </div>
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 16,
              fontWeight: 600,
              letterSpacing: "0.16em",
              textTransform: "uppercase",
              color: "rgba(244, 246, 250, 0.55)"
            }}
          >
            India · UAE · Middle East
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", flex: 1, gap: 40 }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 22, flex: 1, minWidth: 0 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <div style={{ display: "flex", width: 11, height: 11, background: CYAN, flexShrink: 0 }} />
              <div
                style={{
                  display: "flex",
                  fontSize: 18,
                  fontWeight: 600,
                  letterSpacing: "0.16em",
                  textTransform: "uppercase",
                  color: CYAN,
                  lineHeight: 1.35,
                  maxWidth: 640
                }}
              >
                {eyebrow}
              </div>
            </div>
            <Headline title={title} width={photo ? 640 : 770} />
          </div>

          {photo ? null : (
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: 252,
                height: 252,
                flexShrink: 0,
                borderRadius: 60,
                border: "1px solid rgba(255, 255, 255, 0.1)",
                background: `linear-gradient(160deg, #172640 0%, ${NAVY} 55%, ${NAVY_DEEP} 100%)`,
                boxShadow: "0 30px 70px rgba(4, 10, 22, 0.55)"
              }}
            >
              <LogoMark size={152} />
            </div>
          )}
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            paddingTop: 20,
            borderTop: "1px solid rgba(255, 255, 255, 0.12)"
          }}
        >
          <span style={{ fontSize: 20, fontWeight: 500, color: "rgba(244, 246, 250, 0.82)" }}>
            Technology That Moves Business Forward.
          </span>
          <span style={{ fontSize: 20, fontWeight: 600, letterSpacing: "-0.01em", color: CYAN }}>
            pixeliftsolutions.com
          </span>
        </div>
      </div>
    </div>
  );
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const title = cleanText(searchParams.get("title"), 120, DEFAULT_TITLE);
  const eyebrow = cleanText(searchParams.get("eyebrow"), 64, DEFAULT_EYEBROW);
  const photo = loadInsightPhoto(searchParams.get("insight"));

  const image = new ImageResponse(<OgCard title={title} eyebrow={eyebrow} photo={photo} />, {
    width: WIDTH,
    height: HEIGHT,
    fonts: loadFonts()
  });
  image.headers.set("Cache-Control", "public, max-age=3600, s-maxage=604800, stale-while-revalidate=86400");
  return image;
}
