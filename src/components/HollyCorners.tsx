import './HollyCorners.css'

const LEAF_PATH = [
  'M0,-28',
  'C3,-25 6,-22 9,-19',
  'L12,-15',
  'L7,-11',
  'L13,-6',
  'L9,-1',
  'L11,3',
  'C10,8 5,12 0,14',
  'C-5,12 -10,8 -11,3',
  'L-9,-1',
  'L-13,-6',
  'L-7,-11',
  'L-12,-15',
  'L-9,-19',
  'C-6,-22 -3,-25 0,-28',
  'Z',
].join(' ')

const VEIN_PATH = 'M0,-25 C-1,-12 0,2 0,12'

type PlacedProps = {
  transform: string
}

function Leaf({ transform }: PlacedProps) {
  return (
    <g transform={transform}>
      <path
        d={LEAF_PATH}
        fill="var(--holly-green)"
        stroke="var(--holly-green)"
        strokeWidth="1"
        strokeLinejoin="round"
      />
      <path
        d={VEIN_PATH}
        fill="none"
        stroke="var(--holly-green-dark)"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </g>
  )
}

function Berry({ transform }: PlacedProps) {
  return (
    <g transform={transform}>
      <circle r="5.5" fill="var(--berry-red)" />
      <circle cx="-1.8" cy="-1.8" r="1.5" fill="var(--berry-highlight)" />
    </g>
  )
}

function HollySprig({ className }: { className: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 150 150"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* stem running from the corner towards the centre */}
      <path
        d="M4,6 C46,36 86,68 118,108"
        fill="none"
        stroke="var(--holly-green-dark)"
        strokeWidth="3"
        strokeLinecap="round"
      />

      {/* leaves fanned out along the stem */}
      <Leaf transform="translate(18,20) rotate(55)" />
      <Leaf transform="translate(50,48) rotate(-18) scale(0.95)" />
      <Leaf transform="translate(84,76) rotate(28)" />
      <Leaf transform="translate(112,100) rotate(-22) scale(0.9)" />

      {/* berry clusters */}
      <Berry transform="translate(60,58)" />
      <Berry transform="translate(74,68)" />
      <Berry transform="translate(62,76)" />
      <Berry transform="translate(106,96)" />
    </svg>
  )
}

export function HollyCorners() {
  return (
    <div className="corners" aria-hidden="true">
      <HollySprig className="corners__item corners__item--tl" />
      <HollySprig className="corners__item corners__item--tr" />
      <HollySprig className="corners__item corners__item--bl" />
      <HollySprig className="corners__item corners__item--br" />
    </div>
  )
}
