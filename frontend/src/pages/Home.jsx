import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const FILTERS = ["All", "Remote", "Full-time", "Engineering", "Design", "Marketing"];

const FEATURED_JOBS = [
  { id: 1, logo: "G", bg: "rgba(66, 133, 244, 0.1)", color: "#4285F4", title: "Product Designer", company: "Google · Mountain View", tag: "New", tagClass: "tag-new" },
  { id: 2, logo: "N", bg: "rgba(229, 9, 20, 0.1)", color: "#E50914", title: "Backend Engineer", company: "Netflix · Remote", tag: "Remote", tagClass: "tag-remote" },
  { id: 3, logo: "S", bg: "rgba(99, 91, 255, 0.1)", color: "#635BFF", title: "Data Analyst", company: "Stripe · New York", tag: "Full-time", tagClass: "tag-full" },
  { id: 4, logo: "A", bg: "rgba(255, 90, 95, 0.1)", color: "#FF5A5F", title: "ML Engineer", company: "Airbnb · San Francisco", tag: "Remote", tagClass: "tag-remote" },
];

const TAG_STYLES = {
  "tag-new": { background: "rgba(59, 109, 17, 0.1)", color: "#74c43d" },
  "tag-remote": { background: "rgba(24, 95, 165, 0.1)", color: "#58a6ff" },
  "tag-full": { background: "rgba(83, 74, 183, 0.1)", color: "#9d94ff" },
};

const Home = () => {
  const [activeFilter, setActiveFilter] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate();

  const handleSearch = () => {
    if (searchQuery.trim()) {
      navigate(`/employee/feed?q=${encodeURIComponent(searchQuery)}`);
    } else {
      navigate("/employee/feed");
    }
  };

  return (
    <div style={styles.page}>
      {/* Animated Background Orbs */}
      <div style={styles.bgGlow1} />
      <div style={styles.bgGlow2} />

      <div style={styles.outer}>
        {/* ── Left Section ── */}
        <div style={styles.left}>
          <div style={styles.badge}>
            <span style={styles.badgeDot} />
            <span style={{ opacity: 0.9 }}>12,000+ new jobs this week</span>
          </div>

          <h1 style={styles.h1}>
            Elevate your <span style={styles.h1Accent}>career</span><br />
            with precision.
          </h1>

          <p style={styles.subtitle}>
            The next generation of talent acquisition. Connect with industry leaders 
            through a curated, high-velocity job ecosystem.
          </p>

          {/* Search Box */}
          <div style={styles.searchBox}>
            <div style={styles.searchInner}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.5)" strokeWidth="2" strokeLinecap="round">
                <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
              <input
                type="text"
                placeholder="Search roles, skills, or companies..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSearch()}
                style={styles.searchInput}
              />
              <button onClick={handleSearch} style={styles.searchBtn}>
                Find Jobs
              </button>
            </div>
          </div>

          {/* Filter Pills */}
          <div style={styles.pillRow}>
            {FILTERS.map((f) => (
              <button
                key={f}
                onClick={() => setActiveFilter(f)}
                style={{
                  ...styles.pill,
                  ...(activeFilter === f ? styles.pillActive : {}),
                }}
              >
                {f}
              </button>
            ))}
          </div>

          {/* Stats */}
          <div style={styles.stats}>
            {[
              { num: "48K", lbl: "Listings" },
              { num: "9.2K", lbl: "Partners" },
              { num: "200K", lbl: "Placed" },
            ].map((s, i) => (
              <div key={s.lbl} style={styles.stat}>
                <span style={styles.statNum}>{s.num}</span>
                <span style={styles.statLbl}>{s.lbl}</span>
              </div>
            ))}
          </div>
        </div>

        {/* ── Right Section ── */}
        <div style={styles.right}>
          <div style={styles.card}>
            <div style={styles.cardHeader}>
              <p style={styles.cardTitle}>Featured Roles</p>
              <div style={styles.pulse} />
            </div>

            {FEATURED_JOBS.map((job) => (
              <div key={job.id} style={styles.jobItem} className="job-item-hover">
                <div style={{ ...styles.jobLogo, background: job.bg, color: job.color }}>
                  {job.logo}
                </div>
                <div style={styles.jobInfo}>
                  <p style={styles.jobTitle}>{job.title}</p>
                  <p style={styles.jobCompany}>{job.company}</p>
                </div>
                <span style={{ ...styles.jobTag, ...TAG_STYLES[job.tagClass] }}>
                  {job.tag}
                </span>
              </div>
            ))}

            <Link to="/employee/feed" style={{ textDecoration: 'none' }}>
              <button style={styles.viewAllBtn}>Explore All Opportunities</button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

const styles = {
  page: {
    backgroundColor: "#050505", // Deep Dark Mode
    color: "#fff",
    minHeight: "100vh",
    fontFamily: "'Inter', sans-serif",
    padding: "60px 48px",
    position: "relative",
    overflow: "hidden",
  },
  bgGlow1: {
    position: "absolute",
    top: "-10%",
    right: "0%",
    width: "500px",
    height: "500px",
    background: "radial-gradient(circle, rgba(24, 95, 165, 0.15) 0%, transparent 70%)",
    zIndex: 0,
  },
  bgGlow2: {
    position: "absolute",
    bottom: "10%",
    left: "10%",
    width: "400px",
    height: "400px",
    background: "radial-gradient(circle, rgba(99, 91, 255, 0.1) 0%, transparent 70%)",
    zIndex: 0,
  },
  outer: {
    display: "flex",
    gap: 80,
    alignItems: "center",
    maxWidth: 1200,
    margin: "0 auto",
    position: "relative",
    zIndex: 1,
  },
  left: { flex: 1.2 },
  
  badge: {
    display: "inline-flex",
    alignItems: "center",
    gap: 8,
    background: "rgba(255,255,255,0.05)",
    border: "1px solid rgba(255,255,255,0.1)",
    backdropFilter: "blur(10px)",
    color: "#fff",
    fontSize: 12,
    fontWeight: 500,
    padding: "6px 14px",
    borderRadius: 100,
    marginBottom: 32,
  },
  badgeDot: {
    width: 6,
    height: 6,
    borderRadius: "50%",
    background: "#58a6ff",
    boxShadow: "0 0 10px #58a6ff",
  },
  h1: {
    fontSize: 56,
    fontWeight: 800,
    lineHeight: 1.1,
    letterSpacing: "-0.03em",
    marginBottom: 24,
  },
  h1Accent: {
    background: "linear-gradient(90deg, #58a6ff, #bc85ff)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
  },
  subtitle: {
    fontSize: 18,
    color: "rgba(255,255,255,0.6)",
    lineHeight: 1.6,
    marginBottom: 40,
    maxWidth: 500,
  },
  searchBox: {
    background: "linear-gradient(135deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.03) 100%)",
    padding: 1,
    borderRadius: 16,
    marginBottom: 24,
    maxWidth: 500,
    boxShadow: "0 10px 30px rgba(0,0,0,0.3)",
  },
  searchInner: {
    background: "#0a0a0a",
    borderRadius: 15,
    display: "flex",
    alignItems: "center",
    padding: "8px 8px 8px 16px",
    gap: 12,
  },
  searchInput: {
    background: "transparent",
    border: "none",
    outline: "none",
    color: "#fff",
    flex: 1,
    fontSize: 15,
  },
  searchBtn: {
    background: "#fff",
    color: "#000",
    border: "none",
    padding: "10px 20px",
    borderRadius: 10,
    fontWeight: 600,
    cursor: "pointer",
    transition: "transform 0.2s",
  },
  pillRow: { display: "flex", gap: 10, flexWrap: "wrap", marginBottom: 48 },
  pill: {
    background: "rgba(255,255,255,0.03)",
    border: "1px solid rgba(255,255,255,0.1)",
    color: "rgba(255,255,255,0.7)",
    padding: "6px 16px",
    borderRadius: 100,
    fontSize: 13,
    cursor: "pointer",
    transition: "all 0.3s",
  },
  pillActive: {
    background: "#fff",
    color: "#000",
    borderColor: "#fff",
  },
  stats: { display: "flex", gap: 40 },
  stat: { display: "flex", flexDirection: "column" },
  statNum: { fontSize: 28, fontWeight: 700, color: "#fff" },
  statLbl: { fontSize: 12, color: "rgba(255,255,255,0.4)", textTransform: "uppercase", letterSpacing: 1 },

  /* Right Side Card */
  right: { flex: 0.8 },
  card: {
    background: "rgba(255,255,255,0.02)",
    backdropFilter: "blur(20px)",
    border: "1px solid rgba(255,255,255,0.08)",
    borderRadius: 24,
    padding: 24,
    boxShadow: "0 20px 40px rgba(0,0,0,0.4)",
  },
  cardHeader: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 },
  cardTitle: { fontSize: 12, fontWeight: 700, color: "rgba(255,255,255,0.5)", textTransform: "uppercase", letterSpacing: 1.5 },
  pulse: { width: 8, height: 8, borderRadius: "50%", background: "#58a6ff", boxShadow: "0 0 12px #58a6ff" },
  jobItem: {
    display: "flex",
    alignItems: "center",
    gap: 16,
    padding: "16px 0",
    borderBottom: "1px solid rgba(255,255,255,0.05)",
    transition: "transform 0.2s",
    cursor: "pointer",
  },
  jobLogo: {
    width: 44,
    height: 44,
    borderRadius: 12,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: 18,
    fontWeight: 700,
  },
  jobInfo: { flex: 1 },
  jobTitle: { fontSize: 15, fontWeight: 600, color: "#fff", marginBottom: 2 },
  jobCompany: { fontSize: 13, color: "rgba(255,255,255,0.5)" },
  jobTag: { fontSize: 10, fontWeight: 700, padding: "4px 10px", borderRadius: 100, textTransform: "uppercase" },
  viewAllBtn: {
    width: "100%",
    marginTop: 20,
    background: "rgba(255,255,255,0.05)",
    border: "1px solid rgba(255,255,255,0.1)",
    color: "#fff",
    padding: "12px",
    borderRadius: 12,
    fontWeight: 600,
    cursor: "pointer",
    transition: "all 0.2s",
  }
};

export default Home;