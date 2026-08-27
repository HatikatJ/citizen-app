import { ArrowLeft, ArrowRight } from 'lucide-react'
import { motion as Motion, useMotionValue, useTransform } from 'framer-motion'

function SwipeCard({ proposal, direction, onAnswer }) {
  const x = useMotionValue(0)
  const agreeOpacity = useTransform(x, [0, 100], [0, 1])
  const disagreeOpacity = useTransform(x, [-100, 0], [1, 0])

  return <div className="card-stage">
    <div className="card-shadow back-card" />
    <div className="card-shadow middle-card" />
    <Motion.article
      className="statement-card"
      style={{ x }}
      initial={{ opacity: 0, x: direction * 80, rotate: direction * 4 }}
      animate={{ opacity: 1, x: 0, rotate: 0 }}
      exit={{ opacity: 0, x: direction * 520, rotate: direction * 20 }}
      transition={{ type: 'spring', stiffness: 520, damping: 22, mass: 0.75 }}
      drag="x"
      dragConstraints={{ left: -520, right: 520 }}
      dragElastic={0.04}
      dragMomentum={false}
      onDragEnd={(_, info) => {
        if (info.offset.x > 100 || info.velocity.x > 700) onAnswer(1)
        else if (info.offset.x < -100 || info.velocity.x < -700) onAnswer(0)
      }}
    >
      <div className="card-topline"><span className="theme-tag">{proposal.theme}</span><span className="anonymous">Anonyme <span className="anon-symbol">◌</span></span></div>
      <Motion.div className="swipe-feedback agree-feedback" style={{ opacity: agreeOpacity }}>D'ACCORD</Motion.div>
      <Motion.div className="swipe-feedback disagree-feedback" style={{ opacity: disagreeOpacity }}>PAS D'ACCORD</Motion.div>
      <Motion.div className="statement-body"><span className="quote-mark">“</span><p>{proposal.statement}</p><span className="quote-mark quote-end">”</span></Motion.div>
      <div className="swipe-hint"><ArrowLeft size={15} /> Glissez pour répondre <ArrowRight size={15} /></div>
    </Motion.article>
  </div>
}

export default SwipeCard