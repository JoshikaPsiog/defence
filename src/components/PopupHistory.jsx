export default function PopupHistory({ events, onClose }) {
  return (
    <>
      <div className="overlay" onClick={onClose}></div>
      <div className="popup">
        <h3>Today in Defence History</h3>
        <p style={{ color: '#666', marginBottom: '1rem' }}>October 31</p>
        {events.map((e, i) => (
          <div key={i} className="history-item">
            <strong>{e.year}</strong>: {e.event}
          </div>
        ))}
        <button onClick={onClose} className="close-btn">Close</button>
      </div>
    </>
  );
}