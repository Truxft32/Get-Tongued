import { useEffect, useState } from "react";
import api from "../services/api";

function ProgressPage() {
  const [progress, setProgress] = useState([]);

  const user = JSON.parse(localStorage.getItem("user") || "null");

  useEffect(() => {
    const fetchProgress = async () => {
      if (!user?.id) return;
      const res = await api.get(`/progress/${user.id}`);
      setProgress(res.data);
    };

    fetchProgress();
  }, []);

  return (
    <section className="page">
      <div className="panel section-header">
        <div>
          <h1 className="page-title">Прогресс</h1>
          <p className="page-subtitle">
            Здесь отображаются результаты тестов и пройденные уроки.
          </p>
        </div>
      </div>

      {progress.length === 0 ? (
        <div className="panel stub-card">
          <h2>Пока нет данных</h2>
          <p>Пройдите тесты, чтобы увидеть прогресс.</p>
        </div>
      ) : (
        <div className="progress-grid">
          {progress.map((item) => (
            <div key={item._id} className="panel progress-card">
              <div className="lesson-card__top">
                <span className="badge">{item.lessonId?.language}</span>
                <span className="badge badge--muted">{item.lessonId?.level}</span>
              </div>

              <h3>{item.lessonId?.title}</h3>
              <p>Баллы: {item.score}</p>
              <p>Статус: {item.completed ? "Пройден" : "Не завершён"}</p>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

export default ProgressPage;
