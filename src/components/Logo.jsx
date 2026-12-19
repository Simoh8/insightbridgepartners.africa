/** IBP brand mark - uses the official logo image. */
export function LogoMark({ size = 36 }) {
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: size,
        height: size,
        backgroundColor: 'white',
        borderRadius: '50%',
        flexShrink: 0,
      }}
    >
      <img
        src="/logo.png"
        alt="Insight Bridge Partners"
        width={size * 0.85}
        height={size * 0.85}
        loading="eager"
        fetchPriority="high"
        style={{ display: 'block' }}
      />
    </div>
  )
}

/** Full brand lockup: mark + name + descriptor. */
export function Brand({ small = 'Decades of specialist expertise' }) {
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
