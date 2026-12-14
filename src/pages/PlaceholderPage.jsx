
import { Link } from 'react-router-dom';

function PlaceholderPage({ title }) {
  return (
    <main className="placeholder-page">
      <div className="container placeholder-content">
        <span className="eyebrow">BLOOMORA</span>

        <h1>{title}</h1>

        <p>
          This part of Bloomora is currently under development.
        </p>

        <Link to="/" className="primary-button">
          Back to Home
        </Link>
      </div>
    </main>
  );
}

export default PlaceholderPage;
