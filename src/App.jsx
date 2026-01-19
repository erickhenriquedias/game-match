import { useState } from 'react'
import GenreSelector from './components/GenreSelector'
import SwipeDeck from './components/SwipeDeck'
import MatchesList from './components/MatchesList'
import { MessageCircle } from 'lucide-react'

function App() {
  const [currentView, setCurrentView] = useState('genres') // 'genres', 'swiper', 'matches'
  const [criteria, setCriteria] = useState({ platforms: [], genres: [], tags: [] }); // Structured criteria
  const [likedGames, setLikedGames] = useState([])

  const handleGenreComplete = (selection) => {
    setCriteria(selection);
    setCurrentView('swiper');
  };

  const handleMatch = (game) => {
    // Prevent duplicates
    if (!likedGames.find(g => g.id === game.id)) {
      setLikedGames(prev => [...prev, game]);
    }
  };

  const resetFlow = () => {
    setLikedGames([]);
    setCriteria({ platforms: [], genres: [], tags: [] });
    setCurrentView('genres');
  };

  return (
    <div className="app-container" style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>

      {currentView === 'genres' && (
        <div style={{ padding: '2rem', flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
          <header style={{ marginBottom: '3rem', textAlign: 'center' }}>
            <h1 style={{
              fontSize: '3rem',
              background: 'var(--gradient-main)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              marginBottom: '0.5rem',
              letterSpacing: '-1px'
            }}>
              GameMatch
            </h1>
          </header>

          <GenreSelector onComplete={handleGenreComplete} />
        </div>
      )}

      {currentView !== 'genres' && (
        <div className="swiper-container" style={{
          padding: '1rem',
          flex: 1,
          display: currentView === 'swiper' ? 'flex' : 'none',
          flexDirection: 'column',
          alignItems: 'center',
          position: 'relative'
        }}>
          <header style={{ width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0 1rem', marginBottom: '1rem' }}>
            <h3 style={{ margin: 0 }}>Discover</h3>
            <button
              onClick={() => setCurrentView('matches')}
              style={{ background: 'none', border: 'none', color: 'white', cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center' }}
            >
              <div style={{ position: 'relative' }}>
                <MessageCircle size={28} />
                {likedGames.length > 0 && (
                  <span style={{
                    position: 'absolute', top: -5, right: -5, background: 'var(--accent)',
                    borderRadius: '50%', width: '16px', height: '16px', fontSize: '10px',
                    display: 'flex', alignItems: 'center', justifyContent: 'center'
                  }}>
                    {likedGames.length}
                  </span>
                )}
              </div>
            </button>
          </header>

          <SwipeDeck
            criteria={criteria}
            onMatch={handleMatch}
            onFinish={() => setCurrentView('matches')}
          />
        </div>
      )}

      {currentView === 'matches' && (
        <MatchesList
          games={likedGames}
          onBack={() => setCurrentView('swiper')}
          onReset={resetFlow}
        />
      )}
    </div>
  )
}

export default App
