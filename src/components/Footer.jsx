import FooterLogo from "../assets/Shortly-footer.svg";
import Facebok from "../assets/Facebook.svg";
import Twitter from "../assets/Twitter.svg";
import Pinterest from "../assets/Pinterest.svg";
import Instagram from "../assets/Instagram.svg";

export default function Footer() {
  return (
    <footer className="footer-section">
      <div className="footer-container">
        <div className="footer-logo">
          <img src={FooterLogo} alt="Footer Logo" />
        </div>

        <div className="footer-links">
          <div className="footer-column">
            <h4>Features</h4>
            <ul>
              <li>Link Shortening</li>
              <li>Branded Links</li>
              <li>Analytics</li>
            </ul>
          </div>

          <div className="footer-column">
            <h4>Resources</h4>
            <ul>
              <li>Blog</li>
              <li>Developers</li>
              <li>Support</li>
            </ul>
          </div>

          <div className="footer-column">
            <h4>Company</h4>
            <ul>
              <li>About</li>
              <li>Our Team</li>
              <li>Careers</li>
              <li>Contact</li>
            </ul>
          </div>
        </div>

        <div className="footer-icons">
          <a href="#"><img src={Facebok} alt="Facebook" /></a>
          <a href="#"><img src={Twitter} alt="Twitter" /></a>
          <a href="#"><img src={Pinterest} alt="Pinterest" /></a>
          <a href="#"><img src={Instagram} alt="Instagram" /></a>
        </div>
      </div>
    </footer>
  );
}
