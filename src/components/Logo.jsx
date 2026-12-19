/** IBP brand mark - uses the official logo image. */
export function LogoMark({ size = 36 }) {
  return (
    <img
      src="/logo.png"
      alt="Insight Bridge Partners"
      width={size}
      height={size}
      loading="eager"
      fetchPriority="high"
      style={{ display: 'block', flexShrink: 0, borderRadius: '6px' }}
    />
  )
}

/** Full brand lockup: mark + name + descriptor. */
export function Brand({ small = 'Turning Evidence into Strategy' }) {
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
