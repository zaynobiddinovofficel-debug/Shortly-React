import heroImg from "../assets/working_with_computer-hero.svg";
import heroBottomBg from "../assets/hero-bg.svg";

export default function Hero() {
  return (
    <section className="hero-section">
      <div className="hero-top">
        <div className="hero-text">
          <h1>
            More than just <br /> shorter links
          </h1>
          <p>
            Build your brand’s recognition and get detailed <br /> insights on
            how your links are performing.
          </p>
          <button className="hero-btn">Get Started</button>
        </div>
        <div className="hero-image">
          <img src={heroImg} alt="Hero Illustration" />
        </div>
      </div>

      <div className="hero-bottom">
        <img src={heroBottomBg} alt="Background" className="hero-bottom-bg" />
        <div className="hero-shortener">
          <input type="text" placeholder="Shorten a link here..." />
          <button className="shorten-btn">Shorten It!</button>
        </div>
      </div>
    </section>
  );
}
