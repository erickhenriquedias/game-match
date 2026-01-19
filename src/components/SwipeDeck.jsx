import { useState, useEffect, useRef } from 'react';
import { motion, useMotionValue, useTransform, AnimatePresence } from 'framer-motion';
import { Heart, X, RotateCcw, Loader2 } from 'lucide-react';
import GameCard from './GameCard';
import { fetchGames } from '../services/api';

export default function SwipeDeck({ criteria, onMatch, onFinish }) {
    const [deck, setDeck] = useState([]);
    const [loading, setLoading] = useState(true);
    const [page, setPage] = useState(1);
    const seenIds = useRef(new Set());
    const isFetching = useRef(false);

    // Fetch initial games
    useEffect(() => {
        // Reset seenIds when criteria changes (new deck)
        seenIds.current.clear();
        isFetching.current = false;
        setDeck([]);
        setPage(1);
        loadGames(1);
    }, [criteria]);

    const loadGames = async (currentPage = page) => {
        if (isFetching.current) return;
        isFetching.current = true;

        try {
            setLoading(true);
            const games = await fetchGames(criteria.genres, criteria.tags, criteria.platforms, currentPage);

            // Filter out duplicates
            const newGames = games.filter(game => !seenIds.current.has(game.id));

            // Mark as seen
            newGames.forEach(game => seenIds.current.add(game.id));

            if (newGames.length > 0) {
                // Reverse for stacking order (last in array is top of stack)
                setDeck(prev => [...newGames.reverse(), ...prev]);
                setPage(p => p + 1);
            } else if (games.length > 0) {
                // If we got games but all were duplicates, try next page immediately
                setPage(p => p + 1);
                isFetching.current = false; // Release lock to allow immediate retry
                loadGames(currentPage + 1); // Recursive call for next page
                return; // Exit current execution
            }

        } catch (error) {
            console.error("Failed to load games", error);
        } finally {
            setLoading(false);
            isFetching.current = false;
        }
    };

    // Top card motion values
    const x = useMotionValue(0);
    const rotate = useTransform(x, [-200, 200], [-30, 30]);
    const opacity = useTransform(x, [-200, -100, 0, 100, 200], [0, 1, 1, 1, 0]);

    // Background color indicators for swipe feedback
    const boxColor = useTransform(x, [-150, 0, 150], [
        "rgba(244, 63, 94, 0.3)", // Red for Pass
        "rgba(0,0,0,0)",
        "rgba(16, 185, 129, 0.3)" // Green for Like
    ]);

    const removeCard = (direction) => {
        setTimeout(() => {
            const newDeck = [...deck];
            const removedCard = newDeck.pop();
            setDeck(newDeck);

            if (direction === 'right') {
                onMatch(removedCard);
            }
            x.set(0);

            // Fetch more if low on cards
            if (newDeck.length < 5) {
                loadGames();
            }

        }, 200);
    };

    const handleDragEnd = (info) => {
        const threshold = 100;
        if (info.offset.x > threshold) {
            removeCard('right');
        } else if (info.offset.x < -threshold) {
            removeCard('left');
        }
    };

    if (loading && deck.length === 0) {
        return (
            <div style={{ color: 'white', display: 'flex', alignItems: 'center', flexDirection: 'column', gap: '1rem' }}>
                <Loader2 className="spin" size={48} color="var(--primary)" />
                <p>Carregando jogos...</p>
                <style>{`.spin { animation: spin 1s linear infinite; } @keyframes spin { 100% { transform: rotate(360deg); } }`}</style>
            </div>
        );
    }

    if (deck.length === 0 && !loading) {
        return (
            <div className="empty-deck">
                <RotateCcw size={48} color="var(--primary)" />
                <h2>Fim da Pilha!</h2>
                <p>Você viu todos os jogos nestas categorias.</p>

                <div style={{ display: 'flex', gap: '1rem', flexDirection: 'column' }}>
                    <button onClick={onFinish} className="btn-restart">
                        Ver Matches
                    </button>
                    <button onClick={() => window.location.reload()} style={{ background: 'transparent', border: '1px solid #333', padding: '0.5rem 1rem', color: '#666', borderRadius: '20px', cursor: 'pointer' }}>
                        Recomeçar do Zero
                    </button>
                </div>

                <style>{`
            .empty-deck {
                color: white;
                text-align: center;
                display: flex;
                flex-direction: column;
                align-items: center;
                gap: 1rem;
            }
            .btn-restart {
                background: var(--primary);
                border: none;
                padding: 1rem 2rem;
                color: white;
                border-radius: 50px;
                cursor: pointer;
                font-family: 'Orbitron', sans-serif;
                font-size: 1.1rem;
                box-shadow: 0 4px 15px rgba(139, 92, 246, 0.4);
            }
        `}</style>
            </div>
        );
    }

    return (
        <div className="deck-container">
            <motion.div style={{ background: boxColor }} className="feedback-overlay" />

            <div className="cards-wrapper">
                <AnimatePresence>
                    {deck.map((game, index) => {
                        const isTop = index === deck.length - 1;

                        return (
                            <GameCard
                                key={game.id}
                                game={game}
                                style={{
                                    zIndex: index,
                                    x: isTop ? x : 0,
                                    rotate: isTop ? rotate : 0,
                                    scale: isTop ? 1 : 1 - (deck.length - 1 - index) * 0.05,
                                    opacity: isTop ? opacity : 1 - (deck.length - 1 - index) * 0.2,
                                    y: isTop ? 0 : 20 * (deck.length - 1 - index)
                                }}
                                dragHandlers={isTop ? {
                                    drag: "x",
                                    dragConstraints: { left: 0, right: 0 },
                                    onDragEnd: (_, info) => handleDragEnd(info)
                                } : {}}
                            />
                        );
                    })}
                </AnimatePresence>
            </div>

            <div className="controls">
                <button className="btn-control pass" onClick={() => removeCard('left')}>
                    <X size={32} />
                </button>
                <button className="btn-control like" onClick={() => removeCard('right')}>
                    <Heart size={32} fill="currentColor" />
                </button>
            </div>

            <style>{`
        .deck-container {
            position: relative;
            width: 100%;
            height: 100%;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
        }

        .feedback-overlay {
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            z-index: 0;
            pointer-events: none;
        }

        .cards-wrapper {
            position: relative;
            width: 380px;
            height: 600px;
            z-index: 10;
            max-width: 90vw;
            max-height: 75vh;
        }

        .controls {
            margin-top: 2rem;
            display: flex;
            gap: 2rem;
            z-index: 20;
        }

        .btn-control {
            width: 64px;
            height: 64px;
            border-radius: 50%;
            border: none;
            display: flex;
            align-items: center;
            justify-content: center;
            cursor: pointer;
            transition: transform 0.2s;
            background: var(--bg-card);
            box-shadow: 0 10px 20px rgba(0,0,0,0.3);
        }

        .btn-control:hover {
            transform: scale(1.1);
        }

        .btn-control.pass {
            color: var(--accent);
            border: 2px solid var(--accent);
        }

        .btn-control.like {
            color: #10b981;
            border: 2px solid #10b981;
        }
      `}</style>
        </div>
    );
}
