import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../services/api";

function Profile() {
  const navigate = useNavigate();

  const [user, setUser] = useState(null);
  const [progress, setProgress] = useState([]);
  const [message, setMessage] = useState("");

  const [profileForm, setProfileForm] = useState({
    username: "",
    language: "English",
    level: "A1",
    bio: ""
  });

  const [avatarFile, setAvatarFile] = useState(null);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const token = localStorage.getItem("token");
        const storedUser = JSON.parse(localStorage.getItem("user") || "null");

        const userRes = await api.get("/auth/me", {
          headers: {
            Authorization: `Bearer ${token}`
          }
        });

        setUser(userRes.data);
        setProfileForm({
          username: userRes.data.username || "",
          language: userRes.data.language || "English",
          level: userRes.data.level || "A1",
          bio: userRes.data.bio || ""
        });

        if (storedUser?.id) {
          const progressRes = await api.get(`/progress/${storedUser.id}`);
          setProgress(progressRes.data);
        }
      } catch {
        setMessage("Ошибка загрузки профиля");
      }
    };

    fetchProfile();
  }, []);

  const handleProfileChange = (e) => {
    setProfileForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleProfileSave = async (e) => {
    e.preventDefault();
    if (!user?._id) return;

    try {
      const res = await api.put(`/profile/${user._id}`, profileForm);
      const updated = { ...user, ...res.data.user };
      setUser(updated);
      localStorage.setItem("user", JSON.stringify(res.data.user));
      setMessage("Профиль обновлён");
    } catch {
      setMessage("Не удалось обновить профиль");
    }
  };

  const handleAvatarUpload = async (e) => {
    e.preventDefault();

    if (!avatarFile || !user?._id) {
      setMessage("Выберите файл");
      return;
    }

    try {
      const formData = new FormData();
      formData.append("avatar", avatarFile);

      const res = await api.post(`/profile/${user._id}/avatar`, formData, {
        headers: {
          "Content-Type": "multipart/form-data"
        }
      });

      const updatedUser = { ...user, avatar: res.data.avatar };
      setUser(updatedUser);

      const storedUser = JSON.parse(localStorage.getItem("user") || "null");
      localStorage.setItem(
        "user",
        JSON.stringify({
          ...storedUser,
          avatar: res.data.avatar
        })
      );

      setMessage("Аватар обновлён");
      window.location.reload();
    } catch {
      setMessage("Не удалось загрузить аватар");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/");
    window.location.reload();
  };

  if (!user) {
    return (
      <section className="page">
        <div className="panel stub-card">
          <h2>Загрузка</h2>
          <p>Загружаем данные профиля...</p>
        </div>
      </section>
    );
  }

  const initial = user.username ? user.username.charAt(0).toUpperCase() : "U";
  const completedLessons = progress.filter((item) => item.completed).length;
  const avatarUrl = user.avatar ? `http://localhost:5000${user.avatar}` : "";

  return (
    <section className="page">
      {message && <div className="info">{message}</div>}

      <div className="profile">
        <div className="panel profile-card">
          {avatarUrl ? (
            <img src={avatarUrl} alt="Аватар" className="profile-avatar-image" />
          ) : (
            <div className="profile-card__avatar">{initial}</div>
          )}

          <h2 className="profile-card__name">{user.username}</h2>
          <p className="profile-card__muted">{user.email}</p>

          <div className="profile-meta">
            <div className="profile-meta__item">
              <span className="profile-meta__label">Изучаемый язык</span>
              <strong>{user.language}</strong>
            </div>

            <div className="profile-meta__item">
              <span className="profile-meta__label">Уровень</span>
              <strong>{user.level}</strong>
            </div>

            <div className="profile-meta__item">
              <span className="profile-meta__label">Пройдено уроков</span>
              <strong>{completedLessons}</strong>
            </div>
          </div>

          <form className="form" onSubmit={handleAvatarUpload}>
            <div className="field">
              <label htmlFor="avatar">Загрузить аватар</label>
              <input
                id="avatar"
                className="input"
                type="file"
                accept="image/*"
                onChange={(e) => setAvatarFile(e.target.files[0])}
              />
            </div>

            <button type="submit" className="btn btn--secondary">
              Сохранить аватар
            </button>
          </form>

          <button
            type="button"
            className="btn btn--logout profile-logout-btn"
            onClick={handleLogout}
          >
            Выйти из аккаунта
          </button>
        </div>

        <div className="profile-main">
          <div className="panel stub-card">
            <h2>Редактирование профиля</h2>

            <form className="form" onSubmit={handleProfileSave}>
              <div className="field">
                <label>Имя</label>
                <input
                  className="input"
                  name="username"
                  value={profileForm.username}
                  onChange={handleProfileChange}
                />
              </div>

              <div className="form-grid">
                <div className="field">
                  <label>Язык</label>
                  <select
                    className="select"
                    name="language"
                    value={profileForm.language}
                    onChange={handleProfileChange}
                  >
                    <option value="English">English</option>
                    <option value="German">German</option>
                    <option value="Spanish">Spanish</option>
                  </select>
                </div>

                <div className="field">
                  <label>Уровень</label>
                  <select
                    className="select"
                    name="level"
                    value={profileForm.level}
                    onChange={handleProfileChange}
                  >
                    <option value="A1">A1</option>
                    <option value="A2">A2</option>
                    <option value="B1">B1</option>
                    <option value="B2">B2</option>
                    <option value="C1">C1</option>
                  </select>
                </div>
              </div>

              <div className="field">
                <label>О себе</label>
                <textarea
                  className="textarea"
                  name="bio"
                  placeholder="Напишите немного о себе"
                  value={profileForm.bio}
                  onChange={handleProfileChange}
                />
              </div>

              <button type="submit" className="btn btn--primary">
                Сохранить профиль
              </button>
            </form>
          </div>

          <div className="panel stub-card">
            <h2>Быстрые переходы</h2>
            <p>Откройте нужный раздел платформы.</p>

            <div className="list-links">
              <Link to="/lessons" className="btn btn--primary">Уроки</Link>
              <Link to="/favorites" className="btn btn--secondary">Избранное</Link>
              <Link to="/progress" className="btn btn--secondary">Прогресс</Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Profile;