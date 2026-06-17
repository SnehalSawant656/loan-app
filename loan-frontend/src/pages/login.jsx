import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import InputField from "../components/InputField";
import Button from "../components/Button";
import { loginUser } from "../api/auth.js";

function Login() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    email: "",
    password: ""
  });

  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | loading | success | error
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value
    }));

    // clear field error
    setErrors((prev) => ({
      ...prev,
      [name]: ""
    }));
  };

  const validate = () => {
    let newErrors = {};

    if (!form.email) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(form.email)) {
      newErrors.email = "Invalid email format";
    }

    if (!form.password) {
      newErrors.password = "Password is required";
    } else if (form.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }

    return newErrors;
  };

  
const handleSubmit = async (e) => {
  e.preventDefault();
  console.log("✅ Form submitted");
  const validationErrors = validate();

  if (Object.keys(validationErrors).length > 0) {
    setErrors(validationErrors);
    setStatus("error");
    setMessage("Please fix validation errors");
    return;
  }

  try {
    setStatus("loading");
    setMessage("");

    // ✅ CALL BACKEND API
    const response = await loginUser(form);

    console.log("✅ Login Success:", response);

    
    setStatus("success");
    setMessage(`Welcome back, ${response.user.name}`);
    localStorage.setItem("user", JSON.stringify(response.user));

    setTimeout(() => {
      navigate("/dashboard");
    }, 1000);


  } catch (error) {
    console.error(error.message);

    setStatus("error");
    setMessage(error.message || "Login failed");
  }
};

  return (
    <section className="auth-card">
      <div className="auth-card__header">
        <p className="eyebrow">Welcome back</p>
        <h1>Sign in to your account</h1>
        <p className="subtext">Enter your credentials to access your loan dashboard securely.</p>
      </div>
      <form className="auth-form" onSubmit={handleSubmit} noValidate>
        <div className="row">

          {/* Email */}
          <div className="col-md-12">
            <label className="form-label">Email</label>
            <input
              className="form-control"
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
            />
            {errors.email && (
              <p className="field-error">{errors.email}</p>
            )}
          </div>

          {/* Password */}
          <div className="col-md-12">
            <label className="form-label">Password</label>
            <input
              className="form-control"
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
            />
            {errors.password && (
              <p className="field-error">{errors.password}</p>
            )}
          </div>

          {/* Button */}
          <div className="col-md-12">
            <Button
              text={status === "loading" ? "Logging in..." : "Login"}
              type="submit"
            />
          </div>
        </div>
      </form>


      {/* ✅ messages */}
      {status === "success" && (
        <p className="success-message">{message}</p>
      )}

      {status === "error" && message && (
        <p className="error-message">{message}</p>
      )}
      <div className="auth-card__footer">
        <span>Don&apos;t have an account?{" "}</span>
        <Link to="/register">Register</Link>
      </div>
    </section>
  );
}

export default Login;
