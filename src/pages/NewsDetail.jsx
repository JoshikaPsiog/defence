import { useParams, Link } from 'react-router-dom';
import { newsData } from '../data';
import { useState } from 'react';
import PopupHistory from '../components/PopupHistory';
import SoldierSalute from '../components/SoldierSalute';
import WarMap from '../components/WarMap';

export default function NewsDetail() {
  const { id } = useParams();
  const news = newsData.find(n => n.id === parseInt(id));
  const [showPopup, setShowPopup] = useState(false);

  if (!news) return <div>News not found</div>;

  return (
    <div className="container">
      <Link to="/defence">← Back to Defence</Link>
      <h1>{news.title}</h1>
      <p><em>Published: October 31, 2025</em></p>
      <p>{news.fullContent}</p>

      {/* War Map with Blinking Red Circle */}
      {news.warLocation && (
        <>
          <h3>Conflict Zone</h3>
          <WarMap center={news.warLocation} />
        </>
      )}

      {/* Salute to Soldier */}
      {news.soldier && <SoldierSalute soldier={news.soldier} />}

      {/* Today in History Button */}
      <button 
        onClick={() => setShowPopup(true)}
        style={{ 
          margin: '2rem 0', 
          padding: '12px 24px', 
          background: '#e63946', 
          color: 'white', 
          border: 'none', 
          borderRadius: '8px',
          fontSize: '16px',
          cursor: 'pointer'
        }}>
        Today in Defence History (Oct 31)
      </button>

      {showPopup && <PopupHistory events={news.warEvents} onClose={() => setShowPopup(false)} />}
    </div>
  );
}