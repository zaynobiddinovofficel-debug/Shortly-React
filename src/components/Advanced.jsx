import Shapebrn from "../assets/Shape-1.svg";
import Shapedrd from "../assets/Shape-2.svg";
import Shapefce from "../assets/Shape-3.svg";

export default function Advanced() {
  return (
    <section className="advanced-section">
      <div className="advanced-info">
        <h2>Advanced Statistics</h2>
        <p>
          Track how your links are performing across the web <br />
          <span>with our advanced statistics dashboard.</span>
        </p>
      </div>

      <div className="advanced-cards">
        <div className="card card-first">
          <div className="card-icon">
            <img src={Shapebrn} alt="Brand Recognition" />
          </div>
          <h3>Brand Recognition</h3>
          <p>
            Boost your brand recognition with each click. Generic links don’t mean a thing. 
            Branded links help instil confidence in your content.
          </p>
        </div>

        <div className="card card-second">
          <div className="card-icon">
            <img src={Shapedrd} alt="Detailed Records" />
          </div>
          <h3>Detailed Records</h3>
          <p>
            Gain insights into who is clicking your links. Knowing when and where 
            people engage with your content helps inform better decisions.
          </p>
        </div>

        <div className="card card-third">
          <div className="card-icon">
            <img src={Shapefce} alt="Fully Customizable" />
          </div>
          <h3>Fully Customizable</h3>
          <p>
            Improve brand awareness and content discoverability through 
            customizable links, supercharging audience engagement.
          </p>
        </div>
      </div>
    </section>
  );
}
