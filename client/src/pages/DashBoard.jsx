import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios.js";
import { useAuth } from "../context/AuthContext.jsx";

const formatCurrency = (amount) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0
  }).format(amount || 0);

const DashBoard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchDashboardSummary = async () => {
      try {
        const token = localStorage.getItem("crmToken");
        const response = await api.get("/dashboard/summary", {
          headers: { Authorization: `Bearer ${token}` }
        });
        setSummary(response.data.summary);
      } catch (requestError) {
        setError(
          requestError.response?.data?.message ||
            "Could not load dashboard data. Please try again."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardSummary();
  }, []);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <main className="dashboard-page">
      <header className="dashboard-header">
        <div className="brand-row">
          <span className="brand-mark">N</span>
          <span>Northstar CRM</span>
        </div>
        <div className="dashboard-account">
          <span className="dashboard-user-name">{user.name}</span>
          <button className="quiet-button" onClick={handleLogout}>
            Sign out
          </button>
        </div>
      </header>

      <section className="dashboard-content">
        <div className="dashboard-heading">
          <div>
            <p className="eyebrow">YOUR WORKSPACE</p>
            <h1>Good morning, {user.name.split(" ")[0]}.</h1>
            <p className="description">Here’s a quick look at your sales activity.</p>
          </div>
          <span className="dashboard-date">
            {new Intl.DateTimeFormat("en", {
              month: "long",
              day: "numeric",
              year: "numeric"
            }).format(new Date())}
          </span>
        </div>

        {loading && <p className="dashboard-message">Loading your dashboard…</p>}
        {error && <p className="form-error" role="alert">{error}</p>}

        {!loading && !error && summary && (
          <>
            <section className="summary-grid" aria-label="Sales summary">
              <article className="summary-card">
                <span className="summary-icon leads-icon">L</span>
                <p>Total leads</p>
                <strong>{summary.totalLeads}</strong>
                <span className="summary-note">Your leads</span>
              </article>
              <article className="summary-card">
                <span className="summary-icon customers-icon">C</span>
                <p>Customers</p>
                <strong>{summary.totalCustomers}</strong>
                <span className="summary-note">Customer accounts</span>
              </article>
              <article className="summary-card">
                <span className="summary-icon deals-icon">D</span>
                <p>Open deals</p>
                <strong>{summary.openDeals}</strong>
                <span className="summary-note">Deals still in progress</span>
              </article>
              <article className="summary-card">
                <span className="summary-icon revenue-icon">$</span>
                <p>Won revenue</p>
                <strong>{formatCurrency(summary.wonRevenue)}</strong>
                <span className="summary-note">Revenue from won deals</span>
              </article>
            </section>

            <section className="pipeline-card">
              <div className="pipeline-heading">
                <div>
                  <p className="eyebrow">DEAL PROGRESS</p>
                  <h2>Sales pipeline</h2>
                </div>
                <span className="pipeline-total">
                  {summary.totalDeals} total {summary.totalDeals === 1 ? "deal" : "deals"}
                </span>
              </div>

              {summary.totalDeals === 0 ? (
                <p className="dashboard-empty">
                  Your pipeline is empty. Deals will appear here as they are added.
                </p>
              ) : (
                <div className="pipeline-list">
                  {summary.pipeline.map((stage) => (
                    <div className="pipeline-row" key={stage.name}>
                      <span className="pipeline-stage-name">{stage.name}</span>
                      <div
                        className="pipeline-track"
                        role="img"
                        aria-label={`${stage.count} deals in ${stage.name}`}
                      >
                        <span
                          className={`pipeline-bar stage-${stage.name.toLowerCase()}`}
                          style={{ width: `${stage.percentage}%` }}
                        />
                      </div>
                      <span className="pipeline-count">{stage.count}</span>
                    </div>
                  ))}
                </div>
              )}
            </section>
          </>
        )}
      </section>
    </main>
  );
};

export default DashBoard;
