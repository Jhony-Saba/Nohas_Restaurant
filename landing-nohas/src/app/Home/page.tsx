import "./home.module.css";
import{features,menuHighlights} from "./home-data"

export default function HomePage() {
  return (
    <main className="home-page">

      {/* HERO SECTION */}
      <section className="hero-section">
        <div className="hero-overlay">
          <div className="hero-content">
            <span className="hero-welcome">
              Welcome to
            </span>

            <h1>Noha’s Kitchen</h1>

            <span className="hero-slogan">
              Homemade With Love
            </span>

            <p>
              Authentic Lebanese homemade dishes,
              <br />
              prepared with love in Bziza, Koura.
            </p>

            <a href="/Menu" className="btn btn-primary">
              Explore Our Menu <span>→</span>
            </a>
          </div>
        </div>
      </section>

      {/* OUR STORY SECTION */}
      <section className="story-section" id="story">
        <div className="story-image">
        <img
  src="https://receptibalkana.net/wp-content/uploads/2025/05/FB_IMG_1746738698586.jpg"
  alt="Fresh homemade Lebanese tabbouleh"
/>
        </div>

        <div className="story-content">
          <span className="section-label">A little about us</span>

          <h2>Our Story</h2>

          <div className="heading-line" />

          <p>
            At Noha’ Kitchen, we believe in the taste of home.
            We prepare traditional Lebanese recipes using
            fresh ingredients and time-honored methods,
            bringing the authentic flavor of our kitchen
            to your table.
          </p>

          <a href="/Story" className="btn btn-secondary">
            Learn More <span>→</span>
          </a>
        </div>

        <div className="story-decoration">
          A Taste
          <br />
          of Lebanon
          <br />
          at Your Table
          <span>♡</span>
        </div>
      </section>

      {/* FEATURED MENU SECTION */}
      <section className="menu-section" id="menu">
        <div className="section-heading">
          <span />
          <h2>Our Menu</h2>
          <span />
        </div>

        <p className="section-description">
          A selection of our homemade favorites
        </p>

        <div className="menu-grid">
          {menuHighlights.map((item) => (
            <article className="menu-card" key={item.id}>
              <div className="menu-card-image">
                <img src={item.image} alt={item.name} />
              </div>

              <div className="menu-card-content">
                <h3>{item.name}</h3>
                <p>{item.description}</p>
              </div>
            </article>
          ))}
        </div>

        <a href="/Menu" className="menu-link">
          Discover All Our Dishes →
        </a>
      </section>

      {/* WHY CHOOSE US SECTION */}
      <section className="features-section">
        <div className="section-heading">
          <span />
          <h2>Why Choose Noha’s Kitchen?</h2>
          <span />
        </div>

        <div className="features-grid">
          {features.map((feature) => (
            <div className="feature-item" key={feature.title}>
              <div className="feature-icon">
                {feature.icon}
              </div>

              <h3>{feature.title}</h3>
              <p>{feature.subtitle}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ORDER CTA SECTION */}
      <section className="order-section">
        <div className="order-content">
          <span className="order-decoration">✦ ───── ✦</span>

          <h2>Order Now!</h2>

          <p>
            Enjoy our homemade dishes, wherever you are.
          </p>

          <a href="/Contact" className="btn btn-primary">
            Contact Us <span>→</span>
          </a>
        </div>
      </section>

    </main>
  );
}