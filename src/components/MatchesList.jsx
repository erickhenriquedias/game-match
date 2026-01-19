import { ArrowLeft, MessageCircle, Play } from 'lucide-react';

export default function MatchesList({ games, onBack, onReset }) {
    return (
        <div className="matches-container">
            <header className="matches-header">
                <button onClick={onBack} className="btn-icon">
                    <ArrowLeft size={24} color="white" />
                </button>
                <h2>Seus Matches</h2>
                {onReset && (
                    <button onClick={onReset} style={{ marginLeft: 'auto', background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', fontSize: '0.8rem' }}>
                        Novo Jogo
                    </button>
                )}
            </header>

            <div className="matches-grid">
                {games.length === 0 ? (
                    <p className="no-matches">Nenhum match ainda. Continue explorando!</p>
                ) : (
                    games.map(game => (
                        <div key={game.id} className="match-card">
                            <div className="match-image" style={{ backgroundImage: `url(${game.image})` }} />
                            <div className="match-info">
                                <h3>{game.title}</h3>
                                <a
                                    href={`https://rawg.io/games/${game.slug}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="btn-chat"
                                    style={{ textDecoration: 'none' }}
                                >
                                    <Play size={16} />
                                    Detalhes
                                </a>
                            </div>
                        </div>
                    ))
                )}
            </div>

            <style>{`
        .matches-container {
            width: 100%;
            height: 100%;
            padding: 1rem;
            display: flex;
            flex-direction: column;
            background: var(--bg-dark);
            overflow-y: auto;
        }

        .matches-header {
            display: flex;
            align-items: center;
            gap: 1rem;
            margin-bottom: 2rem;
            padding-bottom: 1rem;
            border-bottom: 1px solid rgba(255,255,255,0.1);
        }

        .matches-grid {
            display: grid;
            grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
            gap: 1rem;
        }

        .match-card {
            background: var(--bg-card);
            border-radius: 12px;
            overflow: hidden;
            transition: transform 0.2s;
        }

        .match-card:hover {
            transform: translateY(-2px);
        }

        .match-image {
            height: 120px;
            background-size: cover;
            background-position: center;
        }

        .match-info {
            padding: 0.8rem;
        }

        .match-info h3 {
            font-size: 0.9rem;
            margin-bottom: 0.5rem;
            white-space: nowrap;
            overflow: hidden;
            text-overflow: ellipsis;
        }

        .btn-chat {
            width: 100%;
            background: rgba(139, 92, 246, 0.1);
            color: var(--primary);
            border: 1px solid var(--primary);
            border-radius: 6px;
            padding: 0.4rem;
            font-size: 0.8rem;
            cursor: pointer;
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 0.4rem;
        }

        .btn-icon {
            background: none;
            border: none;
            cursor: pointer;
            padding: 0.5rem;
            border-radius: 50%;
        }

        .btn-icon:hover {
            background: rgba(255,255,255,0.1);
        }

        .no-matches {
            text-align: center;
            color: var(--text-muted);
            grid-column: 1 / -1;
            margin-top: 2rem;
        }
      `}</style>
        </div>
    );
}
