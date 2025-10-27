import React, { useState } from "react";
import { toast } from "react-toastify";
import axios from "axios";
import { makeMockToken, setToken, setAuthUser } from "../utils/auth";
import { useNavigate } from "react-router-dom";

export default function RegistrationForm({ onSuccess }) {
  const [form, setForm] = useState({
    name: "",
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((s) => ({ ...s, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: false }));
  };

  const labelFor = (key) => {
    switch (key) {
      case "name":
        return "name";
      case "username":
        return "Username";
      case "email":
        return "Email";
      case "password":
        return "Password";
      case "confirmPassword":
        return "Confirm password";
      default:
        return key;
    }
  };

  const validate = () => {
    const newErrors = {};
    const messages = [];

    [
      "name",
  
      "username",
      "email",
      "password",
      "confirmPassword",
    ].forEach((key) => {
      if (!form[key] || form[key].toString().trim() === "") {
        newErrors[key] = true;
        messages.push(`${labelFor(key)} is required`);
      }
    });

    if (form.email && !/^\S+@\S+\.\S+$/.test(form.email)) {
      newErrors.email = true;
      messages.push("Email is invalid");
    }

    if (form.password && form.confirmPassword && form.password !== form.confirmPassword) {
      newErrors.password = true;
      newErrors.confirmPassword = true;
      messages.push("Passwords do not match");
    }

    setErrors(newErrors);
    return { valid: Object.keys(newErrors).length === 0, messages };
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const { valid, messages } = validate();
    if (!valid) {
      toast.error(messages.join(". "));
      return;
    }

  // send to fakeapi.app
  setLoading(true);
  toast.info("Registering...", { autoClose: false, toastId: "registerLoading" });

    axios
      .post(
        "https://api.freeapi.app/api/v1/users/register",
        {
          email: form.email,
          password: form.password,
          role: "ADMIN",
          username: form.username,
        },
        {
          headers: {
            accept: "application/json",
            "content-type": "application/json",
          },
        }
      )
      .then((res) => {
        toast.dismiss("registerLoading");
        toast.success("Registration successful! You can now log in.");
        // store username if returned, otherwise use submitted username
        if (res.data && res.data.data && res.data.data.username) {
          localStorage.setItem("username", res.data.data.username);
        } else {
          localStorage.setItem("username", form.username);
        }
        // Save minimal user info locally so the demo login can authenticate against it
        try {
          const saved = {
            name: `${form.name}`,
            username: form.username,
            email: form.email,
            password: form.password,
          };
          localStorage.setItem("registeredUser", JSON.stringify(saved));
        } catch (e) {
          console.warn("Could not save registered user to localStorage", e);
        }
        setForm({
          name: "",
          username: "",
          email: "",
          password: "",
          confirmPassword: "",
        });
        setErrors({});
        // after successful registration, navigate to login and prefill username
        try { navigate('/login', { state: { username: form.username, showWelcome: true } }); } catch (e) { /* ignore */ }
      })
      .catch((err) => {
        console.error(err);
        const msg = err?.response?.data?.message || err.message || "Registration failed";
        toast.error(msg);
      })
      .finally(() => setLoading(false));
  };

  return (
    <form className="card form" onSubmit={handleSubmit} noValidate>
      <h2>Create an account</h2>

      <div className="row">
        <div className="field">
          <label htmlFor="name"> Name</label>
          <input
            id="name"
            name="name"
            value={form.name}
            onChange={handleChange}
            className={errors.name ? "input invalid" : "input"}
            placeholder="name"
          />
        </div>

        
      </div>

      <div className="field">
        <label htmlFor="username">Username</label>
        <input
          id="username"
          name="username"
          value={form.username}
          onChange={handleChange}
          className={errors.username ? "input invalid" : "input"}
          placeholder="user-name"
        />
      </div>

      <div className="field">
        <label htmlFor="email">Email</label>
        <input
          id="email"
          name="email"
          type="email"
          value={form.email}
          onChange={handleChange}
          className={errors.email ? "input invalid" : "input"}
          placeholder="@mail.com"
        />
      </div>

      <div className="row">
        <div className="field">
          <label htmlFor="password">Password</label>
          <input
            id="password"
            name="password"
            type="password"
            value={form.password}
            onChange={handleChange}
            className={errors.password ? "input invalid" : "input"}
            placeholder="••••••••"
          />
        </div>

        <div className="field">
          <label htmlFor="confirmPassword">Confirm password</label>
          <input
            id="confirmPassword"
            name="confirmPassword"
            type="password"
            value={form.confirmPassword}
            onChange={handleChange}
            className={errors.confirmPassword ? "input invalid" : "input"}
            placeholder="••••••••"
          />
        </div>
      </div>

      <div className="actions">
        <button type="submit" className="btn primary" disabled={loading}>
          {loading ? "Registering..." : "Register"}
        </button>
      </div>
    </form>
  );
}
