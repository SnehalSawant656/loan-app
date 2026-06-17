import { useState } from "react";
import { useNavigate, Navigate } from "react-router-dom";
import applyLoan from "../api/loan";


export default function ApplyLoan() {
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user"));

  if (!user) {
    return <Navigate to="/login" />;
  }


  const [form, setForm] = useState({
    loanType: "",
    amount: "",
    tenure: "",
    tenureType: "months",
    disbursementDate: "",
    document: null
  });

  const [errors, setErrors] = useState({});

  const validate = () => {
    let newErrors = {};

    // ✅ Loan Type
    if (!form.loanType) {
      newErrors.loanType = "Loan type is required";
    }

    // ✅ Amount Validation
    if (!form.amount) {
      newErrors.amount = "Amount is required";
    } else if (form.amount < 1000) {
      newErrors.amount = "Minimum loan amount is ₹1,000";
    } else if (form.amount > 5000000) {
      newErrors.amount = "Maximum loan amount is ₹50,00,000";
    }

    // ✅ Tenure Validation
    if (!form.tenure) {
      newErrors.tenure = "Tenure is required";
    } else {
      if (form.tenureType === "months") {
        if (form.tenure <= 0) {
          newErrors.tenure = "Tenure must be greater than 0";
        } else if (form.tenure > 360) {
          newErrors.tenure = "Max tenure is 360 months (30 years)";
        }
      }

      if (form.tenureType === "years") {
        if (form.tenure <= 0) {
          newErrors.tenure = "Tenure must be greater than 0";
        } else if (form.tenure > 30) {
          newErrors.tenure = "Max tenure is 30 years";
        }
      }
    }

    // ✅ Date
    if (!form.disbursementDate) {
      newErrors.disbursementDate = "Disbursement date required";
    }


    const today = new Date().toISOString().split("T")[0];

    if (form.disbursementDate < today) {
      newErrors.disbursementDate = "Date cannot be in the past";
    }


    return newErrors;
  };

  const handleChange = (e) => {
    const { name, value, files } = e.target;

    if (name === "document") {
      setForm({ ...form, document: files[0] });
    } else {
      setForm({ ...form, [name]: value });
    }

    // ✅ remove error when user types
    setErrors((prev) => ({
      ...prev,
      [name]: ""
    }));
  };


  const handleSubmit = async (e) => {
    e.preventDefault();

    const validationErrors = validate();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    try {
      const user = JSON.parse(localStorage.getItem("user"));

      const formData = new FormData();

      formData.append("userId", user.id);
      formData.append("loanType", form.loanType);
      formData.append("amount", form.amount);
      formData.append("tenure", form.tenure);
      formData.append("tenureType", form.tenureType);
      formData.append("disbursementDate", form.disbursementDate);

      if (form.document) {
        formData.append("document", form.document);
      }

      await applyLoan(formData);

      alert("✅ Loan applied successfully");

      setForm({
        loanType: "",
        amount: "",
        tenure: "",
        tenureType: "months",
        disbursementDate: "",
        document: null
      });

      setErrors({}); // ✅ clear errors

      navigate("/dashboard");

    } catch (error) {
      console.error(error);
      alert("❌ Error applying loan");
    }
  };

  return (
    <div className="apply-loan-container">

      <div className="loan-form-card">
        <h2>Apply for Loan</h2>
        <p className="subtext">
          Fill in the details to request a new loan application.
        </p>

        <form onSubmit={handleSubmit}>
          <div className="row">

            {/* Loan Type */}
            <div className="col-md-6">
              <label className="form-label">Loan Type</label>
              <select
                className="form-select"
                name="loanType"
                value={form.loanType}
                onChange={handleChange}
                required
              >
                <option value="">Select Loan Type</option>
                <option value="personal">Personal</option>
                <option value="home">Home</option>
                <option value="vehicle">Vehicle</option>
                <option value="education">Education</option>
                <option value="business">Business</option>
              </select>

              {errors.loanType && (
                <small className="text-danger">{errors.loanType}</small>
              )}

            </div>

            {/* Loan Amount */}
            <div className="col-md-6">
              <label className="form-label">Loan Amount (₹)</label>

              <input
                type="number"
                className="form-control"
                name="amount"
                value={form.amount}
                onChange={handleChange}
                min="1000"
                max="5000000"
                required
              />


              {errors.amount && (
                <small className="text-danger">{errors.amount}</small>
              )}

            </div>

            {/* Loan Tenure */}
            <div className="col-md-6">
              <label className="form-label">Loan Tenure</label>

              <input
                type="number"
                className="form-control"
                name="tenure"
                value={form.tenure}
                onChange={handleChange}
                min="1"
                max={form.tenureType === "months" ? "360" : "30"}
                required
              />

              


              {errors.tenure && (
                <small className="text-danger">{errors.tenure}</small>
              )}

            </div>

            {/* Tenure Type */}
            <div className="col-md-6">
              <label className="form-label">Tenure Type</label>
              <select
                className="form-select"
                name="tenureType"
                value={form.tenureType}
                onChange={handleChange}
              >
                <option value="months">Months</option>
                <option value="years">Years</option>
              </select>

              {errors.tenureType && (
                <small className="text-danger">{errors.tenureType}</small>
              )}

            </div>

            {/* Disbursement Date */}
            <div className="col-md-6">
              <label className="form-label">Expected Disbursement Date</label>
              <input
                type="date"
                className="form-control"
                name="disbursementDate"
                value={form.disbursementDate}
                onChange={handleChange}
                required
              />

              {errors.disbursementDate && (
                <small className="text-danger">{errors.disbursementDate}</small>
              )}

            </div>

            {/* Document Upload */}
            <div className="col-md-6">
              <label className="form-label">Upload Document</label>
              <input
                type="file"
                className="form-control"
                name="document"
                onChange={handleChange}
              />
            </div>

            {/* Submit Button */}
            <div className="col-md-12">
              <button type="submit" className="primary-button">
                Submit Application
              </button>
            </div>

          </div>
        </form>
      </div>
    </div>
  );
}

