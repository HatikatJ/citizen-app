import { createElement } from 'react'
import { BarChart3, Sparkles, UserCircle, Users } from 'lucide-react'

const items = [
  { id: 'swipe', label: 'Swipe', icon: Sparkles },
  { id: 'themes', label: 'Comparer', icon: BarChart3 },
  { id: 'candidates', label: 'Candidats', icon: Users },
  { id: 'profile', label: 'Profil', icon: UserCircle },
]

function BottomNavigation({ activeScreen, onNavigate }) {
  return <nav className="bottom-navigation" aria-label="Navigation principale">
    {items.map(({ id, label, icon }) => <button key={id} className={`nav-item ${activeScreen === id ? 'active' : ''}`} onClick={() => onNavigate(id)} aria-current={activeScreen === id ? 'page' : undefined}>
      {createElement(icon, { size: 20, strokeWidth: activeScreen === id ? 2.4 : 1.8 })}
      <span>{label}</span>
    </button>)}
  </nav>
}

export default BottomNavigation