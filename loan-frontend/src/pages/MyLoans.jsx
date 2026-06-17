
import { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import { getLoans } from "../api/loan";

export default function MyLoans() {
  const user = JSON.parse(localStorage.getItem("user"));

  if (!user) return <Navigate to="/login" />;

  const [loans, setLoans] = useState([]);

  useEffect(() => {
    fetchLoans();
  }, []);

  const fetchLoans = async () => {
    try {
      const data = await getLoans(user.id);
      setLoans(data);
    } catch (err) {
      console.error(err);
    }
  };

  // ✅ status color
  const getStatusClass = (status) => {
    if (status === "approved") return "badge bg-success";
    if (status === "pending") return "badge bg-warning text-dark";
    if (status === "rejected") return "badge bg-danger";
    return "badge bg-secondary";
  };

    return (
        <div className="container mt-4 mb-4 my-loan-page">

            {/* ✅ Page Header */}
            <div className="card shadow-sm mb-3 w-100 my-loans-header">
                <div className="card-body p-0 d-flex justify-content-between align-items-center">
                    <h4 className="mb-0">My Loans</h4>
                    <span className="badge bg-primary">
                        Total: {loans.length}
                    </span>
                </div>
            </div>

            {/* ✅ Table Card */}
            <div className="card shadow-sm w-100">
                <div className="card-body p-0">

                    <div className="table-responsive">
                        <table className="table table-striped table-hover mb-0 align-middle text-center">

                            <thead className="table-dark">
                                <tr>
                                    <th>Loan ID</th>
                                    <th>Type</th>
                                    <th>Amount</th>
                                    <th>Tenure</th>
                                    <th>Disbursement</th>
                                    <th>Status</th>
                                    <th>Document</th>
                                </tr>
                            </thead>

                            <tbody>

                                {loans.length === 0 ? (
                                    <tr>
                                        <td colSpan="7" className="text-muted py-4">
                                            🚫 No loans found
                                        </td>
                                    </tr>
                                ) : (
                                    loans.map((loan) => (
                                        <tr key={loan.id}>

                                            <td>
                                                <strong>{loan.loan_id}</strong>
                                            </td>

                                            <td className="text-capitalize">
                                                {loan.loan_type}
                                            </td>

                                            <td className="fw-bold text-success">
                                                ₹{loan.amount}
                                            </td>

                                            <td>
                                                {loan.tenure} {loan.tenure_type}
                                            </td>

                                            <td>
                                                {new Date(loan.disbursement_date).toLocaleDateString()}
                                            </td>

                                            {/* ✅ Status */}
                                            <td>
                                                <span className={`badge rounded-pill ${getStatusClass(loan.status)}`}>
                                                    {loan.status}
                                                </span>
                                            </td>

                                            {/* ✅ Document */}
                                            <td>
                                                {loan.document ? (
                                                    <a
                                                        href={`http://localhost:5000/uploads/${loan.document}`}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        className="btn btn-sm btn-outline-primary"
                                                    >
                                                        View
                                                    </a>
                                                ) : (
                                                    <span className="text-muted small">No file</span>
                                                )}
                                            </td>

                                        </tr>
                                    ))
                                )}

                            </tbody>

                        </table>
                    </div>

                </div>
            </div>

        </div>
    );

}
