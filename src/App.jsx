import { useMemo, useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import { ArrowLeft, BarChart3, Check, ChevronRight, CircleHelp, RotateCcw, Shield, Users } from 'lucide-react'
import election from './data/france-2027.json'
import BottomNavigation from './components/BottomNavigation'
import SwipeCard from './components/SwipeCard'
import './App.css'

function App() {
  const [screen, setScreen] = useState('home')
  const [questionIndex, setQuestionIndex] = useState(0)
  const [answers, setAnswers] = useState([])
  const [direction, setDirection] = useState(0)
  const [isCardVisible, setIsCardVisible] = useState(true)
  const proposals = election.proposals.slice(0, 5)
  const currentProposal = proposals[questionIndex]

  const results = useMemo(() => election.candidates.map((candidate) => {
    const answeredCount = answers.filter((answer) => answer !== null).length
    const score = answers.reduce((total, answer, index) => {
      if (answer === null) return total
      const positions = candidate.positions[proposals[index].themeId]
      return total + (answer === positions[index % positions.length] ? 1 : 0)
    }, 0)
    return { ...candidate, score: Math.round((score / Math.max(answeredCount, 1)) * 100) }
  }).sort((a, b) => b.score - a.score), [answers, proposals])

  const startSwipe = () => {
    setAnswers([])
    setQuestionIndex(0)
    setDirection(0)
    setIsCardVisible(true)
    setScreen('swipe')
  }

  const navigate = (nextScreen) => {
    if (nextScreen === 'swipe') startSwipe()
    else setScreen(nextScreen)
  }

  const answerQuestion = (answer) => {
    setDirection(answer === 1 ? 1 : -1)
    setIsCardVisible(false)
    const nextAnswers = [...answers, answer]
    setAnswers(nextAnswers)
    window.setTimeout(() => {
      if (questionIndex === proposals.length - 1) setScreen('results')
      else {
        setQuestionIndex((index) => index + 1)
        setIsCardVisible(true)
      }
    }, 340)
  }

  return <main className="app-shell">
    <header className="topbar"><button className="brand" onClick={() => setScreen('home')} aria-label="Retour à l'accueil"><span className="brand-mark">c</span><span>citizen</span></button><div className="header-actions"><button className="icon-button" aria-label="Aide"><CircleHelp size={19} /></button><span className="country-pill">FR <span className="flag-dot" /></span></div></header>
    {screen === 'home' && <section className="home-view page-enter"><div className="hero-copy"><p className="eyebrow"><span className="pulse-dot" /> Élection présidentielle 2027</p><h1>Votre voix,<br /><em>votre choix.</em></h1><p className="hero-subtitle">Comparez les programmes en toute neutralité.</p></div><div className="home-note"><Shield size={16} /><span>Indépendant · Sans opinion politique enregistrée</span></div></section>}
    {screen === 'swipe' && <section className="swipe-view page-enter"><div className="section-heading"><div><p className="eyebrow">Question {questionIndex + 1} <span>/ {proposals.length}</span></p><h2>Que pensez-vous de cette proposition ?</h2></div><button className="icon-button" onClick={() => setScreen('home')} aria-label="Quitter"><ArrowLeft size={19} /></button></div><div className="progress-track"><div className="progress-value" style={{ width: `${((questionIndex + 1) / proposals.length) * 100}%` }} /></div><AnimatePresence initial={false} mode="popLayout">{isCardVisible && <SwipeCard key={currentProposal.id} proposal={currentProposal} direction={direction} onAnswer={answerQuestion} />}</AnimatePresence><div className="answer-actions"><button className="answer-button disagree" onClick={() => answerQuestion(0)}><span className="answer-symbol">-</span><span>Pas d'accord</span></button><button className="answer-button agree" onClick={() => answerQuestion(1)}><span className="answer-symbol">+</span><span>D'accord</span></button></div><button className="skip-button" onClick={() => answerQuestion(null)}>Je ne sais pas <ChevronRight size={15} /></button></section>}
    {screen === 'results' && <section className="results-view page-enter"><div className="results-intro"><div className="result-badge"><Check size={16} /> Analyse terminée</div><h1>Votre paysage<br /><em>politique.</em></h1><p>Voici les programmes qui correspondent le mieux à vos réponses.</p></div><div className="result-list">{results.map((candidate, index) => <article className={`result-row ${index === 0 ? 'winner' : ''}`} key={candidate.id}><div className="candidate-avatar" style={{ background: candidate.color }}>{candidate.avatar}</div><div className="candidate-info"><div><strong>{candidate.name}</strong>{index === 0 && <span className="best-match">Meilleure affinité</span>}</div><small>{candidate.party}</small><div className="result-bar"><span style={{ width: `${candidate.score}%`, background: candidate.color }} /></div></div><strong className="score">{candidate.score}<small>%</small></strong></article>)}</div><div className="results-footer"><button className="restart-button" onClick={startSwipe}><RotateCcw size={17} /> Refaire le test</button><button className="text-button" onClick={() => setScreen('home')}>Retour à l'accueil</button></div></section>}
    {screen === 'themes' && <SimpleView title="Comparer par thème" icon={<BarChart3 />} text="Explorez les engagements des candidats par grande question citoyenne." onBack={() => setScreen('home')} />}
    {screen === 'candidates' && <SimpleView title="Fiches candidats" icon={<Users />} text="Retrouvez bientôt une lecture claire et sourcée de chaque programme." onBack={() => setScreen('home')} />}
    {screen === 'profile' && <SimpleView title="Votre profil" icon={<Shield />} text="Vos réponses restent sur cet appareil. Aucun compte n'est nécessaire pour comparer." onBack={() => setScreen('home')} />}
    <BottomNavigation activeScreen={screen === 'results' ? 'swipe' : screen} onNavigate={navigate} />
  </main>
}

function SimpleView({ title, icon, text, onBack }) { return <section className="simple-view page-enter"><button className="back-link" onClick={onBack}><ArrowLeft size={17} /> Accueil</button><div className="simple-icon">{icon}</div><h1>{title}</h1><p>{text}</p><button className="action-card action-card-primary" onClick={onBack}><span><strong>Revenir à Citizen</strong><small>Continuer votre découverte</small></span><ChevronRight size={19} /></button></section> }

export default App
