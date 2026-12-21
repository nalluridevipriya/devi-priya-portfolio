import Image, { type ImageProps } from "next/image"

// Sample data from the medicine list, thyroid report and ticket date picker.
// Coordinates are in each original export's pixel grid, including zoom views.
const dose = "Fri | April 17 | 2026"
const thyroid = "Apr 15, 2026"
const visit = "May 4, 2026"
type Field = [
  label: string,
  x: number,
  baseline: number,
  width: number,
  size: number,
  color: string,
]
type Screen = { width: number; height: number; fields: Field[] }

const health = "/work/healthcare-management-app"
const arizona = "/work/arizona-science-center"
const screens: Record<string, Screen> = {
  [`${health}/app-screens/home-start.png`]: {
    width: 720,
    height: 1934,
    fields: [
      [dose, 64, 268, 310, 31, "#999"],
      [thyroid, 224, 778, 150, 20, "#999"],
      ["Vaccine", 496, 1388, 145, 24, "#444"],
    ],
  },
  [`${health}/study/test-status.png`]: {
    width: 708,
    height: 472,
    fields: [[thyroid, 218, 63, 150, 20, "#999"]],
  },
  [`${health}/healthcare-phone-mockup-v2.png`]: {
    width: 1058,
    height: 1752,
    fields: [
      [dose, 194, 347, 255, 25, "#999"],
      [thyroid, 322, 756, 125, 16, "#999"],
    ],
  },
  [`${health}/healthcare-prototype-flow-sr.png`]: {
    width: 3294,
    height: 3121,
    fields: [
      [dose, 362, 1466, 255, 25, "#999"],
      [thyroid, 490, 1876, 125, 16, "#999"],
      [thyroid, 2408, 1506, 125, 16, "#999"],
      ["Vaccine", 795, 2366, 120, 19, "#444"],
    ],
  },
  [`${arizona}/ticket-confirmation-redesign.png`]: {
    width: 2880,
    height: 3736,
    fields: [[visit, 748, 1416, 250, 32, "#000"]],
  },
  [`${arizona}/study/success.webp`]: {
    width: 1562,
    height: 950,
    fields: [[visit, 86, 512, 250, 32, "#000"]],
  },
}

export function PrototypeLayer({ src }: { src: string }) {
  const { width, height, fields } = screens[src]
  return (
    <>
      <image href={src} width={width} height={height} />
      {fields.map(([label, x, y, w, size, color]) => (
        <g key={y}>
          <rect
            x={x - 3}
            y={y - size}
            width={w}
            height={size * 1.35}
            fill="white"
          />
          <text
            x={x}
            y={y}
            fill={color}
            fontSize={size}
            fontFamily="Arial, sans-serif"
            fontWeight={label === dose ? 600 : 400}
            letterSpacing="0"
          >
            {label}
          </text>
        </g>
      ))}
    </>
  )
}

export function PrototypeImage(props: ImageProps) {
  const { src, alt, className, fill } = props
  if (typeof src !== "string" || !screens[src]) return <Image {...props} />
  const { width, height } = screens[src]
  return (
    <svg
      data-prototype=""
      role="img"
      aria-label={alt || undefined}
      aria-hidden={!alt}
      className={className}
      width="100%"
      height={fill ? "100%" : undefined}
      viewBox={`0 0 ${width} ${height}`}
      preserveAspectRatio="xMidYMin slice"
    >
      <PrototypeLayer src={src} />
    </svg>
  )
}
