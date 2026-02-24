import { useState } from "react";
import Alert from "@mui/material/Alert";
import CheckIcon from "@mui/icons-material/Check";

export default function Form() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);
  const [value, setValue] = useState([]);
  const validateEmail = (email) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  const validate = () => {
    let newErrors = {};
    if (!form.name.trim()) {
      newErrors.name = "name is required";
    }
    if (!form.email) {
      newErrors.email = "email is required";
    } else if (!validateEmail(form.email)) {
      newErrors.email = "email is required";
    }
    if (!form.password) {
      newErrors.password = "password is required";
    } else if (form.password.length < 6) {
      newErrors.password = "password is required";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      setSuccess(true);
    }
    setValue(form);
    setForm({
      name: "",
      email: "",
      password: "",
    });
  };

  console.log(value);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const isValid =
    form.name.trim !== "" &&
    validateEmail(form.email) &&
    form.password.length >= 6;

  return (
    <div>
      {success && (
        <Alert icon={<CheckIcon fontSize="inherit" />} severity="success">
          Here is a gentle confirmation that your action was successful.
        </Alert>
      )}
      ;<h1>Form validation</h1>
      <div style={{ width: "300px", margin: "50px, auto" }}>
        <form onSubmit={handleSubmit}>
          <div style={{ margin: "11%" }}>
            <label>Name:</label>
            <input
              style={{ padding: "2%", border: "1px solid black" }}
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
            />
            {errors.name && <p style={{ color: "red" }}>{errors.name}</p>}
          </div>
          <div style={{ margin: "11%" }}>
            <label>Email:</label>
            <input
              style={{ padding: "2%", border: "1px solid black" }}
              type="text"
              name="email"
              value={form.email}
              onChange={handleChange}
            />
            {errors.email && <p style={{ color: "red" }}>{errors.email}</p>}
          </div>
          <div style={{ margin: "5%" }}>
            <label>Password:</label>
            <input
              style={{ padding: "2%", border: "1px solid black" }}
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
            />
            {errors.password && (
              <p style={{ color: "red" }}>{errors.password}</p>
            )}
          </div>
          <button
            style={{ padding: "5%", margin: "5%", width: "100%" }}
            type="submit"
            disabled={!isValid}
          >
            Submit
          </button>
        </form>

        {value && (
          <div style={{ marginTop: "20px" }}>
            <h3>Submitted Data:</h3>
            <p>
              <strong>Name:</strong> {value.name}
            </p>
            <p>
              <strong>Email:</strong> {value.email}
            </p>
            <p>
              <strong>Password:</strong> {value.password}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
