import { useState } from 'react'
import { ArrowLeft, ArrowRight, Info } from 'lucide-react'
import { motion as Motion, useMotionValue, useTransform } from 'framer-motion'

function SwipeCard({ proposal, direction, onAnswer, onShowContext }) {
  const [isDragging, setIsDragging] = useState(false)
  const x = useMotionValue(0)
  const rotate = useTransform(x, [-200, 200], [-15, 15])
  const agreeOpacity = useTransform(x, [0, 140], [0, 1])
  const disagreeOpacity = useTransform(x, [-140, 0], [1, 0])

  return <div className="card-stage">
    <div className="card-shadow back-card" />
    <div className="card-shadow middle-card" />
    <Motion.div
      className="swipe-card-motion"
      style={{ x, rotate }}
      initial={{ opacity: 0, x: direction * 80, rotate: direction * 4 }}
      animate={{ opacity: 1, x: 0, rotate: 0 }}
      exit={{ opacity: 0, x: direction >= 0 ? 500 : -500, rotate: direction >= 0 ? 15 : -15 }}
      transition={{ type: 'spring', stiffness: 520, damping: 22, mass: 0.75 }}
      drag="x"
      dragConstraints={{ left: 0, right: 0 }}
      dragElastic={0.7}
      dragMomentum={false}
      onDragStart={() => setIsDragging(true)}
      onDragEnd={(_, info) => {
        setIsDragging(false)
        if (info.offset.x > 100) onAnswer(1)
        else if (info.offset.x < -100) onAnswer(0)
      }}
    >
      <article className="statement-card" onClick={() => !isDragging && onShowContext(proposal)}>
        <div className="card-topline"><span className="theme-tag">{proposal.theme}</span><span className="anonymous">Anonyme <span className="anon-symbol">◌</span></span></div>
        <Motion.div className="swipe-feedback agree-feedback" style={{ opacity: agreeOpacity }}>D'ACCORD</Motion.div>
        <Motion.div className="swipe-feedback disagree-feedback" style={{ opacity: disagreeOpacity }}>PAS D'ACCORD</Motion.div>
        <Motion.div className="statement-body"><span className="quote-mark">“</span><p>{proposal.statement}</p><span className="quote-mark quote-end">”</span></Motion.div>
        <div className="card-bottom"><button className="source-button" onClick={(event) => { event.stopPropagation(); onShowContext(proposal) }}><Info size={14} /> En savoir plus / Source</button><div className="swipe-hint"><ArrowLeft size={15} /> Glissez pour répondre <ArrowRight size={15} /></div></div>
      </article>
    </Motion.div>
  </div>
}

export default SwipeCard
