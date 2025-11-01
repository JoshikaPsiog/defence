import { Link } from 'react-router-dom';
import { newsData } from '../data';

export default function DefenceCategory() {
  const defenceNews = newsData.filter(n => n.category === 'defence');

  return (
    <div className="container">
      <h2>Defence Category</h2>
      {defenceNews.map(news => (
        <div key={news.id} className="card">
          <h3>{news.title}</h3>
          <p>{news.summary}</p>
          <Link to={`/news/${news.id}`}>Full Story →</Link>
        </div>
      ))}
    </div>
  );
}