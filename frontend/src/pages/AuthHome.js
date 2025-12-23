import { Link } from "react-router-dom";
import "./login.css";

function AuthHome() {
  const cardStyle = {
    width: "100%",
    maxWidth: "420px",
    background: "rgba(255, 255, 255, 0.97)",
    padding: "42px",
    borderRadius: "18px",
    boxShadow: "0 35px 70px rgba(0, 0, 0, 0.35)",
    textAlign: "center",
  };

  const primaryBtn = {
    width: "100%",
    padding: "14px",
    background: "linear-gradient(135deg, #eab308, #facc15)",
    border: "none",
    borderRadius: "10px",
    fontSize: "16px",
    fontWeight: "600",
    color: "#1f2937",
    cursor: "pointer",
    transition: "transform 0.2s ease, box-shadow 0.2s ease",
  };

  const secondaryBtn = {
    ...primaryBtn,
    background: "linear-gradient(135deg, #e5e7eb, #d1d5db)",
    color: "#1f2937",
  };

  const dividerStyle = {
    display: "flex",
    alignItems: "center",
    margin: "22px 0",
    color: "#9ca3af",
    fontSize: "13px",
  };

  const lineStyle = {
    flex: 1,
    height: "1px",
    background: "#e5e7eb",
  };

  return (
    <div className="login-wrapper">
      <div className="login-left">
        <h1>Gold Price Tracker</h1>
        <p className="tagline">
          Track live gold prices, market trends, and insights with a secure
          full-stack platform.
        </p>
        <div className="price-box">
          <span>Live Gold Price</span>
          <h2>₹6,245 / gram</h2>
          <p className="up">▲ 1.2% today</p>
        </div>
        <div className="features">
          <div className="feature">
            <span>📈</span>
            <p>Real-time updates</p>
          </div>
          <div className="feature">
            <span>🔒</span>
            <p>Secure authentication</p>
          </div>
          <div className="feature">
            <span>📊</span>
            <p>Historical trends</p>
          </div>
        </div>
      </div>

      <div className="login-right">
        <div style={cardStyle}>
          <h2 style={{ marginBottom: "6px" }}>Welcome</h2>
          <p className="subtitle">
            Login or create an account to continue
          </p>
          <Link to="/login" style={{ textDecoration: "none" }}>
            <button style={primaryBtn}>Login</button>
          </Link>
          <div style={dividerStyle}>
            <div style={lineStyle} />
            <span style={{ padding: "0 10px" }}>OR</span>
            <div style={lineStyle} />
          </div>
          <Link to="/register" style={{ textDecoration: "none" }}>
            <button style={secondaryBtn}>Create Account</button>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default AuthHome;