import { motion } from 'framer-motion';
import { Gamepad2, Star } from 'lucide-react';

export default function GameCard({ game, style, dragHandlers }) {
  const gameLink = `https://rawg.io/games/${game.slug}`;

  return (
    <motion.div
      className="game-card"
      style={style}
      {...dragHandlers}
    >
      <div className="card-image" style={{ backgroundImage: `url(${game.image})` }}>
        <div className="card-overlay" />
        <div className="card-rating">
          <Star size={16} fill="#fbbf24" color="#fbbf24" />
          <span>{game.rating > 0 ? game.rating : 'N/A'}</span>
        </div>
      </div>

      <div className="card-content">
        <div className="card-header">
          <h2>{game.title}</h2>
          <div className="card-genres">
            {game.genreNames && game.genreNames.slice(0, 3).map(g => (
              <span key={g} className="genre-tag">
                {g.toUpperCase()}
              </span>
            ))}
          </div>
        </div>

        <p className="card-description">{game.description}</p>

        <a
          href={gameLink}
          target="_blank"
          rel="noopener noreferrer"
          className="card-footer"
          onPointerDownCapture={e => e.stopPropagation()} /* Prevent drag start on button click */
        >
          <Gamepad2 size={24} color="var(--primary)" />
          <span>Ver Detalhes / Jogar</span>
        </a>
      </div>

      <style>{`
        .game-card {
          position: absolute;
          width: 100%;
          max-width: 380px;
          height: 600px;
          background: var(--bg-card);
          border-radius: 20px;
          overflow: hidden;
          box-shadow: 0 20px 50px rgba(0,0,0,0.5);
          cursor: grab;
          user-select: none;
          touch-action: none;
        }

        .game-card:active {
          cursor: grabbing;
        }

        .card-image {
          height: 65%;
          width: 100%;
          background-size: cover;
          background-position: center;
          position: relative;
        }

        .card-overlay {
          position: absolute;
          bottom: 0;
          left: 0;
          width: 100%;
          height: 50%;
          background: linear-gradient(to top, var(--bg-card) 0%, transparent 100%);
        }

        .card-rating {
            position: absolute;
            top: 20px;
            right: 20px;
            background: rgba(0,0,0,0.8);
            padding: 4px 10px;
            border-radius: 20px;
            display: flex;
            align-items: center;
            gap: 4px;
            font-weight: bold;
            color: #fbbf24;
            backdrop-filter: blur(4px);
        }

        .card-content {
          padding: 1.5rem;
          height: 35%;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
        }

        .card-header h2 {
          font-size: 1.8rem;
          margin-bottom: 0.5rem;
          line-height: 1.1;
          background: linear-gradient(90deg, #fff, #ccc);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .card-genres {
          display: flex;
          gap: 0.5rem;
          flex-wrap: wrap;
        }

        .genre-tag {
          font-size: 0.7rem;
          background: rgba(255,255,255,0.1);
          padding: 4px 8px;
          border-radius: 12px;
          color: var(--secondary);
          border: 1px solid rgba(6, 182, 212, 0.3);
        }

        .card-description {
          font-size: 0.9rem;
          color: var(--text-muted);
          display: -webkit-box;
          -webkit-line-clamp: 3;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }

        .card-footer {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-weight: 700;
          color: var(--primary);
          text-transform: uppercase;
          font-size: 0.8rem;
          text-decoration: none;
          padding: 10px;
          border-radius: 8px;
          transition: background 0.2s;
        }
        
        .card-footer:hover {
            background: rgba(139, 92, 246, 0.1);
        }
      `}</style>
    </motion.div>
  );
}
