import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../services/api";

function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
    language: "English",
    level: "A1"
  });

  const [error, setError] = useState("");

  const validate = () => {
    if (!form.username || !form.email || !form.password) {
      return "Заполните все поля";
    }

    if (form.username.trim().length < 2) {
      return "Имя должно содержать минимум 2 символа";
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      return "Введите корректный email";
    }

    if (form.password.length < 6) {
      return "Пароль должен быть не меньше 6 символов";
    }

    return "";
  };

  const handleChange = (e) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    const validationError = validate();
    if (validationError) {
      setError(validationError);
      return;
    }

    try {
      const res = await api.post("/auth/register", form);
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));
      navigate("/profile");
    } catch (err) {
      setError(err.response?.data?.message || "Ошибка регистрации");
    }
  };

  return (
    <section className="page form-layout">
      <div className="form-wrapper">
        <div className="panel form-card">
          <div className="form-card__header">
            <h1 className="form-card__title">Регистрация</h1>
            <p className="form-card__subtitle">
              Создайте аккаунт и начните изучать язык в удобном формате.
            </p>
          </div>

          <form className="form" onSubmit={handleSubmit}>
            <div className="field">
              <label htmlFor="username">Ваше имя</label>
              <input
                id="username"
                className="input"
                type="text"
                name="username"
                placeholder="Введите имя"
                value={form.username}
                onChange={handleChange}
              />
            </div>

            <div className="field">
              <label htmlFor="email">Email</label>
              <input
                id="email"
                className="input"
                type="email"
                name="email"
                placeholder="Введите email"
                value={form.email}
                onChange={handleChange}
              />
            </div>

            <div className="field">
              <label htmlFor="password">Пароль</label>
              <input
                id="password"
                className="input"
                type="password"
                name="password"
                placeholder="Введите пароль"
                value={form.password}
                onChange={handleChange}
              />
            </div>

            <div className="form-grid">
              <div className="field">
                <label htmlFor="language">Язык</label>
                <select
                  id="language"
                  className="select"
                  name="language"
                  value={form.language}
                  onChange={handleChange}
                >
                  <option value="English">English</option>
                  <option value="German">German</option>
                  <option value="Spanish">Spanish</option>
                </select>
              </div>

              <div className="field">
                <label htmlFor="level">Уровень</label>
                <select
                  id="level"
                  className="select"
                  name="level"
                  value={form.level}
                  onChange={handleChange}
                >
                  <option value="A1">A1</option>
                  <option value="A2">A2</option>
                  <option value="B1">B1</option>
                  <option value="B2">B2</option>
                  <option value="C1">C1</option>
                </select>
              </div>
            </div>

            {error && <div className="error">{error}</div>}

            <div className="form-actions">
              <button type="submit" className="btn btn--primary">
                Зарегистрироваться
              </button>
            </div>
          </form>

          <div className="form-footer">
            Уже есть аккаунт? <Link to="/login">Войти</Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Register;
