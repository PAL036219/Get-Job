import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import logo from "/logo.png";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav style={{
      ...styles.nav,
      ...(scrolled ? styles.navScrolled : {})
    }}>
      <div style={styles.container}>
        {/* Logo Section */}
        <Link to="/" style={styles.logoLink}>
          <div style={styles.logoWrapper}>
            <img src={logo} alt="Logo" style={styles.logoImg} />
            <div style={styles.logoGlow} />
          </div>
          <span style={styles.logoText}>
            JOB<span style={styles.logoAccent}>PORTAL</span>
          </span>
        </Link>

        {/* Navigation Links */}
        <div style={styles.navLinks}>
          <Link to="/employee/feed" style={styles.link} className="nav-link-hover">
            <span style={styles.linkIcon}>◈</span> FEED
          </Link>
          <Link to="/employer/create-job-post" style={styles.ctaLink}>
            POST A JOB
          </Link>
        </div>
      </div>
      
      {/* Dynamic Progress Line (Visual Only) */}
      {scrolled && <div style={styles.scrollIndicator} />}
    </nav>
  );
};

const styles = {
  nav: {
    position: "fixed",
    top: "0",
    left: "0",
    width: "100%",
    zIndex: 100,
    transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
    padding: "20px 0",
    background: "transparent",
  },
  navScrolled: {
    padding: "12px 0",
    background: "rgba(5, 5, 5, 0.8)",
    backdropFilter: "blur(12px)",
    borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
  },
  container: {
    maxWidth: "1200px",
    margin: "0 auto",
    padding: "0 48px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  logoLink: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    textDecoration: "none",
  },
  logoWrapper: {
    position: "relative",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  logoImg: {
    width: "32px",
    height: "32px",
    zIndex: 2,
    filter: "brightness(1.2)",
  },
  logoGlow: {
    position: "absolute",
    width: "20px",
    height: "20px",
    background: "#58a6ff",
    filter: "blur(15px)",
    opacity: 0.6,
    zIndex: 1,
  },
  logoText: {
    fontSize: "18px",
    fontWeight: "900",
    letterSpacing: "0.1em",
    color: "#fff",
    fontFamily: "'Inter', sans-serif",
  },
  logoAccent: {
    color: "#58a6ff",
    fontWeight: "300",
  },
  navLinks: {
    display: "flex",
    alignItems: "center",
    gap: "32px",
  },
  link: {
    fontSize: "12px",
    fontWeight: "700",
    color: "rgba(255, 255, 255, 0.7)",
    textDecoration: "none",
    letterSpacing: "0.1em",
    transition: "color 0.3s",
    display: "flex",
    alignItems: "center",
    gap: "6px",
  },
  linkIcon: {
    fontSize: "10px",
    color: "#58a6ff",
  },
  ctaLink: {
    fontSize: "12px",
    fontWeight: "800",
    color: "#000",
    background: "#fff",
    padding: "8px 20px",
    borderRadius: "8px",
    textDecoration: "none",
    letterSpacing: "0.05em",
    transition: "all 0.3s",
    boxShadow: "0 4px 15px rgba(255, 255, 255, 0.2)",
  },
  scrollIndicator: {
    position: "absolute",
    bottom: "0",
    left: "0",
    height: "1px",
    width: "100%",
    background: "linear-gradient(90deg, transparent, #58a6ff, transparent)",
    opacity: 0.5,
  }
};

export default Navbar;