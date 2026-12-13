import { useNavigate, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import Page, { item, lineV } from '../components/Page.jsx'

const Arrow = () => (
  <svg viewBox="0 0 120 80" className="arrow-svg" aria-hidden="true">
    <path d="M0 22h66V0l54 40-54 40V58H0z" fill="currentColor" />
  </svg>
)

const OPTIONS = [
  { key: 'male', title: 'Male', text: 'Discover distinguished grooming, tailored to your individual style.' },
  { key: 'female', title: 'Female', text: 'Discover exquisite beauty rituals, thoughtfully designed to make you shine.' }
]

export default function Gender() {
  const nav = useNavigate()
  return (
    <Page className="gender">
      <Link to="/" className="home-link" aria-label="Back to home">← Home</Link>
      <div className="split">
        {OPTIONS.map((o) => (
          <motion.section key={o.key} variants={item} className="choice">
            <h2 className="title">{o.title}</h2>
            <motion.i variants={lineV} className="rule" />
            <p>{o.text}</p>
            <button className="arrow-btn" onClick={() => nav(`/services/${o.key}/1`)} aria-label={`${o.title} services`}>
              <Arrow />
            </button>
          </motion.section>
        ))}
      </div>
    </Page>
  )
}
