import { Link } from 'react-router-dom';
import { newsData } from '../data';

export default function Home() {
  return (
    <div className="container">
      <h2>Latest Defence News</h2>
      {newsData.map(news => (
        <div key={news.id} className="card">
          <h3>{news.title}</h3>
          <p>{news.summary}</p>
          <Link to={`/news/${news.id}`}>Read More →</Link>
        </div>
      ))}
    </div>
  );
}