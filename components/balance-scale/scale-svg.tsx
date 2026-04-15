"use client"

interface ScaleSVGProps {
  kindCount: number
  hurtfulCount: number
}

export function ScaleSVG({ kindCount, hurtfulCount }: ScaleSVGProps) {
  const diff = hurtfulCount - kindCount
  const maxTilt = 24
  const tiltDeg = Math.max(-maxTilt, Math.min(maxTilt, diff * 3.8))
  const rad = (tiltDeg * Math.PI) / 180

  const W = 520
  const H = 130
  const cx = W / 2
  const pivotY = 32
  const beamLen = 155

  const lx = cx - beamLen
  const rx = cx + beamLen
  const ly = pivotY - Math.sin(rad) * beamLen
  const ry = pivotY + Math.sin(rad) * beamLen
  const chainLen = 26
  const lcy = ly + chainLen
  const rcy = ry + chainLen
  const panW = 92
  const panH = 10

  // Pan colours change based on which side is heavier
  const kindPan = diff < 0 ? '#0F6E56' : diff === 0 ? '#1D9E75' : '#9FE1CB'
  const hurtPan = diff > 0 ? '#993C1D' : diff === 0 ? '#D85A30' : '#F5C4B3'

  return (
    <svg 
      className="overflow-visible block w-full max-w-[520px]" 
      viewBox={`0 0 ${W} ${H}`}
      preserveAspectRatio="xMidYMid meet"
    >
      {/* Stand */}
      <line x1={cx} y1={pivotY} x2={cx} y2={H - 6} stroke="#5F5E5A" strokeWidth="4" strokeLinecap="round" />
      <ellipse cx={cx} cy={H - 6} rx="16" ry="7" fill="#444441" />
      
      {/* Pivot */}
      <circle cx={cx} cy={pivotY} r="9" fill="#0D7377" />
      <circle cx={cx} cy={pivotY} r="4" fill="#FFFFFF" />
      
      {/* Beam */}
      <line x1={lx} y1={ly} x2={rx} y2={ry} stroke="#2C2C2A" strokeWidth="6" strokeLinecap="round" />
      
      {/* Chains */}
      <line x1={lx} y1={ly} x2={lx} y2={lcy} stroke="#888780" strokeWidth="2" strokeDasharray="4 3" />
      <line x1={rx} y1={ry} x2={rx} y2={rcy} stroke="#888780" strokeWidth="2" strokeDasharray="4 3" />
      
      {/* Pans */}
      <rect x={lx - panW / 2} y={lcy} width={panW} height={panH} rx="5" fill={kindPan} />
      <rect x={rx - panW / 2} y={rcy} width={panW} height={panH} rx="5" fill={hurtPan} />
    </svg>
  )
}
