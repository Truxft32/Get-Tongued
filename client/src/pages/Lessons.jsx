import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";

const languages = ["All", "English", "German", "Spanish"];
const levels = ["All", "A1", "A2", "B1", "B2", "C1"];

function Lessons() {
  const [lessons, setLessons] = useState([]);
  const [language, setLanguage] = useState("All");
  const [level, setLevel] = useState("All");
  const [loading, setLoading] = useState(true);

  const fetchLessons = async () => {
    try {
      setLoading(true);
      const params = {};
      if (language !== "All") params.language = language;
      if (level !== "All") params.level = level;

      const res = await api.get("/lessons", { params });
      setLessons(res.data);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLessons();
  }, [language, level]);

  return (
    <section className="page">
      <div className="panel section-header">
        <div>
          <h1 className="page-title">Уроки</h1>
          <p className="page-subtitle">
            Выберите язык, отфильтруйте темы и откройте нужный урок.
          </p>
        </div>

        <div className="filters">
          <select
            className="select select--dark"
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
          >
            {languages.map((item) => (
              <option key={item} value={item}>
                {item === "All" ? "Все языки" : item}
              </option>
            ))}
          </select>

          <select
            className="select select--dark"
            value={level}
            onChange={(e) => setLevel(e.target.value)}
          >
            {levels.map((item) => (
              <option key={item} value={item}>
                {item === "All" ? "Все уровни" : item}
              </option>
            ))}
          </select>
        </div>
      </div>

      {loading ? (
        <div className="panel stub-card">
          <h2>Загрузка</h2>
          <p>Подгружаем список уроков...</p>
        </div>
      ) : (
        <div className="lesson-grid">
          {lessons.map((lesson) => (
            <article key={lesson._id} className="lesson-card panel">
              <div className="lesson-card__top">
                <span className="badge">{lesson.language}</span>
                <span className="badge badge--muted">{lesson.level}</span>
              </div>

              <h3 className="lesson-card__title">{lesson.title}</h3>
              <p className="lesson-card__desc">{lesson.description}</p>

              <div className="lesson-card__meta">
                <span>Урок #{lesson.order}</span>
                <span>{lesson.category}</span>
              </div>

              <Link to={`/lessons/${lesson._id}`} className="btn btn--primary">
                Открыть урок
              </Link>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

export default Lessons;
