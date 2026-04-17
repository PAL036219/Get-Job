import { FaLinkedin, FaGithub, FaGlobe } from "react-icons/fa";

const Footer = () => (
  <footer style={styles.footer}>
    {/* Top Border Glow Line */}
    <div style={styles.glowLine} />

    <div style={styles.container}>
      {/* Copyright Section */}
      <div style={styles.copyright}>
        <span style={styles.systemText}>SYSTEM READY // </span>
        <span style={styles.date}>© {new Date().getFullYear()}</span>
        <a
          href="https://abhipotfolios.netlify.app/"
          target="_blank"
          rel="noopener noreferrer"
          style={styles.link}
        >
          ABHISHEK.OS
        </a>
      </div>

      {/* Social Nodes */}
      <div style={styles.socialGroup}>
        <a
          href="https://www.linkedin.com/in/abhishek-a9934225b/"
          target="_blank"
          rel="noopener noreferrer"
          style={styles.iconLink}
          className="social-icon"
        >
          <FaLinkedin size={18} />
        </a>
        <a
          href="https://github.com/PAL036219"
          target="_blank"
          rel="noopener noreferrer"
          style={styles.iconLink}
          className="social-icon"
        >
          <FaGithub size={18} />
        </a>
        <a
          href="https://abhipotfolios.netlify.app/"
          target="_blank"
          rel="noopener noreferrer"
          style={styles.iconLink}
          className="social-icon"
        >
          <FaGlobe size={18} />
        </a>
      </div>
    </div>
  </footer>
);

const styles = {
  footer: {
    backgroundColor: "#050505",
    padding: "24px 0",
    position: "relative",
    borderTop: "1px solid rgba(255, 255, 255, 0.05)",
    overflow: "hidden",
  },
  glowLine: {
    position: "absolute",
    top: 0,
    left: "50%",
    transform: "translateX(-50%)",
    width: "30%",
    height: "1px",
    background: "linear-gradient(90deg, transparent, #58a6ff, transparent)",
    boxShadow: "0 0 15px #58a6ff",
  },
  container: {
    maxWidth: "1200px",
    margin: "0 auto",
    padding: "0 48px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    flexWrap: "wrap",
    gap: "16px",
  },
  copyright: {
    fontSize: "12px",
    letterSpacing: "0.05em",
    color: "rgba(255, 255, 255, 0.4)",
    fontWeight: "500",
  },
  systemText: {
    color: "#58a6ff",
    fontWeight: "700",
    fontSize: "10px",
  },
  date: {
    marginRight: "6px",
  },
  link: {
    color: "#fff",
    textDecoration: "none",
    fontWeight: "700",
    marginLeft: "4px",
    transition: "color 0.2s",
    borderBottom: "1px solid rgba(255,255,255,0.1)",
  },
  socialGroup: {
    display: "flex",
    gap: "20px",
    alignItems: "center",
  },
  iconLink: {
    color: "rgba(255, 255, 255, 0.4)",
    transition: "all 0.3s ease",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    textDecoration: "none",
  },
};

// CSS-in-JS doesn't support hover easily, but in your CSS file:
/*
  .social-icon:hover {
    color: #fff !important;
    transform: translateY(-2px);
    filter: drop-shadow(0 0 8px #58a6ff);
  }
*/

export default Footer;