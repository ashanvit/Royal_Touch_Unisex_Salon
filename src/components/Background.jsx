import { motion } from 'framer-motion'

// Gold bevelled diamond frame. Replace <Logo/> with your own <img src="/logo.png" /> if you have one.
function Logo() {
  const wing = 'M4 -10 C -10 -90 -50 -170 -92 -205 C -105 -130 -80 -50 4 -10Z M-4 -30 C -20 -90 -45 -140 -70 -170 C -75 -120 -60 -70 -4 -30Z'
  return (
    <svg viewBox="-110 -220 220 380" className="logo-svg" aria-hidden="true">
      <g fill="#c9a227">
        <path d={wing} fillRule="evenodd" />
        <path d={wing} fillRule="evenodd" transform="scale(-1,1)" />
      </g>
      <g stroke="#c9a227" strokeWidth="7" strokeLinecap="round" fill="none">
        <path d="M-6 -10 L34 108" /><path d="M6 -10 L-34 108" />
        <circle cx="-42" cy="128" r="14" /><circle cx="42" cy="128" r="14" />
      </g>
    </svg>
  )
}

export default function Background() {
  return (
    <div className="bg" aria-hidden="true">
      <svg className="bg-frames" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id="gold" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#6b5518" /><stop offset=".5" stopColor="#d9b84a" /><stop offset="1" stopColor="#6b5518" />
          </linearGradient>
          <g id="dia">
            <rect x="-170" y="-170" width="340" height="340" fill="#0b0b0b" stroke="url(#gold)" strokeWidth="9" />
            <rect x="-140" y="-140" width="280" height="280" fill="none" stroke="url(#gold)" strokeWidth="3" opacity=".7" />
          </g>
        </defs>
        <g opacity=".6">
          <use href="#dia" transform="translate(40 40) rotate(45)" />
          <use href="#dia" transform="translate(330 -40) rotate(45) scale(.8)" />
          <use href="#dia" transform="translate(1570 30) rotate(45)" />
          <use href="#dia" transform="translate(1300 -30) rotate(45) scale(.7)" />
          <use href="#dia" transform="translate(1570 880) rotate(45)" />
          <use href="#dia" transform="translate(1250 960) rotate(45) scale(.8)" />
          <use href="#dia" transform="translate(30 900) rotate(45)" />
          <use href="#dia" transform="translate(360 980) rotate(45) scale(.7)" />
        </g>
      </svg>
      <div className="bg-vignette" />
      <motion.div className="logo" initial={{ opacity: 0 }} animate={{ opacity: 0.3 }} transition={{ delay: 0.9, duration: 1.6 }}>
        <Logo />
      </motion.div>
    </div>
  )
}
