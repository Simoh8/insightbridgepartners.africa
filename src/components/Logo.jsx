/** IBP brand lockup - official logo image on a white chip so it stays readable over dark areas. */
export function LogoMark({ height = 44 }) {
  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        backgroundColor: '#fff',
        borderRadius: 10,
        padding: '7px 14px',
        flexShrink: 0,
        boxShadow: '0 1px 4px rgba(12,23,48,0.12)',
      }}
    >
      <img
        src="/logo.png"
        alt="Insight Bridge Partners"
        style={{ display: 'block', height, width: 'auto' }}
        loading="eager"
        fetchPriority="high"
      />
    </span>
  )
}

/** Full brand lockup: mark + name + descriptor. */
export function Brand({ small = 'Bridging evidence and decision-making' }) {
  return (
    <>
      <LogoMark />
      <span>
        Insight Bridge Partners
        <small>{small}</small>
      </span>
    </>
  )
}
