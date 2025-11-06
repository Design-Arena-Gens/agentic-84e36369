import Head from "next/head";

const SEGMENTS = [
  20, 1, 18, 4, 13, 6, 10, 15, 2, 17, 3, 19, 7, 16, 8, 11, 14, 9, 12, 5
];

const BOARD_DIMENSIONS = {
  boardRadius: 240,
  doubleOuter: 240,
  doubleInner: 214,
  outerSingleOuter: 214,
  outerSingleInner: 174,
  tripleOuter: 174,
  tripleInner: 146,
  innerSingleOuter: 146,
  innerSingleInner: 92,
  outerBull: 40,
  innerBull: 14,
  numberRing: 266,
  borderOuter: 278
};

const SINGLE_COLORS = ["#101010", "#f4f4f4"];
const ACCENT_COLORS = ["#c22d2b", "#13892c"];
const WIRE_COLOR = "#c8c8c8";

const degToRad = (angle) => ((angle - 90) * Math.PI) / 180;

const polarToCartesian = (radius, angle) => {
  const radians = degToRad(angle);
  return {
    x: round(radius * Math.cos(radians)),
    y: round(radius * Math.sin(radians))
  };
};

const ringSlicePath = (innerRadius, outerRadius, startAngle, endAngle) => {
  const startOuter = polarToCartesian(outerRadius, startAngle);
  const endOuter = polarToCartesian(outerRadius, endAngle);
  const startInner = polarToCartesian(innerRadius, endAngle);
  const endInner = polarToCartesian(innerRadius, startAngle);
  const largeArcFlag = endAngle - startAngle > 180 ? 1 : 0;

  return [
    `M ${startOuter.x} ${startOuter.y}`,
    `A ${outerRadius} ${outerRadius} 0 ${largeArcFlag} 1 ${endOuter.x} ${endOuter.y}`,
    `L ${startInner.x} ${startInner.y}`,
    `A ${innerRadius} ${innerRadius} 0 ${largeArcFlag} 0 ${endInner.x} ${endInner.y}`,
    "Z"
  ].join(" ");
};

const round = (value) => Math.round(value * 1000) / 1000;

export default function Home() {
  return (
    <>
      <Head>
        <title>Precision Dartboard SVG</title>
        <meta
          name="description"
          content="A realistic, precision-crafted SVG rendering of a classic dartboard."
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Orbitron:wght@600&display=swap"
          rel="stylesheet"
        />
      </Head>

      <main className="container">
        <div className="board-wrapper">
          <svg
            viewBox="-300 -300 600 600"
            role="img"
            aria-label="Realistic dartboard with standard numbering and color scheme"
          >
            <defs>
              <radialGradient id="boardGradient" r="80%">
                <stop offset="0%" stopColor="#303030" />
                <stop offset="60%" stopColor="#181818" />
                <stop offset="100%" stopColor="#050505" />
              </radialGradient>
              <linearGradient id="wireGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#f8f8f8" />
                <stop offset="50%" stopColor="#d0d0d0" />
                <stop offset="100%" stopColor="#979797" />
              </linearGradient>
            </defs>

            <circle
              r={BOARD_DIMENSIONS.borderOuter}
              fill="#050505"
              stroke="url(#wireGradient)"
              strokeWidth="6"
            />
            <circle
              r={BOARD_DIMENSIONS.doubleOuter}
              fill="url(#boardGradient)"
              stroke="#121212"
              strokeWidth="8"
            />

            {SEGMENTS.map((value, index) => {
              const centerAngle = index * (360 / SEGMENTS.length);
              const startAngle = centerAngle - 9;
              const endAngle = centerAngle + 9;
              const singleColor = SINGLE_COLORS[index % 2];
              const accentColor = ACCENT_COLORS[index % 2];

              const paths = [
                {
                  d: ringSlicePath(
                    BOARD_DIMENSIONS.outerSingleInner,
                    BOARD_DIMENSIONS.outerSingleOuter,
                    startAngle,
                    endAngle
                  ),
                  fill: singleColor
                },
                {
                  d: ringSlicePath(
                    BOARD_DIMENSIONS.tripleInner,
                    BOARD_DIMENSIONS.tripleOuter,
                    startAngle,
                    endAngle
                  ),
                  fill: accentColor
                },
                {
                  d: ringSlicePath(
                    BOARD_DIMENSIONS.innerSingleInner,
                    BOARD_DIMENSIONS.innerSingleOuter,
                    startAngle,
                    endAngle
                  ),
                  fill: singleColor
                },
                {
                  d: ringSlicePath(
                    BOARD_DIMENSIONS.doubleInner,
                    BOARD_DIMENSIONS.doubleOuter,
                    startAngle,
                    endAngle
                  ),
                  fill: accentColor
                }
              ];

              return (
                <g key={value}>
                  {paths.map((segment, idx) => (
                    <path
                      key={idx}
                      d={segment.d}
                      fill={segment.fill}
                      stroke="url(#wireGradient)"
                      strokeWidth={idx === 1 || idx === 3 ? 1.6 : 1.2}
                    />
                  ))}
                </g>
              );
            })}

            <circle
              r={BOARD_DIMENSIONS.outerBull}
              fill={ACCENT_COLORS[1]}
              stroke="url(#wireGradient)"
              strokeWidth="3"
            />
            <circle
              r={BOARD_DIMENSIONS.innerBull}
              fill={ACCENT_COLORS[0]}
              stroke="url(#wireGradient)"
              strokeWidth="3"
            />

            <circle
              r={BOARD_DIMENSIONS.innerSingleInner}
              fill="none"
              stroke="url(#wireGradient)"
              strokeWidth="2"
            />
            <circle
              r={BOARD_DIMENSIONS.tripleInner}
              fill="none"
              stroke="url(#wireGradient)"
              strokeWidth="2"
            />
            <circle
              r={BOARD_DIMENSIONS.tripleOuter}
              fill="none"
              stroke="url(#wireGradient)"
              strokeWidth="2"
            />
            <circle
              r={BOARD_DIMENSIONS.outerSingleInner}
              fill="none"
              stroke="url(#wireGradient)"
              strokeWidth="2"
            />

            <g className="numbers">
              {SEGMENTS.map((value, index) => {
                const angle = index * (360 / SEGMENTS.length);
                const position = polarToCartesian(
                  BOARD_DIMENSIONS.numberRing,
                  angle
                );
                return (
                  <text
                    key={value}
                    x={position.x}
                    y={position.y}
                    fill="#f2f2f2"
                    fontSize="28"
                    fontFamily="'Orbitron', 'Segoe UI', sans-serif"
                    textAnchor="middle"
                    dominantBaseline="middle"
                  >
                    {value}
                  </text>
                );
              })}
            </g>
          </svg>
        </div>
        <section className="caption">
          <h1>Classic Steel-Tip Dartboard</h1>
          <p>
            High-fidelity SVG rendering featuring the authentic double- and
            triple-ring layout, the traditional red and green accents, and the
            iconic number ring.
          </p>
        </section>
      </main>
      <style jsx>{`
        .container {
          min-height: 100vh;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 2.5rem;
          padding: 2rem;
        }

        .board-wrapper {
          width: min(90vw, 32rem);
          height: min(90vw, 32rem);
          display: grid;
          place-items: center;
          background: radial-gradient(
            circle at center,
            rgba(255, 255, 255, 0.08),
            rgba(0, 0, 0, 0.6)
          );
          border-radius: 50%;
          padding: 2rem;
          box-shadow:
            0 30px 70px rgba(0, 0, 0, 0.65),
            inset 0 6px 18px rgba(255, 255, 255, 0.08);
        }

        svg {
          width: 100%;
          height: 100%;
        }

        .numbers text {
          letter-spacing: 2px;
        }

        .caption {
          text-align: center;
          max-width: 32rem;
        }

        .caption h1 {
          font-size: clamp(1.8rem, 2.7vw, 2.5rem);
          margin-bottom: 0.75rem;
          letter-spacing: 0.08em;
        }

        .caption p {
          font-size: 1rem;
          line-height: 1.6;
          color: rgba(255, 255, 255, 0.75);
        }

        @media (max-width: 640px) {
          .container {
            padding: 1.5rem 1rem 3rem;
          }
        }
      `}</style>
    </>
  );
}
