import { useEffect, useState } from "react";
import api from "../services/api";

function Favorites() {
  const [favorites, setFavorites] = useState([]);
  const [message, setMessage] = useState("");

  const user = JSON.parse(localStorage.getItem("user") || "null");

  const fetchFavorites = async () => {
    if (!user?.id) return;
    const res = await api.get(`/favorites/${user.id}`);
    setFavorites(res.data);
  };

  useEffect(() => {
    fetchFavorites();
  }, []);

  const handleRemove = async (wordId) => {
    try {
      const res = await api.delete("/favorites", {
        data: {
          userId: user.id,
          wordId
        }
      });

      setMessage(res.data.message);
      setFavorites((prev) => prev.filter((item) => item.wordId?._id !== wordId));
    } catch {
      setMessage("Не удалось удалить слово");
    }
  };

  return (
    <section className="page">
      <div className="panel section-header">
        <div>
          <h1 className="page-title">Избранные слова</h1>
          <p className="page-subtitle">
            Здесь собраны слова, которые вы сохранили во время изучения уроков.
          </p>
        </div>
      </div>

      {message && <div className="info">{message}</div>}

      {favorites.length === 0 ? (
        <div className="panel stub-card">
          <h2>Пока пусто</h2>
          <p>Добавьте слова из уроков, и они появятся здесь.</p>
        </div>
      ) : (
        <div className="favorite-grid">
          {favorites.map((item) => (
            <div key={item._id} className="panel favorite-card">
              <div className="favorite-card__top">
                <span className="badge">
                  {item.wordId?.lessonId?.language || "Language"}
                </span>
                <span className="badge badge--muted">
                  {item.wordId?.lessonId?.level || "Level"}
                </span>
              </div>

              <h3>{item.wordId?.word}</h3>
              <p className="favorite-card__translation">{item.wordId?.translation}</p>

              {item.wordId?.transcription && (
                <p className="favorite-card__line">
                  <span>Транскрипция:</span> {item.wordId.transcription}
                </p>
              )}

              {item.wordId?.example && (
                <p className="favorite-card__line">
                  <span>Пример:</span> {item.wordId.example}
                </p>
              )}

              <p className="favorite-card__lesson">
                Урок: {item.wordId?.lessonId?.title || "—"}
              </p>

              <button
                className="btn btn--secondary"
                onClick={() => handleRemove(item.wordId?._id)}
              >
                Удалить
              </button>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

export default Favorites;
