import { useState } from 'react';

export default function SoldierSalute({ soldier, compact = false, onSalute, saluteClicked }) {
  const [saluteCount, setSaluteCount] = useState(0);

  const handleSalute = () => {
    setSaluteCount(prev => prev + 1);
    onSalute?.();
  };

  if (compact) {
    return (
      <div className="salute-compact">
        <div className="salute-icon">Salute</div>
        <div className="salute-info">
          <h5>{soldier.name}</h5>
          <p className="rank-small">{soldier.rank} | {soldier.unit}</p>
          <p className="story-small">“{soldier.story}”</p>

          {/* INTERACTIVE SALUTE BUTTON */}
          <button 
            className={`salute-btn ${saluteClicked ? 'clicked' : ''}`}
            onClick={handleSalute}
          >
            <span className="btn-text">
              {saluteClicked ? 'Salute Given!' : 'Click to Salute'}
            </span>
            {saluteCount > 0 && (
              <span className="salute-counter">+{saluteCount}</span>
            )}
          </button>
        </div>
      </div>
    );
  }

  return null;
}