import { useEffect } from 'react'
import { useParams, useNavigate, Navigate, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import Page, { item, panelV, rowV, lineV } from '../components/Page.jsx'
import { sequence } from '../data.js'

const Rows = ({ rows }) => (
  <ul className="rows">
    {rows.map((r, n) => (
      <motion.li key={n} variants={rowV} className={r.length === 3 ? 'c3' : ''}>
        {r.map((c, k) => (k === 0 ? <span key={k}>{c}</span> : <b key={k}>{c}</b>))}
      </motion.li>
    ))}
  </ul>
)

function Section({ s }) {
  if (s.callout) return <motion.p variants={item} className="callout">{s.callout}</motion.p>
  return (
    <motion.div variants={item} className="sec">
      {s.title && <h2 className="title">{s.title}</h2>}
      <motion.i variants={lineV} className="rule" />
      {s.head && <div className="colhead">{s.head}</div>}
      {s.heads && <div className="rows heads"><span />{s.heads.slice(1).map((h) => <b key={h}>{h}</b>)}</div>}
      {s.rows && <Rows rows={s.rows} />}
      {s.halves && (
        <div className="split halves">
          <Rows rows={s.halves[0]} /><Rows rows={s.halves[1]} />
        </div>
      )}
      {s.items && (
        <ul className={`items${s.cols2 ? ' two' : ''}`}>
          {s.items.map((t) => <motion.li key={t} variants={rowV}>{t}</motion.li>)}
        </ul>
      )}
      {s.price && (
        <motion.div variants={rowV} className="pricebox">
          {s.was && <s>{s.was}</s>}<strong>{s.price}</strong>
        </motion.div>
      )}
      {s.note && <p className="note">{s.note}</p>}
    </motion.div>
  )
}

const Panel = ({ data }) => (
  <motion.section className="panel" variants={panelV}>
    {data.sections.map((s, n) => <Section key={n} s={s} />)}
  </motion.section>
)

export default function Services() {
  const { gender, step } = useParams()
  const nav = useNavigate()
  const valid = gender === 'male' || gender === 'female'
  const pages = valid ? sequence(gender) : []
  const i = Number(step) - 1
  const page = pages[i]
  const go = (n) => nav(n < 0 ? '/select' : `/services/${gender}/${n + 1}`)
  const other = gender === 'male' ? 'female' : 'male'

  useEffect(() => {
    if (!page) return
    const onKey = (e) => {
      if (e.key === 'ArrowRight' && i < pages.length - 1) go(i + 1)
      if (e.key === 'ArrowLeft') go(i - 1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }) // eslint-disable-line

  if (!page) return <Navigate to="/select" replace />

  return (
    <Page
      className="services"
      onPanEnd={(_, info) => {
        if (Math.abs(info.offset.x) < 90 || Math.abs(info.offset.y) > 60) return
        if (info.offset.x < 0 && i < pages.length - 1) go(i + 1)
        if (info.offset.x > 0) go(i - 1)
      }}
    >
      <div className="topbar">
        <Link to="/" className="home-link">← Home</Link>
        <Link to={`/services/${other}/1`} className="home-link cap">{other} Services</Link>
      </div>
      {page.full ? (
        <div className="full"><Panel data={{ sections: [page.full] }} /></div>
      ) : (
        <div className="split">
          <Panel data={page.left} />
          <Panel data={page.right} />
        </div>
      )}
      <nav className="pager">
        <button onClick={() => go(i - 1)} aria-label="Previous">‹</button>
        <div className="dots">{pages.map((_, d) => <span key={d} className={d === i ? 'on' : ''} />)}</div>
        <button onClick={() => go(i + 1)} disabled={i >= pages.length - 1} aria-label="Next">›</button>
      </nav>
    </Page>
  )
}
