import { X } from 'lucide-react'

function ContextModal({ proposal, onClose }) {
  if (!proposal) return null

  return <div className="modal-backdrop" role="presentation" onClick={onClose}>
    <section className="context-modal" role="dialog" aria-modal="true" aria-labelledby="context-title" onClick={(event) => event.stopPropagation()}>
      <div className="modal-header"><span className="theme-tag">{proposal.theme}</span><button className="icon-button" onClick={onClose} aria-label="Fermer"><X size={19} /></button></div>
      <h2 id="context-title">Comprendre la proposition</h2>
      <p className="modal-source">Source : <strong>{proposal.source}</strong></p>
      <p className="modal-context">{proposal.context}</p>
      <div className="pros-cons"><div><h3>Arguments pour</h3><ul>{proposal.pros.map((item) => <li key={item}>{item}</li>)}</ul></div><div><h3>Arguments contre</h3><ul>{proposal.cons.map((item) => <li key={item}>{item}</li>)}</ul></div></div>
      <button className="modal-close" onClick={onClose}>Fermer</button>
    </section>
  </div>
}

export default ContextModal
