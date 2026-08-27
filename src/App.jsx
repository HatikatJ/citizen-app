import { useMemo, useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import { ArrowLeft, BarChart3, CircleHelp, ChevronRight, Shield, Users } from 'lucide-react'
import franceElection from './data/france-2027.json'
import cameroonElection from './data/cameroon-2025.json'
import BottomNavigation from './components/BottomNavigation'
import ContextModal from './components/ContextModal'
import ResultsPage from './components/ResultsPage'
import SwipeCard from './components/SwipeCard'
import './App.css'

const elections = { france: franceElection, cameroon: cameroonElection }

function App() {
  const [screen, setScreen] = useState('home')
  const [electionId, setElectionId] = useState('france')
  const [questionIndex, setQuestionIndex] = useState(0)
  const [answers, setAnswers] = useState([])
  const [direction, setDirection] = useState(0)
  const [isCardVisible, setIsCardVisible] = useState(true)
  const [selectedProposal, setSelectedProposal] = useState(null)
  const election = elections[electionId]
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
  }).sort((a, b) => b.score - a.score), [answers, election, proposals])

  const startSwipe = () => { setAnswers([]); setQuestionIndex(0); setDirection(0); setIsCardVisible(true); setScreen('swipe') }
  const navigate = (nextScreen) => nextScreen === 'swipe' ? startSwipe() : setScreen(nextScreen)
  const changeElection = (nextId) => { setElectionId(nextId); setAnswers([]); setQuestionIndex(0); setScreen('home') }
  const answerQuestion = (answer) => {
    setDirection(answer === 1 ? 1 : -1)
    setIsCardVisible(false)
    setAnswers((current) => [...current, answer])
    window.setTimeout(() => {
      if (questionIndex === proposals.length - 1) setScreen('results')
      else { setQuestionIndex((index) => index + 1); setIsCardVisible(true) }
    }, 340)
  }

  return <main className="app-shell">
    <header className="topbar"><button className="brand" onClick={() => setScreen('home')} aria-label="Retour à l'accueil"><span className="brand-mark">c</span><span>citizen</span></button><div className="header-actions"><button className="icon-button" aria-label="Aide"><CircleHelp size={19} /></button><label className="election-select"><span className="sr-only">Choisir une élection</span><select value={electionId} onChange={(event) => changeElection(event.target.value)}><option value="france">FR · 2027</option><option value="cameroon">CMR · 2025</option></select></label></div></header>
    {screen === 'home' && <section className="home-view page-enter"><div className="hero-copy"><p className="eyebrow"><span className="pulse-dot" /> {election.country} · {election.election.name} {election.election.year}</p><h1>Votre voix,<br /><em>votre choix.</em></h1><p className="hero-subtitle">Comparez les programmes en toute neutralité.</p></div><div className="home-note"><Shield size={16} /><span>Indépendant · Sans opinion politique enregistrée</span></div></section>}
    {screen === 'swipe' && <section className="swipe-view page-enter"><div className="section-heading"><div><p className="eyebrow">Question {questionIndex + 1} <span>/ {proposals.length}</span></p><h2>Que pensez-vous de cette proposition ?</h2></div><button className="icon-button" onClick={() => setScreen('home')} aria-label="Quitter"><ArrowLeft size={19} /></button></div><div className="progress-track"><div className="progress-value" style={{ width: `${((questionIndex + 1) / proposals.length) * 100}%` }} /></div><AnimatePresence initial={false} mode="popLayout">{isCardVisible && <SwipeCard key={currentProposal.id} proposal={currentProposal} direction={direction} onAnswer={answerQuestion} onShowContext={setSelectedProposal} />}</AnimatePresence><div className="answer-actions"><button className="answer-button disagree" onClick={() => answerQuestion(0)}><span className="answer-symbol">-</span><span>Pas d'accord</span></button><button className="answer-button agree" onClick={() => answerQuestion(1)}><span className="answer-symbol">+</span><span>D'accord</span></button></div><button className="skip-button" onClick={() => answerQuestion(null)}>Je ne sais pas <ChevronRight size={15} /></button></section>}
    {screen === 'results' && <ResultsPage results={results} election={election} onRestart={startSwipe} onHome={() => setScreen('home')} />}
    {screen === 'themes' && <SimpleView title="Comparer par thème" icon={<BarChart3 />} text="Explorez les engagements des candidats par grande question citoyenne." onBack={() => setScreen('home')} />}
    {screen === 'candidates' && <SimpleView title="Fiches candidats" icon={<Users />} text="Retrouvez bientôt une lecture claire et sourcée de chaque programme." onBack={() => setScreen('home')} />}
    {screen === 'profile' && <SimpleView title="Votre profil" icon={<Shield />} text="Vos réponses restent sur cet appareil. Aucun compte n'est nécessaire pour comparer." onBack={() => setScreen('home')} />}
    <BottomNavigation activeScreen={screen === 'results' ? 'swipe' : screen} onNavigate={navigate} />
    <ContextModal proposal={selectedProposal} onClose={() => setSelectedProposal(null)} />
  </main>
}

function SimpleView({ title, icon, text, onBack }) { return <section className="simple-view page-enter"><button className="back-link" onClick={onBack}><ArrowLeft size={17} /> Accueil</button><div className="simple-icon">{icon}</div><h1>{title}</h1><p>{text}</p><button className="action-card action-card-primary" onClick={onBack}><span><strong>Revenir à Citizen</strong><small>Continuer votre découverte</small></span><ChevronRight size={19} /></button></section> }

export default App
