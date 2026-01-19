import { useState, useEffect } from 'react';
import { fetchTags, fetchGenres, fetchParentPlatforms } from '../services/api';
import { ArrowRight, Check, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function GenreSelector({ onComplete }) {
  const [step, setStep] = useState(1); // 1: Platforms, 2: Genres, 3: Tags

  // Data State
  const [availablePlatforms, setAvailablePlatforms] = useState([]);
  const [availableGenres, setAvailableGenres] = useState([]);
  const [availableTags, setAvailableTags] = useState([]);
  const [loading, setLoading] = useState(false);

  // Selection State
  const [selectedPlatforms, setSelectedPlatforms] = useState([]);
  const [selectedGenres, setSelectedGenres] = useState([]);
  const [selectedTags, setSelectedTags] = useState([]);

  const currentLimit = 3;

  // Load Platforms on Mount
  useEffect(() => {
    const loadPlatforms = async () => {
      setLoading(true);
      const data = await fetchParentPlatforms();
      setAvailablePlatforms(data);
      setLoading(false);
    };
    loadPlatforms();
  }, []);

  // Load Genres on Step 2
  useEffect(() => {
    if (step === 2 && availableGenres.length === 0) {
      const loadGenres = async () => {
        setLoading(true);
        const data = await fetchGenres();
        setAvailableGenres(data);
        setLoading(false);
      };
      loadGenres();
    }
  }, [step]);

  // Load Tags on Step 3
  useEffect(() => {
    if (step === 3 && availableTags.length === 0) {
      const loadTags = async () => {
        setLoading(true);
        const data = await fetchTags();
        setAvailableTags(data);
        setLoading(false);
      };
      loadTags();
    }
  }, [step]);

  const toggleSelection = (id) => {
    let list, setList;
    if (step === 1) { list = selectedPlatforms; setList = setSelectedPlatforms; }
    else if (step === 2) { list = selectedGenres; setList = setSelectedGenres; }
    else { list = selectedTags; setList = setSelectedTags; }

    if (list.includes(id)) {
      setList(list.filter(item => item !== id));
    } else {
      if (list.length < currentLimit) {
        setList([...list, id]);
      }
    }
  };

  const handleNext = () => {
    if (step < 3) {
      setStep(s => s + 1);
    } else {
      onComplete({
        platforms: selectedPlatforms,
        genres: selectedGenres,
        tags: selectedTags
      });
    }
  };

  const handleBack = () => {
    if (step > 1) setStep(s => s - 1);
  };

  let itemsToShow = [];
  let currentSelection = [];
  let title = "";
  let subtitle = "Escolha até 3 opções";

  if (step === 1) {
    itemsToShow = availablePlatforms;
    currentSelection = selectedPlatforms;
    title = "Em qual plataforma você joga?";
  } else if (step === 2) {
    itemsToShow = availableGenres;
    currentSelection = selectedGenres;
    title = "Quais gêneros você curte?";
  } else {
    itemsToShow = availableTags;
    currentSelection = selectedTags;
    title = "Refine com Tags populares";
  }

  return (
    <div className="selector-container">
      <div className="step-indicator">
        <div className={`step-dot ${step >= 1 ? 'active' : ''}`} />
        <div className="step-line" />
        <div className={`step-dot ${step >= 2 ? 'active' : ''}`} />
        <div className="step-line" />
        <div className={`step-dot ${step >= 3 ? 'active' : ''}`} />
      </div>

      <div className="prompt-text">
        <motion.h3
          key={`title-${step}`}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
        >
          {title}
        </motion.h3>
        <p>{subtitle}</p>
      </div>

      {loading ? (
        <div className="loading-container">
          <Loader2 className="spin" size={32} />
          <style>{`.spin { animation: spin 1s linear infinite; }`}</style>
        </div>
      ) : (
        <div className="scroll-wrapper">
          <motion.div
            className="options-grid"
            key={`grid-${step}`}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3 }}
          >
            {itemsToShow.map((item) => (
              <button
                key={item.id}
                className={`option-pill ${currentSelection.includes(item.id) ? 'selected' : ''}`}
                onClick={() => toggleSelection(item.id)}
                disabled={!currentSelection.includes(item.id) && currentSelection.length >= currentLimit}
              >
                {item.label}
              </button>
            ))}
          </motion.div>
        </div>
      )}

      <div className="actions">
        {step > 1 && (
          <button className="btn-secondary" onClick={handleBack}>
            Voltar
          </button>
        )}
        <button
          className="btn-primary"
          disabled={currentSelection.length === 0}
          onClick={handleNext}
        >
          {step < 3 ? 'Próximo' : 'Começar'}
          {step < 3 ? <ArrowRight size={18} /> : <Check size={18} />}
        </button>
      </div>

      <style>{`
        .selector-container {
          display: flex;
          flex-direction: column;
          align-items: center;
          width: 100%;
          max-width: 400px;
          gap: 1.5rem;
          height: 100%;
          max-height: 70vh;
        }

        .step-indicator {
            display: flex;
            align-items: center;
            gap: 0.5rem;
            margin-bottom: 0.5rem;
            flex-shrink: 0;
        }

        .step-dot {
            width: 12px;
            height: 12px;
            border-radius: 50%;
            background: #333;
            transition: background 0.3s;
        }

        .step-dot.active {
            background: var(--primary);
            box-shadow: 0 0 10px var(--primary);
        }

        .step-line {
            width: 20px;
            height: 2px;
            background: #333;
        }

        .prompt-text {
            text-align: center;
            flex-shrink: 0;
            min-height: 60px;
        }

        .prompt-text h3 {
            font-size: 1.5rem;
            margin-bottom: 0.2rem;
        }

        .prompt-text p {
            color: var(--text-muted);
            font-size: 0.9rem;
        }

        .loading-container {
            flex: 1;
            display: flex;
            align-items: center;
            justify-content: center;
            color: var(--text-muted);
        }

        .scroll-wrapper {
            flex: 1;
            overflow-y: auto;
            width: 100%;
            padding: 0.5rem;
            scrollbar-width: thin;
            scrollbar-color: var(--primary) transparent;
        }

        .scroll-wrapper::-webkit-scrollbar {
            width: 6px;
        }
        .scroll-wrapper::-webkit-scrollbar-thumb {
            background-color: var(--primary);
            border-radius: 20px;
        }

        .options-grid {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: 0.8rem;
          width: 100%;
          padding-bottom: 1rem;
        }

        .option-pill {
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 50px;
          padding: 0.8rem 1.5rem;
          color: var(--text-muted);
          cursor: pointer;
          font-family: 'Inter', sans-serif;
          font-weight: 500;
          transition: all 0.2s;
          font-size: 0.95rem;
          white-space: nowrap;
        }

        .option-pill:hover:not(:disabled) {
          background: rgba(255, 255, 255, 0.1);
          border-color: rgba(255, 255, 255, 0.3);
          color: white;
        }

        .option-pill.selected {
          background: var(--primary);
          border-color: var(--primary);
          color: white;
          box-shadow: 0 4px 15px rgba(139, 92, 246, 0.3);
          transform: translateY(-1px);
        }

        .option-pill:disabled {
          opacity: 0.3;
          cursor: not-allowed;
        }

        .actions {
          display: flex;
          gap: 1rem;
          width: 100%;
          margin-top: auto;
          padding-top: 1rem;
          flex-shrink: 0;
        }

        .btn-primary, .btn-secondary {
          flex: 1;
          padding: 1rem;
          border-radius: 12px;
          font-weight: 600;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
          font-family: 'Inter', sans-serif;
          border: none;
          transition: transform 0.2s;
        }

        .btn-primary {
          background: var(--gradient-main);
          color: white;
          box-shadow: 0 4px 20px rgba(139, 92, 246, 0.3);
        }
        
        .btn-primary:hover:not(:disabled) {
            transform: translateY(-2px);
        }

        .btn-primary:disabled {
            filter: grayscale(1);
            opacity: 0.5;
            cursor: not-allowed;
        }

        .btn-secondary {
            background: transparent;
            border: 1px solid #333;
            color: var(--text-muted);
        }

        .btn-secondary:hover {
            color: white;
            border-color: white;
        }
      `}</style>
    </div>
  );
}
