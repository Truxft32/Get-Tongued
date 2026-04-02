import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

function Header() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");
  const [user, setUser] = useState(null);

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user") || "null");
    setUser(storedUser);
  }, []);

  const avatarUrl = user?.avatar
    ? `http://localhost:5000${user.avatar}`
    : "";

  return (
    <header className="site-header">
      <div className="site-header__inner">
        <Link to="/" className="brand">
          <div className="brand__mark">GT</div>
          <div className="brand__text">
            <span className="brand__title">GetTongued</span>
            <span className="brand__subtitle">language learning platform</span>
          </div>
        </Link>

        <nav className="nav">
          <Link to="/" className="nav__link">Главная</Link>
          <Link to="/lessons" className="nav__link">Уроки</Link>
          <Link to="/favorites" className="nav__link">Избранное</Link>
          <Link to="/progress" className="nav__link">Прогресс</Link>

          {token ? (
            <Link to="/profile" className="header-avatar-link" title="Профиль">
              {avatarUrl ? (
                <img
                  src={avatarUrl}
                  alt="Аватар"
                  className="header-avatar-image"
                />
              ) : (
                <div className="header-avatar-fallback">
                  {user?.username?.charAt(0)?.toUpperCase() || "U"}
                </div>
              )}
            </Link>
          ) : (
            <>
              <Link to="/login" className="nav__action nav__action--ghost">Вход</Link>
              <Link to="/register" className="nav__action nav__action--primary">Регистрация</Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}

export default Header;