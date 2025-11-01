import { useState, useEffect } from 'react';
import { article } from './data';
import SoldierSalute from './components/SoldierSalute';
import OnThisDay from './components/OnThisDay';
import WarMap from './components/WarMap';
import './App.css';

function App() {
  const [showOnThisDay, setShowOnThisDay] = useState(false);

  // Auto show "On This Day" after 3 seconds
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowOnThisDay(true);
    }, 3000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="hindu-article">
      {/* Masthead */}
      <header className="masthead">
        <div className="logo">Defence Times</div>
        <div className="date">{article.date}</div>
      </header>

      <div className="main-layout">
        {/* Main Content */}
        <article className="main-content">
          <header className="article-header">
            <h1 className="title">{article.title}</h1>
            <h2 className="subtitle">{article.subtitle}</h2>
            <div className="meta">
              <span className="author">By {article.author}</span>
              <span className="sep">|</span>
              <span className="location">{article.location}</span>
              <span className="sep">|</span>
              <span className="read-time">{article.readTime}</span>
            </div>
          </header>

          <div 
            className="content"
            dangerouslySetInnerHTML={{ __html: article.content }}
          />

          {/* Map */}
          <div className="map-section">
            <h3>Test Site Location</h3>
            <WarMap center={article.warLocation} />
          </div>

          {/* Extra Small Content */}
          <div className="extra-content">
            <h4>Related Development</h4>
            <p>DRDO is also working on a carrier-based variant for the Indian Navy, expected to be ready by 2028. The project involves collaboration with private defence firms under the 'Make in India' initiative.</p>
          </div>

          {/* Advertisement */}
          <div className="ad-banner">
            <div className="ad-label">Advertisement</div>
            <div className="ad-placeholder">
              <p>Your Ad Here – 728x90</p>
            </div>
          </div>

          {/* Share Buttons */}
          <div className="share-buttons">
            <button>Facebook</button>
            <button>Twitter</button>
            <button>WhatsApp</button>
            <button>LinkedIn</button>
          </div>
        </article>

        {/* Sidebar */}
        <aside className="sidebar">
          {/* On This Day - Auto Slide In */}
          {showOnThisDay && <OnThisDay events={article.historyEvents} />}

          {/* Soldier Salute - Compact */}
          <SoldierSalute soldier={article.soldier} compact />
        </aside>
      </div>
    </div>
  );
}

export default App;