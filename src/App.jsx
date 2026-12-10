import { useEffect } from 'react'
import { HashRouter, Route, Routes, useLocation } from 'react-router'
import Dev from './pages/Dev.jsx'
import Life from './pages/Life.jsx'
import Chat from './components/Chat.jsx'
import Cursor from './components/Cursor.jsx'
import { syncThemeColor } from './lib/utils.js'

function Shell() {
  const { pathname } = useLocation()
  const side = pathname.startsWith('/life') ? 'life' : 'dev'

  // Switch the color world (Dev = black/lime, Life = ocean/aqua) on every flip.
  useEffect(() => {
    document.documentElement.setAttribute('data-side', side)
    document.title = side === 'life' ? 'Kyle Denver — Life' : 'Kyle Denver — Developer Portfolio'
    syncThemeColor()
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [side])

  return (
    <>
      <div key={side} className="page-in">
        <Routes>
          <Route path="/life" element={<Life />} />
          <Route path="*" element={<Dev />} />
        </Routes>
      </div>
      <Chat />
      <Cursor />
    </>
  )
}

// HashRouter = URLs like /#/life. Works on GitHub Pages with no server setup.
export default function App() {
  return (
    <HashRouter>
      <Shell />
    </HashRouter>
  )
}
