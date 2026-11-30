import { Link } from 'react-router-dom';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="nexted-footer">
      <Link to="/" className="nexted-wordmark">NextEd</Link>
      <nav aria-label="Footer">
        <Link to="/login">Log in</Link>
        <Link to="/signup">Create an account</Link>
      </nav>
    </footer>
  );
}
