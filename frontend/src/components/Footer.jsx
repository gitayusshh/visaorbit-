import { Link } from "react-router-dom";
import { Plane } from "lucide-react";

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-content">
        <div>
          <Link to="/" className="logo">
            <Plane size={24} />
            VisaOrbit
          </Link>
          <p>
            A thoughtful planning companion for international
            study, work and travel journeys.
          </p>
        </div>

        <div>
          <h3>Explore</h3>
          <Link to="/">Overview</Link>
          <Link to="/countries">Destinations</Link>
          <Link to="/consultation">Planning Sessions</Link>
          <Link to="/track">Progress Finder</Link>
        </div>

        <div>
          <h3>Project Desk</h3>
          <p>Interactive visa planning prototype</p>
          <p>Visa planning and application management</p>
        </div>
      </div>

      <div className="footer-bottom">
        © 2026 VisaOrbit. Digital Travel Planning Prototype.
      </div>
    </footer>
  );
}

export default Footer;
