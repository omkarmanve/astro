function Footer() {
  return (
    <footer
      style={{
        background: "#08071A",
        padding: "50px 30px",
        textAlign: "center",
        borderTop: "1px solid rgba(232,184,122,0.15)",
      }}
    >
      <h2
        style={{
          color: "#E8B87A",
          fontFamily: "'Cinzel', serif",
          marginBottom: "15px",
        }}
      >
        ✦ ASTROVEDA
      </h2>

      <p
        style={{
          color: "rgba(240,232,213,0.6)",
          maxWidth: "600px",
          margin: "auto",
          lineHeight: "1.7",
        }}
      >
        Discover your destiny with India's most trusted astrology platform.
        Ancient wisdom meets modern guidance.
      </p>

      <div
        style={{
          marginTop: "25px",
          display: "flex",
          justifyContent: "center",
          gap: "20px",
          color: "#E8B87A",
        }}
      >
        <span>Home</span>
        <span>About</span>
        <span>Services</span>
        <span>Contact</span>
      </div>

      <p
        style={{
          marginTop: "30px",
          color: "rgba(240,232,213,0.4)",
          fontSize: "13px",
        }}
      >
        © 2026 ASTROVEDA | All Rights Reserved
      </p>
    </footer>
  );
}

export default Footer;