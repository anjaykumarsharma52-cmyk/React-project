import React from "react";

function App() {

  const navbarStyle = {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "15px 40px",
    backgroundColor: "#1f2937",
    color: "white"
  };

  const linkStyle = {
    color: "white",
    textDecoration: "none",
    margin: "0 15px"
  };

  const welcomeStyle = {
    textAlign: "center",
    padding: "80px 20px",
    background: "linear-gradient(to right, #3b82f6, #06b6d4)",
    color: "white"
  };

  const featureSection = {
    display: "flex",
    justifyContent: "center",
    gap: "20px",
    padding: "50px 20px",
    flexWrap: "wrap"
  };

  const cardStyle = {
    backgroundColor: "white",
    padding: "25px",
    width: "250px",
    textAlign: "center",
    borderRadius: "10px",
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)"
  };

  return (
    <div style={{fontFamily: "Arial, sans-serif", backgroundColor: "#f3f4f6"}}>

      {/* Navbar */}
      <header style={navbarStyle}>
        <h2>APNA HOME</h2>

        <nav>
          <a href="#" style={linkStyle}>Home</a>
          <a href="#" style={linkStyle}>About</a>
          <a href="#" style={linkStyle}>Contact</a>
        </nav>
      </header>

      {/* Welcome Section */}
      <section style={welcomeStyle}>
        <h1>Welcome to APNA HOME 👋</h1>
        <p>Your smart solution for home management services.</p>
      </section>

      {/* Main Features */}
      <section style={featureSection}>
        <div style={cardStyle}>
          <h3>Services</h3>
          <p>Access and manage all home services easily.</p>
        </div>

        <div style={cardStyle}>
          <h3>Notifications</h3>
          <p>Stay updated with latest announcements.</p>
        </div>

        <div style={cardStyle}>
          <h3>Settings</h3>
          <p>Customize your preferences and profile.</p>
        </div>
      </section>

    </div>
  );
}

export default App;