import { useState } from "react";
import axios from "axios";

export default function AuthForm() {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [error, setError] = useState("");

  function handleChange(e) {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    if (!formData.email || !formData.password) {
      setError("Заполните все поля");
      return;
    }

    try {
      const res = await axios.post("http://localhost:3001/api/auth/login", formData);
      localStorage.setItem("token", res.data.token);
      alert("Успешный вход!");
      window.location.href = "/";
    } catch (err) {
      setError(err.response?.data?.error || "Ошибка входа");
    }
  }

  return (
    <div>
      <h2>Авторизация</h2>
      {error && <p style={{ color: "red" }}>{error}</p>}
      <form onSubmit={handleSubmit}>
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
        />
        <input
          type="password"
          name="password"
          placeholder="Пароль"
          value={formData.password}
          onChange={handleChange}
        />
        <button type="submit">Войти</button>
      </form>
    </div>
  );
}