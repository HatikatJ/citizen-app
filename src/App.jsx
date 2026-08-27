import { useMemo, useState } from 'react'
import { AnimatePresence, motion as Motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, BarChart3, Check, ChevronRight, CircleHelp, RotateCcw, Shield, SlidersHorizontal, Sparkles, ThumbsDown, ThumbsUp, Users } from 'lucide-react'
import election from './data/france-2027.json'
import './App.css'

function App() {
  const [screen, setScreen] = useState('home')
  const [questionIndex, setQuestionIndex] = useState(0)
  const [answers, setAnswers] = useState([])
  const [direction, setDirection] = useState(0)
  const proposals = election.proposals.slice(0, 5)
  const currentProposal = proposals[questionIndex]

  const results = useMemo(() => election.candidates.map((candidate) => {
    const score = answers.reduce((total, answer, index) => {
      if (answer === null) return total
      const positions = candidate.positions[proposals[index].themeId]
      return total + (answer === positions[index % positions.length] ? 1 : 0)
    }, 0)
    return { ...candidate, score: Math.round((score / Math.max(answers.filter(Boolean).length, 1)) * 100) }
  }).sort((a, b) => b.score - a.score), [answers, proposals])

  const answerQuestion = (answer) => {
    setDirection(answer === 1 ? 1 : -1)
    const nextAnswers = [...answers, answer]
    setAnswers(nextAnswers)
    if (questionIndex === proposals.length - 1) setScreen('results')
    else setQuestionIndex((index) => index + 1)
  }
  const startSwipe = () => { setAnswers([]); setQuestionIndex(0); setScreen('swipe') }

  return <main className="app-shell">
    <header className="topbar"><button className="brand" onClick={() => setScreen('home')} aria-label="Retour à l'accueil"><span className="brand-mark">c</span><span>citizen</span></button><div className="header-actions"><button className="icon-button" aria-label="Aide"><CircleHelp size={19} /></button><span className="country-pill">FR <span className="flag-dot" /></span></div></header>
    {screen === 'home' && <section className="home-view page-enter"><div className="hero-copy"><p className="eyebrow"><span className="pulse-dot" /> Élection présidentielle 2027</p><h1>Votre voix,<br /><em>votre choix.</em></h1><p className="hero-subtitle">Comparez les programmes en toute neutralité.</p></div><div className="home-actions"><button className="action-card action-card-primary" onClick={startSwipe}><span className="action-icon"><Sparkles size={21} /></span><span><strong>Lancer le Swipe</strong><small>5 questions, 1 résultat clair</small></span><ChevronRight size={19} /></button><button className="action-card" onClick={() => setScreen('themes')}><span className="action-icon pale"><SlidersHorizontal size={20} /></span><span><strong>Comparateur par thème</strong><small>Économie, écologie, sécurité...</small></span><ChevronRight size={19} /></button><button className="action-card" onClick={() => setScreen('candidates')}><span className="action-icon pale"><Users size={20} /></span><span><strong>Fiches candidats</strong><small>Comprendre leurs propositions</small></span><ChevronRight size={19} /></button></div><div className="home-note"><Shield size={16} /><span>Indépendant · Sans opinion politique enregistrée</span></div></section>}
    {screen === 'swipe' && <section className="swipe-view page-enter"><div className="section-heading"><div><p className="eyebrow">Question {questionIndex + 1} <span>/ {proposals.length}</span></p><h2>Que pensez-vous de cette proposition ?</h2></div><button className="icon-button" onClick={() => setScreen('home')} aria-label="Quitter"><ArrowLeft size={19} /></button></div><div className="progress-track"><Motion.div className="progress-value" animate={{ width: `${((questionIndex + 1) / proposals.length) * 100}%` }} /></div><div className="card-stage"><div className="card-shadow back-card" /><div className="card-shadow middle-card" /><AnimatePresence initial={false} custom={direction} mode="popLayout"><Motion.article key={currentProposal.id} className="statement-card" custom={direction} initial={{ opacity: 0, x: direction * 90, rotate: direction * 5 }} animate={{ opacity: 1, x: 0, rotate: 0 }} exit={{ opacity: 0, x: direction * 420, rotate: direction * 18 }} transition={{ type: 'spring', stiffness: 320, damping: 28 }} drag="x" dragConstraints={{ left: 0, right: 0 }} onDragEnd={(_, info) => { if (info.offset.x > 90) answerQuestion(1); else if (info.offset.x < -90) answerQuestion(0) }}><div className="card-topline"><span className="theme-tag">{currentProposal.theme}</span><span className="anonymous">Anonyme <span className="anon-symbol">◌</span></span></div><div className="statement-body"><span className="quote-mark">“</span><p>{currentProposal.statement}</p><span className="quote-mark quote-end">”</span></div><div className="swipe-hint"><ArrowLeft size={15} /> Glissez pour répondre <ArrowRight size={15} /></div></Motion.article></AnimatePresence></div><div className="answer-actions"><button className="answer-button disagree" onClick={() => answerQuestion(0)}><ThumbsDown size={22} /><span>Pas d'accord</span></button><button className="answer-button agree" onClick={() => answerQuestion(1)}><ThumbsUp size={22} /><span>D'accord</span></button></div><button className="skip-button" onClick={() => answerQuestion(null)}>Je ne sais pas <ChevronRight size={15} /></button></section>}
    {screen === 'results' && <section className="results-view page-enter"><div className="results-intro"><div className="result-badge"><Check size={16} /> Analyse terminée</div><h1>Votre paysage<br /><em>politique.</em></h1><p>Voici les programmes qui correspondent le mieux à vos réponses.</p></div><div className="result-list">{results.map((candidate, index) => <article className={`result-row ${index === 0 ? 'winner' : ''}`} key={candidate.id}><div className="candidate-avatar" style={{ background: candidate.color }}>{candidate.avatar}</div><div className="candidate-info"><div><strong>{candidate.name}</strong>{index === 0 && <span className="best-match">Meilleure affinité</span>}</div><small>{candidate.party}</small><div className="result-bar"><span style={{ width: `${candidate.score}%`, background: candidate.color }} /></div></div><strong className="score">{candidate.score}<small>%</small></strong></article>)}</div><div className="results-footer"><button className="restart-button" onClick={startSwipe}><RotateCcw size={17} /> Refaire le test</button><button className="text-button" onClick={() => setScreen('home')}>Retour à l'accueil</button></div></section>}
    {screen === 'themes' && <SimpleView title="Comparer par thème" icon={<BarChart3 />} text="Explorez les engagements des candidats par grande question citoyenne." onBack={() => setScreen('home')} />}
    {screen === 'candidates' && <SimpleView title="Fiches candidats" icon={<Users />} text="Retrouvez bientôt une lecture claire et sourcée de chaque programme." onBack={() => setScreen('home')} />}
  </main>
}

function SimpleView({ title, icon, text, onBack }) { return <section className="simple-view page-enter"><button className="back-link" onClick={onBack}><ArrowLeft size={17} /> Accueil</button><div className="simple-icon">{icon}</div><h1>{title}</h1><p>{text}</p><button className="action-card action-card-primary" onClick={onBack}><span><strong>Revenir à Citizen</strong><small>Continuer votre découverte</small></span><ChevronRight size={19} /></button></section> }

export default App
