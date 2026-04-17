import { useState, useEffect, useRef } from "react";
// import { fetchJobs, searchJobs } from "../api/api"; // Commented for demo

// --- PREFILLED DEMO DATA ---
const MOCK_JOBS = [
  { profile: "Senior Frontend Architect", desc: "Leading the development of next-gen interfaces using React and WebGL. Focus on performance and accessibility.", exp: 5, techs: ["React", "TypeScript", "WebGL", "Tailwind"] },
  { profile: "AI Research Engineer", desc: "Implementing LLM pipelines and optimizing inference for real-time applications in the automotive industry.", exp: 3, techs: ["Python", "PyTorch", "LLM", "CUDA"] },
  { profile: "UI/UX Product Designer", desc: "Creating immersive spatial designs for AR/VR platforms. Deep understanding of human-centered design required.", exp: 2, techs: ["Figma", "Spline", "Three.js", "Design Systems"] },
  { profile: "Cloud Infrastructure Lead", desc: "Scaling global microservices architecture. Automation-first mindset with focus on security.", exp: 7, techs: ["AWS", "Kubernetes", "Terraform", "Go"] },
  { profile: "Backend Systems Developer", desc: "Building high-throughput financial transaction systems with micro-second latency requirements.", exp: 4, techs: ["Java", "Spring Boot", "Kafka", "PostgreSQL"] },
  { profile: "Cybersecurity Analyst", desc: "Proactive threat hunting and security auditing for decentralized finance protocols.", exp: 2, techs: ["Rust", "Solidity", "Security Auditing", "Linux"] },
  { profile: "Full Stack Developer", desc: "Developing end-to-end features for a high-growth SaaS platform in the healthcare space.", exp: 3, techs: ["Next.js", "Node.js", "Prisma", "GraphQL"] },
  { profile: "Data Scientist", desc: "Unlocking insights from massive datasets to drive product strategy and user retention.", exp: 3, techs: ["R", "Python", "Snowflake", "Tableau"] },
];

const Feed = () => {
  const [jobs, setJobs] = useState(MOCK_JOBS); // Defaulting to mock data for demo
  const [searchText, setSearchText] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const inputRef = useRef(null);
  const jobsPerPage = 6;

  // Simulate API load
  const loadJobs = async () => {
    // const res = await fetchJobs();
    // setJobs(res.data);
    setJobs(MOCK_JOBS); 
    setCurrentPage(1);
  };

  const handleSearch = async () => {
    const term = searchText.toLowerCase();
    if (term.trim()) {
      // Local filtering for demo purposes
      const filtered = MOCK_JOBS.filter(job => 
        job.profile.toLowerCase().includes(term) || 
        job.techs.some(t => t.toLowerCase().includes(term))
      );
      setJobs(filtered);
      setCurrentPage(1);
    } else {
      loadJobs();
    }
  };

  useEffect(() => {
    if (inputRef.current) inputRef.current.focus();
    // In a real app, you might check URL params here for search results
  }, []);

  const totalPages = Math.ceil(jobs.length / jobsPerPage);
  const startIndex = (currentPage - 1) * jobsPerPage;
  const currentJobs = jobs.slice(startIndex, startIndex + jobsPerPage);

  return (
    <div style={styles.page}>
      {/* Background elements to match Home page */}
      <div style={styles.bgGlow} />

      <div className="max-w-6xl w-full mx-auto relative z-10 px-4">
        <header className="mb-12 text-center">
          <h2 style={styles.heading}>Available <span style={styles.accent}>Opportunities</span></h2>
          <p style={styles.subtext}>Explore the latest roles in high-tech and creative industries.</p>
        </header>

        {/* Futuristic Search Bar */}
        <div style={styles.searchContainer}>
          <div style={styles.searchWrapper}>
            <input
              ref={inputRef}
              type="text"
              placeholder="Filter by title, technology, or keywords..."
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSearch()}
              style={styles.searchInput}
            />
            <button onClick={handleSearch} style={styles.searchBtn}>
              Analyze Market
            </button>
          </div>
        </div>

        {/* Job Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {currentJobs.length > 0 ? (
            currentJobs.map((job, index) => (
              <div key={index} style={styles.card}>
                <div style={styles.cardHeader}>
                  <h3 style={styles.jobTitle}>{job.profile}</h3>
                  <div style={styles.statusDot} />
                </div>
                
                <p style={styles.jobDesc}>{job.desc}</p>
                
                <div style={styles.expBox}>
                  <span style={styles.expLabel}>EXPERIENCE</span>
                  <span style={styles.expValue}>
                    {job.exp === 0 ? "Entry Level" : `${job.exp}+ Years`}
                  </span>
                </div>

                <div className="flex flex-wrap gap-2 mt-auto">
                  {job.techs.map((tech, i) => (
                    <span key={i} style={styles.tag}>
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))
          ) : (
            <div className="col-span-full text-center py-20">
              <p style={{color: 'rgba(255,255,255,0.5)'}}>No matching roles found in the current database.</p>
            </div>
          )}
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div style={styles.pagination}>
            <button 
              onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              style={{...styles.pageBtn, opacity: currentPage === 1 ? 0.3 : 1}}
            >
              ← Prev
            </button>
            
            {[...Array(totalPages)].map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentPage(i + 1)}
                style={{
                  ...styles.pageBtn,
                  ...(currentPage === i + 1 ? styles.pageBtnActive : {})
                }}
              >
                {i + 1}
              </button>
            ))}

            <button 
              onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
              style={{...styles.pageBtn, opacity: currentPage === totalPages ? 0.3 : 1}}
            >
              Next →
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

const styles = {
  page: {
    backgroundColor: "#050505",
    color: "#fff",
    minHeight: "100vh",
    paddingTop: "120px",
    paddingBottom: "60px",
    position: "relative",
    fontFamily: "'Inter', sans-serif",
    overflowX: "hidden",
  },
  bgGlow: {
    position: "absolute",
    top: "0",
    left: "50%",
    transform: "translateX(-50%)",
    width: "100vw",
    height: "600px",
    background: "radial-gradient(circle at 50% 0%, rgba(88, 166, 255, 0.1) 0%, transparent 70%)",
    zIndex: 0,
  },
  heading: {
    fontSize: "3rem",
    fontWeight: "800",
    letterSpacing: "-0.04em",
    marginBottom: "12px",
  },
  accent: {
    background: "linear-gradient(90deg, #58a6ff, #bc85ff)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
  },
  subtext: {
    color: "rgba(255,255,255,0.5)",
    fontSize: "1.1rem",
  },
  searchContainer: {
    maxWidth: "700px",
    margin: "0 auto 60px",
  },
  searchWrapper: {
    display: "flex",
    background: "rgba(255,255,255,0.03)",
    border: "1px solid rgba(255,255,255,0.1)",
    borderRadius: "16px",
    padding: "6px",
    backdropFilter: "blur(10px)",
  },
  searchInput: {
    flex: 1,
    background: "transparent",
    border: "none",
    outline: "none",
    color: "#fff",
    padding: "12px 20px",
    fontSize: "1rem",
  },
  searchBtn: {
    background: "#fff",
    color: "#000",
    padding: "0 24px",
    borderRadius: "12px",
    fontWeight: "600",
    cursor: "pointer",
  },
  card: {
    background: "rgba(255,255,255,0.02)",
    border: "1px solid rgba(255,255,255,0.08)",
    borderRadius: "24px",
    padding: "28px",
    display: "flex",
    flexDirection: "column",
    transition: "all 0.3s ease",
    cursor: "default",
    backdropFilter: "blur(5px)",
  },
  cardHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: "16px",
  },
  jobTitle: {
    fontSize: "1.25rem",
    fontWeight: "700",
    color: "#fff",
    lineHeight: "1.3",
  },
  statusDot: {
    width: "8px",
    height: "8px",
    borderRadius: "50%",
    background: "#58a6ff",
    boxShadow: "0 0 10px #58a6ff",
    marginTop: "8px",
  },
  jobDesc: {
    color: "rgba(255,255,255,0.6)",
    fontSize: "0.95rem",
    lineHeight: "1.6",
    marginBottom: "20px",
    display: "-webkit-box",
    WebkitLineClamp: "3",
    WebkitBoxOrient: "vertical",
    overflow: "hidden",
  },
  expBox: {
    background: "rgba(255,255,255,0.03)",
    padding: "12px 16px",
    borderRadius: "12px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "20px",
  },
  expLabel: {
    fontSize: "0.7rem",
    fontWeight: "800",
    color: "rgba(255,255,255,0.3)",
    letterSpacing: "0.1em",
  },
  expValue: {
    fontSize: "0.85rem",
    fontWeight: "600",
    color: "#58a6ff",
  },
  tag: {
    background: "rgba(88, 166, 255, 0.1)",
    color: "#58a6ff",
    fontSize: "0.75rem",
    fontWeight: "600",
    padding: "4px 12px",
    borderRadius: "100px",
    border: "1px solid rgba(88, 166, 255, 0.2)",
  },
  pagination: {
    display: "flex",
    justifyContent: "center",
    gap: "8px",
    marginTop: "60px",
  },
  pageBtn: {
    background: "rgba(255,255,255,0.05)",
    border: "1px solid rgba(255,255,255,0.1)",
    color: "#fff",
    padding: "8px 16px",
    borderRadius: "8px",
    cursor: "pointer",
    transition: "0.2s",
  },
  pageBtnActive: {
    background: "#fff",
    color: "#000",
    borderColor: "#fff",
  }
};

export default Feed;