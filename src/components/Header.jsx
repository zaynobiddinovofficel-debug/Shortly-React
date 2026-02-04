import logo from "../assets/Shortly-header.svg";

export default function Header() {
  return (
    <header className="header-section">
      <nav className="header-nav">
        <div className="logo">
          <img src={logo} alt="Shortly Logo" />
        </div>
        <ul className="nav-links">
          <li><a href="#">Features</a></li>
          <li><a href="#">Pricing</a></li>
          <li><a href="#">Resources</a></li>
        </ul>
        <div className="auth-buttons">
          <a href="#" className="login">Login</a>
          <a href="#"><button className="signup">Sign Up</button></a>
        </div>
      </nav>
    </header>
  );
}
