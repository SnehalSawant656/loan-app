import { useNavigate, Navigate, useLocation } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import { FaHome, FaFileAlt, FaCreditCard, FaChartBar, FaCog, FaFileInvoiceDollar, FaCheckCircle, FaClock, FaTimesCircle } from "react-icons/fa";


function Dashboard() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));
  const location = useLocation();

  // ✅ protected route
  if (!user) {
    return <Navigate to="/login" />;
  }

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <div className="dashboard">

      {/* HEADER */}
          <header className="dashboard-header">
              <h2>🏦 Digital Loan App</h2>

              <div>
                  <span style={{ marginRight: "10px" }}>
                      Hi, {user.name}
                  </span>
                  <button onClick={handleLogout} className="logout-btn">
                      Logout
                  </button>
              </div>
          </header>

      {/* MAIN CONTENT */}
      <div className="dashboard-content">

        {/* LEFT MENU */}
        <aside className="sidebar">
          <ul>

            <li
              className={location.pathname === "/dashboard" ? "active" : ""}
              onClick={() => navigate("/dashboard")}
            >
              <FaHome /> <span>Dashboard</span>
            </li>

            <li
              className={location.pathname === "/apply-loan" ? "active" : ""}
              onClick={() => navigate("/apply-loan")}
            >
              <FaCreditCard /> <span>Apply Loan</span>
            </li>

            <li
              className={location.pathname === "/my-loans" ? "active" : ""}
              onClick={() => navigate("/my-loans")}
            >
              <FaFileAlt /> <span>My Loans</span>
            </li>

            <li
              className={location.pathname === "/reports" ? "active" : ""}
              onClick={() => navigate("/reports")}
            >
              <FaChartBar /> <span>Reports</span>
            </li>

            <li
              className={location.pathname === "/settings" ? "active" : ""}
              onClick={() => navigate("/settings")}
            >
              <FaCog /> <span>Settings</span>
            </li>

          </ul>
        </aside>

        {/* RIGHT CONTENT */}
        <main className="main-content">
          <div className="dashboard-loan-banner">

            <div className="loan-banner">
              <div className="banner-text">
                <h4>Need a new loan?</h4>
                <p>Apply online in less than 2 minutes.</p>
              </div>

              <div className="banner-action">
                <button onClick={() => navigate("/apply-loan")}>
                  Apply for Loan
                </button>
              </div>
            </div>

          </div>
          <div className="cards mt-0">

            <div className="card">
              <p className="dashboard-card-count">4</p>
              <h4><FaFileInvoiceDollar style={{ color: "rgb(31, 152, 239)" }} /> Total Loans</h4>
            </div>

            <div className="card">
              <p className="dashboard-card-count">1</p>
              <h4><FaCheckCircle style={{ color: "green" }} /> Approved</h4>
            </div>

            <div className="card">
              <p className="dashboard-card-count">2</p>
              <h4><FaClock style={{ color: "#ef6f1f" }} /> Pending</h4>
            </div>
            <div className="card">
              <p className="dashboard-card-count">1</p>
              <h4><FaTimesCircle style={{ color: "red" }} /> Rejected</h4>
            </div>

          </div>
          <div className="dashboard-tables">

            <div className="table-section">
              <h3>Recent Applications</h3>
              <table>
                <thead>
                  <tr>
                    <th>Id</th>
                    <th>Type</th>
                    <th>Amount</th>
                    <th>Apply Date</th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>

                <tbody>
                  <tr>
                    <td>LN1001</td>
                    <td>Personal</td>
                    <td>₹50,000</td>
                    <td>01 Jun 2026</td>
                    <td><span className="status pending">Pending</span></td>
                    <td>
                      <span
                        className="view-link"
                        onClick={() => navigate("/loan-details/1")}
                      >
                        View Details
                      </span>
                    </td>
                  </tr>
                  <tr>
                    <td>LN1002</td>
                    <td>Home</td>
                    <td>₹1,00,000</td>
                    <td>28 May 2026</td>
                    <td><span className="status approved">Approved</span></td>
                    <td>
                      <span
                        className="view-link"
                        onClick={() => navigate("/loan-details/1")}
                      >
                        View Details
                      </span>
                    </td>
                  </tr>
                  <tr>
                    <td>LN1003</td>
                    <td>Car</td>
                    <td>₹5,00,000</td>
                    <td>20 May 2026</td>
                    <td><span className="status rejected">Rejected</span></td>
                    <td>
                      <span
                        className="view-link"
                        onClick={() => navigate("/loan-details/1")}
                      >
                        View Details
                      </span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="table-section">
              <h3>Upcoming EMI / Active Loans</h3>
              <table className="bordered-table">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Type</th>
                    <th>Outstanding</th>
                    <th>Due Date</th>
                    <th>Amount</th>
                    <th>Status</th>
                  </tr>
                </thead>

                <tbody>
                  <tr>
                    <td>LN1002</td>
                    <td>Home</td>
                    <td>₹80,000</td>  
                    <td>10 Jul 2026</td>
                    <td>₹20,000</td>
                    <td><span className="status pending">Due</span></td>
                  </tr>
                  <tr>
                    <td>LN1004</td>
                    <td>Personal</td>
                    <td>₹30,000</td>  
                    <td>15 Jun 2026</td>
                    <td>₹10,000</td>
                    <td><span className="status approved">Paid</span></td>
                  </tr>

                </tbody>
              </table>
            </div>

          </div>
          

        </main>
      </div>
    </div>
  );
}

export default Dashboard;