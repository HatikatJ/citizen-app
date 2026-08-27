import { Check, Copy, RotateCcw, Share2 } from 'lucide-react'

function ResultsPage({ results, election, onRestart, onHome }) {
  const shareText = `Mon résultat Citizen pour ${election.country} ${election.election.year} : ${results[0]?.name} (${results[0]?.score} % d'affinité).`
  const shareResults = async () => {
    if (navigator.share) await navigator.share({ title: 'Mes résultats Citizen', text: shareText }).catch(() => {})
    else await navigator.clipboard?.writeText(shareText)
  }

  return <section className="results-view page-enter"><div className="results-intro"><div className="result-badge"><Check size={16} /> Analyse terminée</div><p className="eyebrow">{election.country} · {election.election.year}</p><h1>Votre paysage<br /><em>politique.</em></h1><p>Voici les programmes qui correspondent le mieux à vos réponses.</p></div><div className="result-list">{results.map((candidate, index) => <article className={`result-row ${index === 0 ? 'winner' : ''}`} key={candidate.id}><div className="candidate-avatar" style={{ background: candidate.color }}>{candidate.avatar}</div><div className="candidate-info"><div><strong>{candidate.name}</strong>{index === 0 && <span className="best-match">Meilleure affinité</span>}</div><small>{candidate.party}</small><div className="result-bar"><span style={{ width: `${candidate.score}%`, background: candidate.color }} /></div></div><strong className="score">{candidate.score}<small>%</small></strong></article>)}</div><div className="results-footer"><button className="share-button" onClick={shareResults}><Share2 size={17} /> Partager mes résultats</button><button className="restart-button" onClick={onRestart}><RotateCcw size={17} /> Refaire le test</button><button className="text-button" onClick={onHome}>Retour à l'accueil</button></div><p className="share-note"><Copy size={13} /> {shareText}</p></section>
}

export default ResultsPage
