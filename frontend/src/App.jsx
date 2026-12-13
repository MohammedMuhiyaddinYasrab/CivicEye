import './App.css'

function App() {
  return (
    <div className="app">

      {/* NAVIGATION BAR */}
      <nav className="navbar">

        <h2 className="logo">CivicEye</h2>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#features">Explore Issues</a>
          <a href="#community">Community</a>
          <a href="#about">About Us</a>

          <button className="register-btn">Sign Up</button>
          <button className="login-btn">Login</button>
        </div>

      </nav>

      {/* HERO SECTION */}
      <section className="hero" id="home">

        <div className="hero-content">

          <h1>
            A Cleaner, Greener
            <br />
            & Smarter City
          </h1>

          <p className="description">
            Making our cities better starts with us. Report civic issues,
            connect with your community, and help authorities create
            cleaner, safer and smarter neighbourhoods.
          </p>

          <div className="hero-buttons">
            <button className="report-btn">
              Report an Issue
            </button>

            <button className="volunteer-btn">
              Explore Issues
            </button>
          </div>

        </div>

        {/* CITY IMAGE */}
        <div className="hero-image">

          <img
            src="https://images.unsplash.com/photo-1518005020951-eccb494ad742"
            alt="Modern green city"
          />

        </div>

      </section>

      {/* FEATURES SECTION */}
      <section className="features" id="features">

        <h2 className="section-title">
          What You Can Do With CivicEye
        </h2>

        <div className="feature-container">

          {/* CARD 1 */}
          <div className="feature-card">

            <div className="feature-icon">
              📷
            </div>

            <h3>Report Issues</h3>

            <p>
              Snap, Report and let us know about civic problems.
            </p>

          </div>

          {/* CARD 2 */}
          <div className="feature-card" id="community">

            <div className="feature-icon">
              🌱
            </div>

            <h3>Build Community</h3>

            <p>
              Connect with citizens who care about your city.
            </p>

          </div>

          {/* CARD 3 */}
          <div className="feature-card">

            <div className="feature-icon">
              📍
            </div>

            <h3>Track Progress</h3>

            <p>
              Stay updated on the status of your reported issues.
            </p>

          </div>

        </div>

      </section>

      {/* FOOTER */}
      <footer id="about">

        <p>
          © 2026 CivicEye. Building Better Communities Together.
        </p>

      </footer>

    </div>
  )
}

export default App