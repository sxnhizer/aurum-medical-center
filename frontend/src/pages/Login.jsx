import { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [error, setError] = useState("");

  const login = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const res = await axios.post("http://127.0.0.1:8000/admin/login", form);

      localStorage.setItem("admin", JSON.stringify(res.data.admin));
      navigate("/patients");
    } catch (err) {
      setError("Неверная почта или пароль");
    }
  };

  return (
    <div className="login-page">
      <form className="login-card" onSubmit={login}>
        <h1>Aurum Medical Center</h1>
        <p>Вход в административную систему</p>

        {error && <div className="error">{error}</div>}

        <input
          type="email"
          placeholder="Почта администратора"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          required
        />

        <input
          type="password"
          placeholder="Пароль"
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
          required
        />

        <button type="submit">Войти</button>

        <Link to="/forgot-password" className="forgot-link">
          Забыли пароль?
        </Link>
      </form>
    </div>
  );
}