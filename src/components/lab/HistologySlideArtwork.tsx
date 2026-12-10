import type { MicroscopeSlideId } from '../../types/content'

interface HistologySlideArtworkProps {
  slideId: MicroscopeSlideId
  stainMode: 'he' | 'ihq'
}

export function HistologySlideArtwork({
  slideId,
  stainMode,
}: HistologySlideArtworkProps) {
  const isIhq = stainMode === 'ihq'

  if (slideId === 'elena-biopsia-mama') {
    const bgTint = isIhq ? '#F5F6F8' : '#FBEFF4'
    const stromaStroke = isIhq ? '#CBD5E1' : '#E7B5C9'
    const normalNucleus = isIhq ? '#4A6FA5' : '#5B2C6F'
    const tumorCytoplasm = isIhq ? '#E6E9F0' : '#E598B8'
    const tumorNucleus = isIhq ? '#7A3E10' : '#4A1942'

    return (
      <svg
        viewBox="0 0 1000 680"
        width="100%"
        height="100%"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id="elenaBg" cx="50%" cy="50%" r="70%">
            <stop offset="0%" stopColor={bgTint} />
            <stop offset="100%" stopColor={isIhq ? '#E7ECF2' : '#F3DCE7'} />
          </radialGradient>
        </defs>

        <rect width="1000" height="680" fill="url(#elenaBg)" />

        {/* Haces de colágeno del estroma desmoplásico */}
        <g stroke={stromaStroke} strokeWidth="5" fill="none" opacity="0.72">
          <path d="M40 480 Q 250 420, 480 490 T 940 460" />
          <path d="M60 530 Q 290 470, 510 535 T 960 515" />
          <path d="M120 585 Q 360 520, 620 580 T 950 570" />
          <path d="M350 160 Q 520 210, 690 150 T 960 185" />
          <path d="M360 390 Q 550 445, 760 395 T 970 410" />
          <path d="M80 120 Q 220 85, 380 130" />
        </g>

        {/* Fibroblastos fusiformes del estroma */}
        <g fill={isIhq ? '#64748B' : '#884E75'} opacity="0.65">
          {[
            [390, 465, -12],
            [455, 485, 8],
            [520, 515, -6],
            [640, 470, 14],
            [310, 520, -15],
            [730, 440, 5],
            [480, 185, 11],
          ].map(([cx, cy, rot], idx) => (
            <ellipse
              key={idx}
              cx={cx}
              cy={cy}
              rx="15"
              ry="3.8"
              transform={`rotate(${rot} ${cx} ${cy})`}
            />
          ))}
        </g>

        {/* IZQUIERDA: Conducto mamario conservado con membrana basal intacta */}
        <g>
          {/* Membrana basal continua */}
          <circle
            cx="225"
            cy="265"
            r="104"
            fill={isIhq ? '#EEF2F7' : '#F9DFEA'}
            stroke={isIhq ? '#475569' : '#8E3B63'}
            strokeWidth="5"
          />
          {/* Luz central limpia del conducto */}
          <circle cx="225" cy="265" r="52" fill="#FFFFFF" opacity="0.92" />

          {/* Capa mioepitelial externa + epitelial luminal ordenada */}
          {Array.from({ length: 18 }).map((_, i) => {
            const angle = (i / 18) * Math.PI * 2
            const xOuter = 225 + Math.cos(angle) * 90
            const yOuter = 265 + Math.sin(angle) * 90
            const xInner = 225 + Math.cos(angle) * 68
            const yInner = 265 + Math.sin(angle) * 68
            return (
              <g key={i}>
                <circle
                  cx={xOuter}
                  cy={yOuter}
                  r="6"
                  fill={isIhq ? '#64748B' : '#76448A'}
                />
                <circle
                  cx={xInner}
                  cy={yInner}
                  r="11"
                  fill={isIhq ? '#DCE4F0' : '#F1B6CE'}
                />
                <circle
                  cx={xInner}
                  cy={yInner}
                  r="6.2"
                  fill={i % 4 === 0 && isIhq ? '#8C4A15' : normalNucleus}
                />
              </g>
            )
          })}
        </g>

        {/* CENTRO-DERECHA: Nidos irregulares de carcinoma ductal infiltrante (sin membrana basal) */}
        {[
          {
            path: 'M460 250 C 510 215, 605 225, 625 280 C 645 335, 585 385, 515 375 C 455 365, 430 295, 460 250 Z',
            cells: [
              [495, 265, 11, true],
              [535, 255, 13, true],
              [575, 272, 12, true],
              [595, 310, 14, true],
              [555, 305, 13, true],
              [512, 308, 12, false],
              [478, 302, 10, true],
              [530, 345, 13, true],
              [570, 342, 11, true],
              [495, 340, 11, true],
            ],
          },
          {
            path: 'M610 340 C 660 315, 725 345, 730 395 C 735 438, 675 458, 625 438 C 585 420, 580 360, 610 340 Z',
            cells: [
              [632, 368, 12, true],
              [672, 358, 13, true],
              [702, 388, 11, true],
              [662, 398, 14, true],
              [625, 405, 11, true],
              [682, 424, 12, false],
            ],
          },
          {
            path: 'M415 355 C 445 340, 482 365, 475 398 C 468 424, 425 425, 408 398 Z',
            cells: [
              [435, 378, 11, true],
              [458, 392, 12, true],
              [428, 404, 10, true],
            ],
          },
        ].map((nest, nIdx) => (
          <g key={nIdx}>
            <path
              d={nest.path}
              fill={tumorCytoplasm}
              stroke={isIhq ? '#94A3B8' : '#C76B95'}
              strokeWidth="2"
              strokeDasharray="6 4"
            />
            {nest.cells.map(([cx, cy, r, erPos], cIdx) => {
              const nucleusFill = isIhq
                ? erPos
                  ? tumorNucleus
                  : '#5B7BA6'
                : tumorNucleus
              return (
                <g key={cIdx}>
                  <circle
                    cx={Number(cx)}
                    cy={Number(cy)}
                    r={Number(r) + 5}
                    fill={isIhq ? '#E2E8F0' : '#DF88AE'}
                    opacity="0.7"
                  />
                  <circle
                    cx={Number(cx)}
                    cy={Number(cy)}
                    r={Number(r)}
                    fill={nucleusFill}
                  />
                  <circle
                    cx={Number(cx) - 3}
                    cy={Number(cy) - 2}
                    r={2.4}
                    fill={isIhq && erPos ? '#431F05' : '#230920'}
                  />
                </g>
              )
            })}
          </g>
        ))}

        {/* DERECHA ARRIBA: Capilar sanguíneo y vaso linfático peritumoral libres */}
        <g>
          <ellipse
            cx="785"
            cy="225"
            rx="52"
            ry="32"
            fill="#FFFFFF"
            stroke={isIhq ? '#64748B' : '#A9446A'}
            strokeWidth="3.5"
          />
          {/* Eritrocitos en la luz capilar */}
          <circle cx="770" cy="222" r="7" fill={isIhq ? '#CBD5E1' : '#E05368'} />
          <circle cx="788" cy="230" r="7" fill={isIhq ? '#CBD5E1' : '#E05368'} />
          <circle cx="803" cy="220" r="6.5" fill={isIhq ? '#CBD5E1' : '#E05368'} />
          {/* Vaso linfático fino adyacente */}
          <ellipse
            cx="855"
            cy="265"
            rx="28"
            ry="16"
            fill="#FFFFFF"
            stroke={isIhq ? '#94A3B8' : '#B97A95'}
            strokeWidth="2"
          />
        </g>

        {/* Regla micrométrica didáctica en esquina */}
        <g transform="translate(796, 625)">
          <rect
            x="-10"
            y="-18"
            width="184"
            height="32"
            rx="6"
            fill="rgba(25, 22, 23, 0.78)"
          />
          <line x1="5" y1="2" x2="105" y2="2" stroke="#FCFBF7" strokeWidth="2.5" />
          <line x1="5" y1="-4" x2="5" y2="8" stroke="#FCFBF7" strokeWidth="2" />
          <line x1="105" y1="-4" x2="105" y2="8" stroke="#FCFBF7" strokeWidth="2" />
          <text
            x="114"
            y="6"
            fill="#FCFBF7"
            fontSize="12"
            fontFamily="monospace"
          >
            100 µm
          </text>
        </g>
      </svg>
    )
  }

  if (slideId === 'andres-ganglio-linfatico') {
    return (
      <svg
        viewBox="0 0 1000 680"
        width="100%"
        height="100%"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <rect
          width="1000"
          height="680"
          fill={isIhq ? '#F2F5F9' : '#F6EAF4'}
        />

        {/* Bandas fibrosas nodulares características (esclerosis nodular) */}
        <g
          stroke={isIhq ? '#CBD5E1' : '#E4B7CE'}
          strokeWidth="22"
          fill="none"
          strokeLinecap="round"
        >
          <path d="M90 80 Q 310 250, 210 610" />
          <path d="M220 210 Q 520 150, 860 220" />
          <path d="M740 90 Q 690 380, 820 620" />
        </g>

        {/* Miles de linfocitos reactivos pequeños del fondo */}
        <g fill={isIhq ? '#7B93B4' : '#5E3370'} opacity="0.72">
          {Array.from({ length: 130 }).map((_, idx) => {
            const x = 110 + ((idx * 73) % 790)
            const y = 95 + ((idx * 109) % 500)
            return <circle key={idx} cx={x} cy={y} r={idx % 5 === 0 ? 6.5 : 5} />
          })}
        </g>

        {/* Células grandes binucleadas tipo Reed-Sternberg ("ojos de búho") */}
        {[
          [540, 330],
          [650, 280],
          [445, 275],
          [590, 445],
        ].map(([cx, cy], idx) => (
          <g key={idx}>
            {/* Halo lacunar claro */}
            <circle cx={cx} cy={cy} r="36" fill="#FFFFFF" opacity="0.82" />
            {/* Membrana celular (marrón intenso en IHQ CD30+) */}
            <circle
              cx={cx}
              cy={cy}
              r="28"
              fill={isIhq ? '#EFE3D5' : '#F0C4DC'}
              stroke={isIhq ? '#8A3B08' : '#9B487B'}
              strokeWidth={isIhq ? '5.5' : '2.5'}
            />
            {isIhq && (
              /* Punto paranuclear de Golgi CD30+ */
              <circle cx={cx} cy={cy + 3} r="5.5" fill="#8A3B08" />
            )}
            {/* Dos lóbulos nucleares en espejo */}
            <ellipse
              cx={cx - 9}
              cy={cy - 2}
              rx="8.5"
              ry="11"
              fill={isIhq ? '#E2E8F0' : '#E8D5E8'}
              stroke={isIhq ? '#475569' : '#4A1E5A'}
              strokeWidth="2.2"
            />
            <ellipse
              cx={cx + 9}
              cy={cy - 2}
              rx="8.5"
              ry="11"
              fill={isIhq ? '#E2E8F0' : '#E8D5E8'}
              stroke={isIhq ? '#475569' : '#4A1E5A'}
              strokeWidth="2.2"
            />
            {/* Nucléolos prominentes */}
            <circle
              cx={cx - 9}
              cy={cy - 2}
              r="4"
              fill={isIhq ? '#5B7BA6' : '#B02E65'}
            />
            <circle
              cx={cx + 9}
              cy={cy - 2}
              r="4"
              fill={isIhq ? '#5B7BA6' : '#B02E65'}
            />
          </g>
        ))}
      </svg>
    )
  }

  // Lámina 03: Interfaz tumor - estroma - vasos - infiltrado inmunitario
  return (
    <svg
      viewBox="0 0 1000 680"
      width="100%"
      height="100%"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <rect width="1000" height="680" fill="#F8F2EC" />

      {/* Red fibrilar de matriz extracelular */}
      <g stroke="#D9C3A8" strokeWidth="3.5" fill="none">
        <path d="M40 120 Q 480 180, 950 110" />
        <path d="M50 350 Q 510 420, 960 340" />
        <path d="M60 540 Q 490 480, 940 560" />
      </g>

      {/* Masa tumoral izquierda-centro */}
      <path
        d="M110 170 C 260 120, 440 175, 465 305 C 490 430, 390 535, 225 520 C 95 505, 65 280, 110 170 Z"
        fill="#EED2D8"
        stroke="#8E2438"
        strokeWidth="3"
      />
      {[
        [210, 250],
        [290, 230],
        [365, 295],
        [330, 375],
        [240, 355],
        [195, 435],
        [385, 345],
        [295, 450],
      ].map(([cx, cy], idx) => (
        <g key={idx}>
          <circle cx={cx} cy={cy} r="24" fill="#DFA3B0" />
          <circle cx={cx} cy={cy} r="12" fill="#7C1D2E" />
        </g>
      ))}

      {/* Red microvascular ramificada a la derecha */}
      <g fill="none" stroke="#B84A39" strokeLinecap="round">
        <path d="M920 170 C 780 190, 710 235, 595 270" strokeWidth="18" opacity="0.28" />
        <path d="M920 170 C 780 190, 710 235, 595 270" strokeWidth="8" />
        <path d="M720 220 C 660 295, 650 365, 540 390" strokeWidth="6" />
        <path d="M670 250 C 590 220, 520 235, 465 265" strokeWidth="5" />
      </g>

      {/* Linfocitos T infiltrantes en la frontera */}
      {[
        [520, 440],
        [560, 455],
        [595, 430],
        [545, 495],
        [490, 395],
        [505, 330],
        [475, 465],
        [625, 475],
      ].map(([cx, cy], idx) => (
        <g key={idx}>
          <circle cx={cx} cy={cy} r="13" fill="#B5D8E2" stroke="#2E6B7E" strokeWidth="2" />
          <circle cx={cx} cy={cy} r="8" fill="#1D4E5F" />
        </g>
      ))}
    </svg>
  )
}
