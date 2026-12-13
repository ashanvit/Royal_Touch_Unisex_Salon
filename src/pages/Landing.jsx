import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import Page, { item, lineV } from '../components/Page.jsx'
import { SOCIAL } from '../data.js'

const Insta = () => (
  <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.8">
    <rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4.2" /><circle cx="17.3" cy="6.7" r=".9" fill="currentColor" />
  </svg>
)
const Whats = () => (
  <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round">
    <path d="M3.5 20.5l1.3-4.3A8.6 8.6 0 1 1 8 19.3z" />
    <path d="M9 8.5c0 3.3 3.2 6.5 6.5 6.5l1-1.5-2-1-.9.8c-1-.4-2-1.4-2.4-2.4l.8-.9-1-2z" fill="currentColor" stroke="none" />
  </svg>
)

export default function Landing() {
  const nav = useNavigate()
  return (
    <Page className="landing">
      <motion.h1 variants={item} className="brand">
        <span className="gold">Royal Touch</span>
        <span>Unisex Salon</span>
      </motion.h1>
      <motion.i variants={lineV} className="rule short" />
      <motion.p variants={item} className="tagline">Experience the Extraordinary</motion.p>
      <motion.div variants={lineV} className="rule wide" />
      <motion.ul variants={item} className="cats">
        {['Hair', 'Skin', 'Nail', 'Makeup'].map((c) => <li key={c}>{c}</li>)}
      </motion.ul>
      <motion.button variants={item} className="btn-explore" onClick={() => nav('/select')}>
        Explore Our Services
      </motion.button>
      <motion.div variants={item} className="social">
        <a href={SOCIAL.instagram} target="_blank" rel="noreferrer" aria-label="Instagram"><Insta /></a>
        <a href={SOCIAL.whatsapp} target="_blank" rel="noreferrer" aria-label="WhatsApp"><Whats /></a>
      </motion.div>
    </Page>
  )
}
