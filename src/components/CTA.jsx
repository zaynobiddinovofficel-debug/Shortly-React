import CTA from "../assets/CTA.svg";

export default function Cta() {
  return (
    <section className="cta-section">
      <img src={CTA} alt="CTA background" className="cta-bg" />
      <div className="cta-content">
        <h2>Boost your links today</h2>
        <button className="cta-btn">Get Started</button>
      </div>
    </section>
  );
}
