import { useEffect, useState } from "react";
import axios from "axios";
import "./dashboard.css";

function Dashboard() {
  const [price, setPrice] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      window.location.href = "/";
      return;
    }

    fetchGoldPrice(token);
  }, []);

  const fetchGoldPrice = async (token) => {
    try {
      const response = await axios.get("http://localhost:5000/api/prices",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      setPrice(response.data.price);
    } catch (err) {
      setError("Failed to fetch gold price");
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    window.location.href = "/";
  };

  const formatPrice = (value) => {
    return Number(value).toLocaleString("en-IN", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
  };

  return (
    <div className="dashboard-page">
      <header className="dashboard-header">
        <h1>Gold Price Tracker</h1>
        <button onClick={logout}>Logout</button>
      </header>

      <main className="dashboard-content">
        <section className="price-card">
          <span className="price-label">LIVE GOLD PRICE</span>

          {price !== null ? (
            <h2 className="price-value">
              <span className="currency">₹</span> {formatPrice(price)}
            </h2>
          ) : (
            <p className="loading">Fetching latest price...</p>
          )}

          {error && <p className="error">{error}</p>}
        </section>
      </main>
    </div>
  );
}

export default Dashboard;