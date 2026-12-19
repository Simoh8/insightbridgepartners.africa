import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import OptimizedImage from './OptimizedImage'

/**
 * Scroll-reveal wrapper. Renders a div (or custom tag) that fades/slides
 * into view the first time it intersects the viewport.
 * variant: 'left' | 'right' | 'scale' | undefined (up)
 */
export default function Reveal({
  variant,
  stagger = false,
  className = '',
  children,
  as: Tag = 'div',
  ...rest
}) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    // Include nested reveal/stagger targets so parents reveal their children too
    const targets = [
      el,
      ...el.querySelectorAll('[data-reveal], [data-stagger]'),
    ]
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            targets.forEach((t) => t.classList.add('in'))
            io.disconnect()
          }
        })
      },
      { threshold: 0.14, rootMargin: '0px 0px -8% 0px' }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  const attrs = stagger ? { 'data-stagger': '' } : { 'data-reveal': variant || '' }

  return (
    <Tag ref={ref} className={className} {...attrs} {...rest}>
      {children}
    </Tag>
  )
}

/** Small gold eyebrow label used above section headings. */
export function Eyebrow({ children, dark = false, style }) {
  return (
    <span className={`eyebrow${dark ? ' on-dark' : ''}`} style={style}>
      <span className="line" />
      {children}
    </span>
  )
}

/** Reusable CTA button - `to` renders a router Link, `href` a plain anchor. */
export function Button({ children, to, href, variant = 'gold', arrow = true, ...rest }) {
  const cls = `btn btn-${variant}`
  const inner = (
    <>
      <span>{children}</span>
      {arrow && <span className="arr">→</span>}
    </>
  )
  if (to) {
    return (
      <Link to={to} className={cls} {...rest}>
        {inner}
      </Link>
    )
  }
  if (href) {
    return (
      <a href={href} className={cls} {...rest}>
        {inner}
      </a>
    )
  }
  return (
    <button type="button" className={cls} {...rest}>
      {inner}
    </button>
  )
}

/** Inner-page hero banner with background image. */
export function PageHero({ eyebrow, title, subtitle, image, imageSrcset, children }) {
  return (
    <div className="page-hero">
      {image && <div className="bg" style={{ backgroundImage: `url(${image})` }} />}
      <div className="wrap page-hero-inner">
        <Reveal>
          <Eyebrow dark>{eyebrow}</Eyebrow>
          <h1 dangerouslySetInnerHTML={{ __html: title }} />
          {subtitle && <p>{subtitle}</p>}
          {children}
        </Reveal>
      </div>
    </div>
  )
}
