import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { registerUser } from "../api/auth";

const initialForm = {
  fullName: "",
  email: "",
  password: "",
  confirmPassword: ""
};

const validateRegisterForm = (values) => {
  const errors = {};

  if (!values.fullName.trim()) errors.fullName = "Full name is required.";

  if (!values.email.trim()) {
    errors.email = "Email is required.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
    errors.email = "Enter a valid email address.";
  }

  if (!values.password) {
    errors.password = "Password is required.";
  } else if (values.password.length < 6) {
    errors.password = "Password must be at least 6 characters long.";
  }

  if (!values.confirmPassword) {
    errors.confirmPassword = "Please confirm your password.";
  } else if (values.password !== values.confirmPassword) {
    errors.confirmPassword = "Passwords do not match.";
  }

  return errors;
};

function Register() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | loading | success | error
  const [error, setError] = useState("");
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((prev) => ({
      ...prev,
      [name]: value
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: undefined
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const validation = validateRegisterForm(form);

    if (Object.keys(validation).length > 0) {
      setErrors(validation);
      setError("Please fix validation errors.");
      setStatus("error");
      return;
    }

    try {
      setStatus("loading");
      setError("");

      const response = await registerUser(form);
 
      setUser({
        fullName: response.user.fullName,
        email: response.user.email
      });


      setStatus("success");
      setForm(initialForm);
      setTimeout(() => {
        navigate("/login");
      }, 5000);



    } catch (err) {
      setError(err.message || "Registration failed");
      setStatus("error");
    }
  };

  return (
    <section className="auth-card">
      <div className="auth-card__header">
        <p className="eyebrow">Register</p>
        <h1>Create a new account</h1>
        <p className="subtext">
          Start your digital loan journey with a secure profile.
        </p>
      </div>

      <form className="auth-form" onSubmit={handleSubmit} noValidate>

       <div className="row">
              <div className="col-md-12">
                <label className="form-label">Full name</label>
                <input
                    className="form-control"
                    name="fullName"
                    value={form.fullName}
                    onChange={handleChange}
                    placeholder="Jane Doe"
                    aria-invalid={!!errors.fullName}
                  />
                   {errors.fullName && (
                      <span className="field-error">{errors.fullName}</span>
                    )}
              </div>  
              <div className="col-md-12">
                <label className="form-label">Email address</label>
                <input
                    className="form-control"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="jane@example.com"
                    aria-invalid={!!errors.email}
                  />
                   {errors.email && (
                      <span className="field-error">{errors.email}</span>
                    )}
              </div>
              <div className="col-md-12">
                <label className="form-label">Password</label>
                <input
                    className="form-control"
                    name="password"
                    type="password"
                    value={form.password}
                    onChange={handleChange}
                    placeholder="At least 6 characters"
                    aria-invalid={!!errors.password}
                  />
                  {errors.password && (
                    <span className="field-error">{errors.password}</span>
                  )}
              </div>
              <div className="col-md-12">
                <label className="form-label">Confirm password</label>
                <input
                    className="form-control"
                    name="confirmPassword"
                    type="password"
                    value={form.confirmPassword}
                    onChange={handleChange}
                    placeholder="Confirm your password"
                    aria-invalid={!!errors.confirmPassword}
                  />
                  {errors.confirmPassword && (
                    <span className="field-error">
                      {errors.confirmPassword}
                    </span>
                  )}
              </div>  
          <div className="col-md-12">

            <button className="primary-button" type="submit" disabled={status === "loading"}>
              {status === "loading" ? "Registering..." : "Register account"}
            </button>

          </div>
       </div>

       
        

        {/* Success Message */}
        {status === "success" && user && (
          <p className="success-message">
            Welcome, {user.fullName}! Your account is ready.
          </p>
        )}

        {/* Error Message */}
        {status === "error" && error && (
          <p className="error-message">{error}</p>
        )}
      </form>

      <div className="auth-card__footer">
        <span>Already have an account?</span>
        <Link className="link-button" to="/login">
          Sign in
        </Link>
      </div>
    </section>
  );
}

export default Register;