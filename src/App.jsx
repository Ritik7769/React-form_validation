import { useState } from "react";

function App() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: ""
  });

  const [errors, setErrors] = useState({});

  // 1️⃣ Input change handler
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // 2️⃣ Validation logic
  const validate = () => {
    let newErrors = {};

    if (!formData.name.trim())
      newErrors.name = "Full name is required";

    if (!formData.email)
      newErrors.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(formData.email))
      newErrors.email = "Enter a valid email";

    if (!formData.password)
      newErrors.password = "Password is required";
    else if (formData.password.length < 6)
      newErrors.password = "Minimum 6 characters";

    if (formData.confirmPassword !== formData.password)
      newErrors.confirmPassword = "Password does not match";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // 3️⃣ Submit handler
  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      alert("Form submitted successfully ✅");
      setFormData({
        name: "",
        email: "",
        password: "",
        confirmPassword: ""
      });
      setErrors({});
    }
  };

  return (
    <div className="page">
      <div className="card">
        <h2>Create Account</h2>
        <p className="subtitle">Sign up to continue</p>

        <form onSubmit={handleSubmit}>
          <div className="field">
            <input
              type="text"
              name="name"
              placeholder="Full Name"
              value={formData.name}
              onChange={handleChange}
            />
            {errors.name && <span>{errors.name}</span>}
          </div>

          <div className="field">
            <input
              type="text"
              name="email"
              placeholder="Email Address"
              value={formData.email}
              onChange={handleChange}
            />
            {errors.email && <span>{errors.email}</span>}
          </div>

          <div className="field">
            <input
              type="password"
              name="password"
              placeholder="Password"
              value={formData.password}
              onChange={handleChange}
            />
            {errors.password && <span>{errors.password}</span>}
          </div>

          <div className="field">
            <input
              type="password"
              name="confirmPassword"
              placeholder="Confirm Password"
              value={formData.confirmPassword}
              onChange={handleChange}
            />
            {errors.confirmPassword && <span>{errors.confirmPassword}</span>}
          </div>

          <button type="submit">Create Account</button>
        </form>

        <p className="footer">
          Already have an account? <b>Login</b>
        </p>
      </div>
    </div>
  );
}

export default App;
