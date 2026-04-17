import { useState } from "react";
// import { createJobPost } from "../api/api"; // Uncomment for production
import { useNavigate } from "react-router-dom";

const CreatePost = () => {
  const [form, setForm] = useState({
    profile: "",
    desc: "",
    exp: "",
    techs: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    const { profile, desc, exp, techs } = form;

    if (!profile.trim() || !desc.trim() || !exp.trim() || !techs.trim()) {
      return alert("System Error: All data fields are mandatory.");
    }

    const experience = parseInt(exp);
    if (isNaN(experience) || experience < 0) {
      return alert("Invalid Input: Experience must be a positive integer.");
    }

    setIsSubmitting(true);

    const newJob = {
      profile: profile.trim(),
      desc: desc.trim(),
      exp: experience,
      techs: techs.split(",").map((t) => t.trim()).filter(Boolean),
    };

    try {
      // await createJobPost(newJob); // Actual API call
      console.log("Transmitting data to server...", newJob);
      
      // Simulate network delay
      setTimeout(() => {
        navigate("/employee/feed");
      }, 1500);
    } catch (err) {
      alert("Transmission failed.");
      setIsSubmitting(false);
    }
  };

  return (
    <div style={styles.page}>
      {/* Background Orbs */}
      <div style={styles.bgGlowPurple} />
      <div style={styles.bgGlowBlue} />

      <div style={styles.container}>
        <div style={styles.formCard}>
          {/* Form Header */}
          <div style={styles.header}>
            <div style={styles.headerLine} />
            <h2 style={styles.title}>Deploy New <span style={styles.accent}>Job Node</span></h2>
            <p style={styles.subtitle}>Fill in the parameters to broadcast your opening.</p>
          </div>

          <div style={styles.grid}>
            {/* Job Title */}
            <div style={styles.inputGroup}>
              <label style={styles.label}>POSITION TITLE</label>
              <input
                type="text"
                name="profile"
                placeholder="e.g. Lead Systems Architect"
                onChange={handleChange}
                style={styles.input}
              />
            </div>

            {/* Experience */}
            <div style={styles.inputGroup}>
              <label style={styles.label}>EXP LEVEL (YEARS)</label>
              <input
                type="number"
                name="exp"
                min="0"
                placeholder="0"
                onChange={handleChange}
                style={styles.input}
              />
            </div>

            {/* Description */}
            <div style={{ ...styles.inputGroup, gridColumn: "span 2" }}>
              <label style={styles.label}>MISSION DESCRIPTION</label>
              <textarea
                name="desc"
                rows="4"
                placeholder="Describe the scope of the role..."
                onChange={handleChange}
                style={{ ...styles.input, ...styles.textarea }}
              />
            </div>

            {/* Technologies */}
            <div style={{ ...styles.inputGroup, gridColumn: "span 2" }}>
              <label style={styles.label}>REQUIRED STACK (COMMA SEPARATED)</label>
              <input
                type="text"
                name="techs"
                placeholder="React, AWS, Node.js..."
                onChange={handleChange}
                style={styles.input}
              />
            </div>
          </div>

          {/* Action Button */}
          <div style={styles.footer}>
            <button 
              onClick={handleSubmit} 
              style={{
                ...styles.submitBtn,
                opacity: isSubmitting ? 0.7 : 1,
                cursor: isSubmitting ? "not-allowed" : "pointer"
              }}
              disabled={isSubmitting}
            >
              {isSubmitting ? "TRANSMITTING..." : "BROADCAST POST"}
            </button>
            <button onClick={() => navigate(-1)} style={styles.cancelBtn}>
              CANCEL
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

const styles = {
  page: {
    backgroundColor: "#050505",
    minHeight: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "100px 20px 40px",
    position: "relative",
    color: "#fff",
    fontFamily: "'Inter', sans-serif",
    overflow: "hidden",
  },
  bgGlowPurple: {
    position: "absolute",
    top: "20%",
    left: "10%",
    width: "400px",
    height: "400px",
    background: "radial-gradient(circle, rgba(188, 133, 255, 0.08) 0%, transparent 70%)",
    zIndex: 0,
  },
  bgGlowBlue: {
    position: "absolute",
    bottom: "10%",
    right: "10%",
    width: "500px",
    height: "500px",
    background: "radial-gradient(circle, rgba(88, 166, 255, 0.08) 0%, transparent 70%)",
    zIndex: 0,
  },
  container: {
    width: "100%",
    maxWidth: "800px",
    zIndex: 1,
  },
  formCard: {
    background: "rgba(255, 255, 255, 0.02)",
    backdropFilter: "blur(20px)",
    border: "1px solid rgba(255, 255, 255, 0.08)",
    borderRadius: "24px",
    padding: "40px",
    boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.5)",
  },
  header: {
    marginBottom: "32px",
  },
  headerLine: {
    width: "40px",
    height: "4px",
    background: "#58a6ff",
    borderRadius: "2px",
    marginBottom: "16px",
    boxShadow: "0 0 10px #58a6ff",
  },
  title: {
    fontSize: "28px",
    fontWeight: "800",
    letterSpacing: "-0.02em",
    marginBottom: "8px",
  },
  accent: {
    background: "linear-gradient(90deg, #58a6ff, #bc85ff)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
  },
  subtitle: {
    color: "rgba(255, 255, 255, 0.5)",
    fontSize: "14px",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "24px",
  },
  inputGroup: {
    display: "flex",
    flexDirection: "column",
    gap: "8px",
  },
  label: {
    fontSize: "11px",
    fontWeight: "700",
    color: "rgba(255, 255, 255, 0.4)",
    letterSpacing: "0.1em",
  },
  input: {
    background: "rgba(255, 255, 255, 0.03)",
    border: "1px solid rgba(255, 255, 255, 0.1)",
    borderRadius: "12px",
    padding: "12px 16px",
    color: "#fff",
    fontSize: "15px",
    outline: "none",
    transition: "all 0.2s",
  },
  textarea: {
    resize: "none",
  },
  footer: {
    marginTop: "40px",
    display: "flex",
    flexDirection: "column",
    gap: "12px",
  },
  submitBtn: {
    background: "#fff",
    color: "#000",
    border: "none",
    padding: "16px",
    borderRadius: "12px",
    fontWeight: "700",
    fontSize: "14px",
    letterSpacing: "0.05em",
    transition: "transform 0.2s, background 0.2s",
  },
  cancelBtn: {
    background: "transparent",
    color: "rgba(255, 255, 255, 0.4)",
    border: "none",
    fontSize: "12px",
    fontWeight: "600",
    cursor: "pointer",
    padding: "8px",
    transition: "color 0.2s",
  },
};

export default CreatePost;