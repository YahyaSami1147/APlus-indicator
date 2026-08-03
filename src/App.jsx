import { useEffect, useRef, useState } from 'react'
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  useInView,
  AnimatePresence,
} from 'framer-motion'

const setups = [
  {
    num: '01',
    title: 'Fair Value Gaps',
    description:
      'Detect imbalance zones and wait for refined 1-minute confirmation before committing capital.',
  },
  {
    num: '02',
    title: 'Order Blocks',
    description:
      'Map institutional footprints and filter noise so only high-probability reaction zones survive.',
  },
  {
    num: '03',
    title: 'Breakout Retests',
    description:
      'Catch continuation after structure breaks — with session alignment and ATR health checks.',
  },
  {
    num: '04',
    title: 'Trend Continuation',
    description:
      'Stay with momentum when volatility, volume, and multi-timeframe structure agree.',
  },
]

const pillars = [
  {
    label: '15M Structure',
    title: 'Read the market on the timeframe that matters.',
    copy: 'Core bias and setup logic live on the 15-minute chart — clean structure without scalping chaos.',
  },
  {
    label: '1M Confirmation',
    title: 'Enter with surgical timing.',
    copy: 'Every signal waits for 1-minute validation so entries feel intentional, not impulsive.',
  },
  {
    label: 'Session Filters',
    title: 'Trade when liquidity is real.',
    copy: 'London, New York, and Asia windows keep you inside the hours where FX actually moves.',
  },
]

const flowSteps = [
  {
    title: 'Scan',
    text: 'Four engines watch FVG, order blocks, breakout retests, and trend continuation on the 15-minute chart.',
    points: ['FVG zones', 'Order blocks', 'Breakout + trend'],
    metric: '4 engines live',
  },
  {
    title: 'Filter',
    text: 'ATR, volume, and session windows cut weak setups before they hit your chart as noise.',
    points: ['ATR health', 'Volume check', 'London · NY · Asia'],
    metric: 'Noise cut early',
  },
  {
    title: 'Confirm',
    text: '1-minute validation locks the trigger only when multi-timeframe structure agrees.',
    points: ['15M bias', '1M trigger', 'MTF lock'],
    metric: '1M precision',
  },
  {
    title: 'Manage',
    text: 'ATR stops and flexible targets keep risk visible from entry to exit.',
    points: ['ATR stops', 'Flexible TPs', 'Risk overlay'],
    metric: 'Risk on chart',
  },
]

const CONTACT = {
  // Paste your Discord invite URL here when ready, e.g. 'https://discord.gg/xxxxx'
  discordInvite: '',
}

const plans = [
  {
    id: 'monthly',
    name: 'Monthly',
    price: '29.99',
    period: 'per month',
    detail: 'Flexible access. Cancel anytime.',
    perMonth: null,
  },
  {
    id: 'six',
    name: '6 Months',
    price: '69.99',
    period: 'every 6 months',
    detail: 'Save versus month-to-month billing.',
    perMonth: '11.67',
  },
  {
    id: 'year',
    name: '1 Year',
    price: '129.99',
    period: 'per year',
    detail: 'Full-year access at a sharper rate.',
    perMonth: '10.83',
  },
  {
    id: 'lifetime',
    name: 'Lifetime',
    price: '159.99',
    period: 'one-time',
    detail: 'Pay once. Own A+ PRO forever.',
    perMonth: null,
    featured: true,
  },
]

const faqs = [
  {
    q: 'What is the best pair for A+ PRO?',
    a: 'XAUUSD is the best pair. The indicator is tuned hardest around gold structure and liquidity.',
  },
  {
    q: 'Which markets does it work on?',
    a: 'XAUUSD plus mostly all forex pairs on the FXCM feed — and more symbols available through that same feed.',
  },
  {
    q: 'Does it work on crypto coins?',
    a: 'No. A+ PRO is built for XAUUSD and forex pairs on the FXCM feed, not crypto charts.',
  },
  {
    q: 'Which data feed do I need?',
    a: 'FXCM feed only. Other TradingView feeds are not supported for correct signal behavior.',
  },
  {
    q: 'Where can I use the indicator?',
    a: 'TradingView only. A+ PRO is a TradingView indicator and is not available on other platforms.',
  },
  {
    q: 'How do I buy and pay?',
    a: 'Crypto payments are accepted. Join the Discord community, open a buy ticket, complete payment through the ticket flow, and include your TradingView email and username for access.',
  },
  {
    q: 'How fast do I get access after paying?',
    a: 'Access is typically delivered within 1 hour after payment confirmation in your Discord ticket.',
  },
  {
    q: 'Do you offer refunds?',
    a: 'Yes. Refunds are available within 3 days of purchase if you are not satisfied.',
  },
  {
    q: 'Where can I see proofs and reviews?',
    a: 'Join the Discord community. That is where indicator snapshots, live proofs, setup examples, and real trader reviews are shared so you can verify A+ PRO before buying.',
  },
  {
    q: 'What is in the Discord community?',
    a: 'Proofs and chart snapshots, trader reviews and feedback, setup discussion, updates on A+ PRO, and a ticket system to purchase access. The invite link will be posted on this site once the server is live.',
  },
]

function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 28, mass: 0.2 })

  return <motion.div className="scroll-progress" style={{ scaleX }} />
}

const NAV_LINKS = [
  { href: '#system', label: 'System' },
  { href: '#setups', label: 'Setups' },
  { href: '#community', label: 'Discord' },
  { href: '#pricing', label: 'Pricing' },
  { href: '#faq', label: 'FAQ' },
]

function ThemeToggle({ theme, onToggle }) {
  const next = theme === 'dark' ? 'light' : 'dark'

  return (
    <button
      type="button"
      className="theme-toggle"
      aria-label={`Switch to ${next} mode`}
      title={`Switch to ${next} mode`}
      onClick={onToggle}
    >
      <span className="theme-toggle-stars" aria-hidden="true">
        <i />
        <i />
        <i />
        <i />
      </span>
      <span className="theme-toggle-orb" aria-hidden="true">
        <span className="theme-orb theme-orb--moon" />
        <span className="theme-orb theme-orb--sun" />
      </span>
    </button>
  )
}

function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [theme, setTheme] = useState(() => {
    if (typeof document === 'undefined') return 'dark'
    return document.documentElement.getAttribute('data-theme') || 'dark'
  })

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    try {
      localStorage.setItem('a-plus-theme', theme)
    } catch {
      /* ignore */
    }
  }, [theme])

  const closeMenu = () => setMenuOpen(false)
  const toggleTheme = () => setTheme((current) => (current === 'dark' ? 'light' : 'dark'))

  return (
    <header className={`nav ${scrolled || menuOpen ? 'nav--solid' : ''}`}>
      <a className="nav-brand" href="#top" onClick={closeMenu}>
        <span className="nav-brand-mark">A+ PRO</span>
        <span className="nav-brand-sub">by 4TseVen</span>
      </a>

      <nav className="nav-links" aria-label="Primary">
        {NAV_LINKS.map((link) => (
          <a key={link.href} href={link.href}>
            {link.label}
          </a>
        ))}
      </nav>

      <div className="nav-end">
        <ThemeToggle theme={theme} onToggle={toggleTheme} />
        <a className="nav-cta" href="#community">
          Join community
        </a>
        <button
          type="button"
          className={`nav-toggle ${menuOpen ? 'is-open' : ''}`}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      <AnimatePresence>
        {menuOpen ? (
          <>
            <motion.button
              key="nav-backdrop"
              type="button"
              className="nav-backdrop"
              aria-label="Close menu"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={closeMenu}
            />
            <motion.aside
              key="nav-drawer"
              className="nav-drawer"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 320, damping: 32 }}
            >
              <div className="nav-drawer-top">
                <p className="nav-drawer-label">Navigate</p>
                <ThemeToggle theme={theme} onToggle={toggleTheme} />
              </div>

              <nav className="nav-drawer-links" aria-label="Mobile">
                {NAV_LINKS.map((link, i) => (
                  <motion.a
                    key={link.href}
                    href={link.href}
                    onClick={closeMenu}
                    initial={{ opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 + i * 0.05, duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <span>0{i + 1}</span>
                    {link.label}
                  </motion.a>
                ))}
              </nav>

              <motion.a
                className="btn btn-primary nav-drawer-cta"
                href="#community"
                onClick={closeMenu}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.32, duration: 0.35 }}
              >
                Join community
              </motion.a>

              <p className="nav-drawer-foot">A+ PRO · 4TseVen</p>
            </motion.aside>
          </>
        ) : null}
      </AnimatePresence>
    </header>
  )
}

function ChartBackdrop({ scrollYProgress }) {
  const y = useTransform(scrollYProgress, [0, 1], [0, 120])
  const opacity = useTransform(scrollYProgress, [0, 0.55], [1, 0.15])

  const candles = [
    { x: 40, h: 90, up: false },
    { x: 78, h: 130, up: true },
    { x: 116, h: 70, up: false },
    { x: 154, h: 160, up: true },
    { x: 192, h: 110, up: true },
    { x: 230, h: 55, up: false },
    { x: 268, h: 145, up: true },
    { x: 306, h: 95, up: false },
    { x: 344, h: 175, up: true },
    { x: 382, h: 120, up: true },
    { x: 420, h: 80, up: false },
    { x: 458, h: 150, up: true },
    { x: 496, h: 100, up: false },
    { x: 534, h: 185, up: true },
    { x: 572, h: 125, up: true },
    { x: 610, h: 70, up: false },
    { x: 648, h: 160, up: true },
    { x: 686, h: 105, up: true },
  ]

  return (
    <motion.div className="hero-visual" style={{ y, opacity }} aria-hidden="true">
      <div className="hero-grid" />
      <svg className="hero-chart" viewBox="0 0 760 320" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id="wickGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#2ef2a0" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#2ef2a0" stopOpacity="0.2" />
          </linearGradient>
          <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#2ef2a0" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#2ef2a0" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          className="hero-area"
          d="M40 240 C120 210, 180 120, 260 150 S400 80, 480 110 S620 40, 720 70 L720 320 L40 320 Z"
          fill="url(#areaGrad)"
        />
        <path
          className="hero-line"
          d="M40 240 C120 210, 180 120, 260 150 S400 80, 480 110 S620 40, 720 70"
          fill="none"
          stroke="url(#wickGrad)"
          strokeWidth="2.5"
        />
        {candles.map((c, i) => {
          const base = 260 - (i % 5) * 8
          const bodyTop = base - c.h * 0.45
          return (
            <g key={c.x} className="candle" style={{ animationDelay: `${i * 0.08}s` }}>
              <line
                x1={c.x + 8}
                y1={bodyTop - 18}
                x2={c.x + 8}
                y2={bodyTop + c.h * 0.45 + 18}
                stroke={c.up ? '#2ef2a0' : '#6b7380'}
                strokeWidth="1.5"
                opacity="0.55"
              />
              <rect
                x={c.x}
                y={bodyTop}
                width="16"
                height={c.h * 0.45}
                rx="2"
                fill={c.up ? '#2ef2a0' : '#3a404c'}
                opacity={c.up ? 0.85 : 0.7}
              />
            </g>
          )
        })}
        <circle className="pulse-dot" cx="720" cy="70" r="5" fill="#2ef2a0" />
      </svg>
      <div className="hero-glow" />
    </motion.div>
  )
}

function Hero() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  })
  const titleY = useTransform(scrollYProgress, [0, 1], [0, 80])
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0])

  return (
    <section id="top" className="hero" ref={ref}>
      <ChartBackdrop scrollYProgress={scrollYProgress} />
      <motion.div className="hero-content" style={{ y: titleY, opacity: fade }}>
        <motion.p
          className="brand-mark"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          A+ PRO
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
        >
          Multi-setup precision
          <span> for serious FX traders.</span>
        </motion.h1>
        <motion.p
          className="hero-lead"
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
        >
          Fifteen-minute structure. One-minute confirmation. Session-aware signals with
          risk overlays that keep every trade disciplined.
        </motion.p>
        <motion.div
          className="hero-actions"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.42, ease: [0.22, 1, 0.36, 1] }}
        >
          <a className="btn btn-primary" href="#community">
            Get A+ PRO v2
          </a>
          <a className="btn btn-ghost" href="#system">
            See how it works
          </a>
        </motion.div>
      </motion.div>
      <motion.div
        className="hero-scroll-hint"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.1, duration: 0.8 }}
      >
        <span>Scroll</span>
        <motion.span
          className="scroll-line"
          animate={{ scaleY: [0.4, 1, 0.4], opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        />
      </motion.div>
    </section>
  )
}

function Reveal({ children, className = '', delay = 0 }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.28 })
  const reduceMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={
        reduceMotion
          ? { opacity: 0 }
          : { opacity: 0, y: 36 }
      }
      animate={inView ? { opacity: 1, y: 0 } : undefined}
      transition={{ duration: reduceMotion ? 0.2 : 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

function StickySystem() {
  const containerRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  })
  const active = useTransform(scrollYProgress, [0, 0.22, 0.48, 0.74, 1], [0, 1, 2, 3, 3])
  const [index, setIndex] = useState(0)
  const [compact, setCompact] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 960px)')
    const sync = () => setCompact(mq.matches)
    sync()
    mq.addEventListener('change', sync)
    return () => mq.removeEventListener('change', sync)
  }, [])

  useEffect(() => {
    if (compact) return undefined
    const unsub = active.on('change', (v) => setIndex(Math.round(v)))
    return () => unsub()
  }, [active, compact])

  const goToStep = (i) => {
    if (compact) {
      setIndex(i)
      return
    }
    const el = containerRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const top = window.scrollY + rect.top
    const travel = Math.max(el.offsetHeight - window.innerHeight, 1)
    window.scrollTo({ top: top + (travel * i) / 3, behavior: 'smooth' })
  }

  const step = flowSteps[index]

  return (
    <section id="system" className="system" ref={containerRef}>
      <div className="system-sticky">
        <header className="system-top">
          <div>
            <p className="eyebrow">The system</p>
            <h2>From scan to managed entry.</h2>
          </div>
          <p className="system-count">
            <span>0{index + 1}</span>
            <em>/ 04</em>
          </p>
        </header>

        <div className="system-body">
          <ol className="system-rail" aria-label="Workflow steps">
            {flowSteps.map((item, i) => (
              <li
                key={item.title}
                className={i === index ? 'is-active' : i < index ? 'is-done' : ''}
              >
                <button type="button" onClick={() => goToStep(i)}>
                  <span className="rail-num">0{i + 1}</span>
                  <span className="rail-meta">
                    <span className="rail-title">{item.title}</span>
                    <span className="rail-metric">{item.metric}</span>
                  </span>
                </button>
              </li>
            ))}
          </ol>

          <article className="system-panel">
            <div className="system-panel-content">
              <p className="system-step-label">
                Step 0{index + 1} · {step.metric}
              </p>
              <h3 className="system-title">{step.title}</h3>
              <p className="system-copy-text">{step.text}</p>
            </div>

            <ul className="system-points">
              {step.points.map((point, i) => (
                <li key={point}>
                  <span className="system-point-num">0{i + 1}</span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <footer className="system-panel-foot">
              <div className="system-meter" aria-hidden="true">
                <motion.div
                  className="system-meter-fill"
                  style={compact ? undefined : { scaleX: scrollYProgress }}
                  animate={compact ? { scaleX: (index + 1) / flowSteps.length } : undefined}
                />
              </div>
              <p className="system-hint">Scroll to advance · or click a step</p>
            </footer>
          </article>
        </div>
      </div>
    </section>
  )
}

function Setups() {
  return (
    <section id="setups" className="setups">
      <Reveal className="section-intro section-intro--wide">
        <p className="eyebrow">Setup suite</p>
        <h2>Four engines. One premium chart language.</h2>
      </Reveal>

      <ul className="setup-list">
        {setups.map((item, i) => (
          <SetupRow key={item.num} item={item} index={i} />
        ))}
      </ul>
    </section>
  )
}

function SetupRow({ item, index }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.4 })

  return (
    <motion.li
      ref={ref}
      className="setup-row"
      initial={{ opacity: 0, x: -40 }}
      animate={inView ? { opacity: 1, x: 0 } : undefined}
      transition={{ duration: 0.75, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
    >
      <span className="setup-num">{item.num}</span>
      <div className="setup-body">
        <h3>{item.title}</h3>
        <p>{item.description}</p>
      </div>
      <span className="setup-rule" aria-hidden="true" />
    </motion.li>
  )
}

function Edge() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })
  const x = useTransform(scrollYProgress, [0, 1], ['8%', '-8%'])

  return (
    <section id="edge" className="edge" ref={ref}>
      <Reveal className="section-intro">
        <p className="eyebrow">Built-in edge</p>
        <h2>Architecture that respects how FX actually trades.</h2>
      </Reveal>

      <motion.div className="edge-marquee" style={{ x }} aria-hidden="true">
        <span>FVG</span>
        <span>Order Blocks</span>
        <span>Breakout Retest</span>
        <span>ATR Stops</span>
        <span>Session Filters</span>
        <span>MTF Confirm</span>
        <span>Volume Health</span>
      </motion.div>

      <div className="pillar-stack">
        {pillars.map((pillar, i) => (
          <Reveal key={pillar.label} className="pillar" delay={i * 0.1}>
            <p className="pillar-label">{pillar.label}</p>
            <h3>{pillar.title}</h3>
            <p>{pillar.copy}</p>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

function ProofStrip() {
  const items = [
    { value: '4', label: 'Setup modes' },
    { value: '15M', label: 'Structure frame' },
    { value: '1M', label: 'Entry confirm' },
    { value: '3', label: 'FX sessions' },
  ]

  return (
    <section className="proof">
      <div className="proof-inner">
        {items.map((item, i) => (
          <Reveal key={item.label} delay={i * 0.06} className="proof-item">
            <strong>{item.value}</strong>
            <span>{item.label}</span>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

function Pricing() {
  return (
    <section id="pricing" className="pricing">
      <Reveal className="section-intro section-intro--wide">
        <p className="eyebrow">Pricing</p>
        <h2>Choose the access that matches your trading pace.</h2>
      </Reveal>

      <Reveal className="pay-note" delay={0.05}>
        <span className="pay-pill">Crypto accepted</span>
        <p>
          Payments are handled in Discord through the buy-ticket system. Join the community for
          proofs and reviews first, then open a ticket when you are ready to purchase.
        </p>
      </Reveal>

      <div className="pricing-grid">
        {plans.map((plan, i) => (
          <Reveal
            key={plan.id}
            delay={i * 0.07}
            className={`plan ${plan.featured ? 'plan--featured' : ''}`}
          >
            {plan.featured ? <span className="plan-badge">Best value</span> : null}
            <p className="plan-name">{plan.name}</p>
            <div className="plan-price">
              <span className="plan-currency">$</span>
              <strong>{plan.price}</strong>
            </div>
            <p className="plan-period">{plan.period}</p>
            {plan.perMonth ? (
              <p className="plan-equiv">${plan.perMonth}/mo equivalent</p>
            ) : (
              <p className="plan-equiv plan-equiv--spacer">&nbsp;</p>
            )}
            <p className="plan-detail">{plan.detail}</p>
            <a
              className={`btn ${plan.featured ? 'btn-primary' : 'btn-ghost'} plan-cta`}
              href="#community"
            >
              Join community to buy
            </a>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

function Faq() {
  const [open, setOpen] = useState(0)

  return (
    <section id="faq" className="faq">
      <Reveal className="section-intro">
        <p className="eyebrow">FAQ</p>
        <h2>Straight answers before you buy.</h2>
      </Reveal>

      <div className="faq-list">
        {faqs.map((item, i) => {
          const isOpen = open === i
          return (
            <Reveal key={item.q} delay={i * 0.04} className={`faq-item ${isOpen ? 'is-open' : ''}`}>
              <button
                type="button"
                className="faq-trigger"
                aria-expanded={isOpen}
                onClick={() => setOpen(isOpen ? -1 : i)}
              >
                <span>{item.q}</span>
                <span className="faq-icon" aria-hidden="true">
                  {isOpen ? '−' : '+'}
                </span>
              </button>
              <AnimatePresence initial={false}>
                {isOpen ? (
                  <motion.div
                    className="faq-answer"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <p>{item.a}</p>
                  </motion.div>
                ) : null}
              </AnimatePresence>
            </Reveal>
          )
        })}
      </div>
    </section>
  )
}

function Community() {
  const inviteReady = Boolean(CONTACT.discordInvite)

  return (
    <section id="community" className="community">
      <div className="community-shell">
        <Reveal className="community-hero">
          <p className="eyebrow">Discord community</p>
          <h2>Join for proofs, reviews, and the real A+ PRO floor.</h2>
          <p className="hero-lead community-lead">
            This is where traders verify the indicator before buying — live snapshots, honest
            reviews, setup talk, and a ticket desk for crypto checkout.
          </p>
          {inviteReady ? (
            <a
              className="btn btn-primary community-join"
              href={CONTACT.discordInvite}
              target="_blank"
              rel="noreferrer"
            >
              Join Discord
            </a>
          ) : null}
        </Reveal>

        <Reveal className="community-spotlight" delay={0.08}>
          <div className="community-spotlight-copy">
            <p className="community-label">Why join first</p>
            <h3>See proofs & reviews before you spend.</h3>
            <p>
              Browse chart snapshots of A+ PRO on XAUUSD and FX pairs, read what real users say, and
              only then open a buy ticket when you are confident.
            </p>
          </div>
          <ul className="community-spotlight-list">
            <li>
              <strong>Proofs</strong>
              <span>Annotated snaps and setup examples from live charts</span>
            </li>
            <li>
              <strong>Reviews</strong>
              <span>Feedback from traders already running the indicator</span>
            </li>
            <li>
              <strong>Tickets</strong>
              <span>Private buy flow with crypto payment confirmation</span>
            </li>
          </ul>
        </Reveal>

        <div className="community-grid">
          <Reveal className="community-card" delay={0.04}>
            <span className="community-card-num">01</span>
            <p className="community-label">Proofs & snapshots</p>
            <h3>Watch it fire on chart</h3>
            <p>
              Setup posts and result snaps so you can judge signal clarity on gold and FXCM forex
              pairs yourself.
            </p>
          </Reveal>
          <Reveal className="community-card" delay={0.08}>
            <span className="community-card-num">02</span>
            <p className="community-label">Trader reviews</p>
            <h3>Real user feedback</h3>
            <p>
              Hear how traders use 15M structure, 1M confirms, and session filters in day-to-day
              trading.
            </p>
          </Reveal>
          <Reveal className="community-card" delay={0.12}>
            <span className="community-card-num">03</span>
            <p className="community-label">Buy tickets</p>
            <h3>Purchase in Discord</h3>
            <p>
              Open a ticket, pick a plan, pay with crypto, and unlock access after confirmation with
              your TradingView details.
            </p>
          </Reveal>
          <Reveal className="community-card" delay={0.16}>
            <span className="community-card-num">04</span>
            <p className="community-label">Floor talk</p>
            <h3>Setups & sessions</h3>
            <p>
              Discuss London/NY windows, FVG and order-block reads, and how members filter noise
              before entry.
            </p>
          </Reveal>
          <Reveal className="community-card" delay={0.2}>
            <span className="community-card-num">05</span>
            <p className="community-label">Updates</p>
            <h3>News & tips</h3>
            <p>
              Product notes, usage tips, and workflow reminders so you stay aligned with how A+ PRO
              is meant to be traded.
            </p>
          </Reveal>
          <Reveal className="community-card" delay={0.24}>
            <span className="community-card-num">06</span>
            <p className="community-label">Support</p>
            <h3>Setup help</h3>
            <p>
              FXCM feed checks, TradingView install help, and access support — all in the same place
              as proofs and reviews.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

function Contact() {
  const inviteReady = Boolean(CONTACT.discordInvite)

  return (
    <section id="contact" className="contact">
      <Reveal>
        <p className="eyebrow">How to get access</p>
        <h2>Crypto accepted. Buy through Discord.</h2>
        <p className="hero-lead">
          Join the community to review proofs and trader feedback, then open a buy ticket when you
          are ready. Crypto payments are accepted — details are shared inside your ticket.
        </p>

        <ol className="checkout-steps">
          <li>Join the Discord community.</li>
          <li>Check proofs, snapshots, and reviews from real traders.</li>
          <li>Open a buy ticket, pay with crypto, and send your TradingView email + username.</li>
        </ol>

        <div className="contact-methods">
          {inviteReady ? (
            <a
              className="contact-card"
              href={CONTACT.discordInvite}
              target="_blank"
              rel="noreferrer"
            >
              <span className="contact-label">Discord server</span>
              <strong>Join & open a ticket</strong>
              <span className="contact-action">Proofs · reviews · buy →</span>
            </a>
          ) : (
            <div className="contact-card">
              <span className="contact-label">Discord server</span>
              <strong>Community hub</strong>
              <span className="contact-action">Proofs · reviews · buy tickets</span>
            </div>
          )}

          <a className="contact-card" href="#community">
            <span className="contact-label">Community</span>
            <strong>See what is inside</strong>
            <span className="contact-action">Proofs & reviews →</span>
          </a>

          <a className="contact-card" href="#pricing">
            <span className="contact-label">Plans</span>
            <strong>Choose your access</strong>
            <span className="contact-action">View pricing →</span>
          </a>
        </div>
      </Reveal>
    </section>
  )
}

function FinalCta() {
  const inviteReady = Boolean(CONTACT.discordInvite)

  return (
    <section id="get" className="final-cta">
      <Reveal>
        <p className="brand-mark brand-mark--cta">A+ PRO</p>
        <h2>Trade with structure. Enter with conviction.</h2>
        <p className="hero-lead">
          Join the community for proofs and reviews, then buy with crypto through a Discord ticket.
        </p>
        <div className="hero-actions">
          <a className="btn btn-primary" href={inviteReady ? CONTACT.discordInvite : '#community'}>
            {inviteReady ? 'Join Discord' : 'Join community'}
          </a>
          <a className="btn btn-ghost" href="#pricing">
            View pricing
          </a>
        </div>
      </Reveal>
    </section>
  )
}

function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="footer-brand">
          <p className="footer-logo">4TseVen</p>
          <p className="footer-product">A+ PRO v2</p>
          <p className="footer-tag">Premium FX multi-setup indicator for TradingView.</p>
        </div>

        <div className="footer-cols">
          <div className="footer-col">
            <p className="footer-heading">Product</p>
            <a href="#system">System</a>
            <a href="#setups">Setups</a>
            <a href="#pricing">Pricing</a>
            <a href="#faq">FAQ</a>
          </div>
          <div className="footer-col">
            <p className="footer-heading">Community</p>
            <a href="#community">Discord</a>
            <a href="#contact">Get access</a>
            <a href="#pricing">Plans</a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p className="footer-made">
          Made by Trader for Traders <span aria-hidden="true">❤️</span>
        </p>
        <p className="footer-copy">© {year} 4TseVen. All rights reserved.</p>
      </div>
    </footer>
  )
}

function App() {
  return (
    <div className="page">
      <ScrollProgress />
      <Nav />
      <main>
        <Hero />
        <ProofStrip />
        <StickySystem />
        <Setups />
        <Edge />
        <Pricing />
        <Community />
        <Faq />
        <Contact />
        <FinalCta />
      </main>
      <Footer />
    </div>
  )
}

export default App
