import { Routes, Route, Link } from 'react-router-dom';
import Home from './Home';
import What from './What';
import How from './How';
import Sol from './Sol';
import Contact from "./Contact";
import Insights from './Insights';
import './App.css';

const App = () => {
  return (
  <div style={{ background: 'linear-gradient(180deg, #1E293B 0%, #273549 100%)', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
    <header className="header">
      <div className="header-brand">
        <h3>S3 DATACOM SOLUTIONS</h3>
        <small>CONNECT-INTEGRATE-TRANSFORM</small>
      </div>

      <nav className="header-nav">
        <Link to="/">Home</Link>
        <Link to="/What">What we do</Link>
        <Link to="/How">How we build</Link>
        <Link to="/Sol">Solutions</Link>
        <Link to="/Insights">Insights</Link>
        <Link to="/Contact">Contact</Link>
      </nav>
    </header>
  <Routes>
    <Route path="/" element={<Home />} />
    <Route path="/What" element={<What />} />
    <Route path="/How" element={<How />} />
    <Route path="/Sol" element={<Sol />} />
    <Route path="/Insights" element={<Insights />} />
    <Route path="/Contact" element={<Contact />} />
  </Routes>
  <footer className="footer">
      <div className="footer__top">
        {/* Brand block */}
        <div className="footer__brand">
          <div className="footer__logo-row">
            <img className="footer__logo" src="/logo.jfif" alt="S3 Datacom Solutions" />
            <div>
              <h2 className="footer__name">S3 DATACOM SOLUTIONS</h2>
              <p className="footer__tagline">CONNECT · INTEGRATE · TRANSFORM</p>
            </div>
          </div>

          <p className="footer__desc">
            AI-driven applications that simplify everyday life and help local
            businesses thrive. Built in Hyderabad, India.
          </p>

          <Link to="/contact" className="footer__cta">
            Talk to us <span aria-hidden="true">↗</span>
          </Link>
        </div>

      </div>
      <div className="footer__bottom">
        <p className="footer__copy">© 2026 S3 Datacom Solutions. All rights reserved.</p>
        <ul className="footer__legal">
          <li><a href="#">Privacy Policy</a></li>
          <li><a href="#">Terms of Use</a></li>
          <li><a href="#">Cookie Policy</a></li>
          <li><a href="#">Disclaimer</a></li>
          <li><a href="#">Cookie settings</a></li>
        </ul>
      </div>

  </footer>
    </div>
)};

export default App;