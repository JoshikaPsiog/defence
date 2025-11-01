export default function OnThisDay({ events }) {
  return (
    <div className="on-this-day slide-in">
      <h4>On This Day</h4>
      <p className="otd-date">October 31</p>
      {events.map((e, i) => (
        <div key={i} className="otd-item">
          <strong>{e.year}</strong>: <span>{e.event}</span>
        </div>
      ))}
    </div>
  );
}