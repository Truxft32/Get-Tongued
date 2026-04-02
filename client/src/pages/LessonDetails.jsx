import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import api from "../services/api";

function LessonDetails() {
  const { id } = useParams();
  const [lesson, setLesson] = useState(null);
  const [words, setWords] = useState([]);
  const [comments, setComments] = useState([]);
  const [commentText, setCommentText] = useState("");
  const [editingId, setEditingId] = useState("");
  const [editingText, setEditingText] = useState("");
  const [message, setMessage] = useState("");

  const user = JSON.parse(localStorage.getItem("user") || "null");

  const fetchLessonData = async () => {
    const lessonRes = await api.get(`/lessons/${id}`);
    const commentsRes = await api.get(`/comments/${id}`);
    setLesson(lessonRes.data.lesson);
    setWords(lessonRes.data.words);
    setComments(commentsRes.data);
  };

  useEffect(() => {
    fetchLessonData();
  }, [id]);

  const handleAddFavorite = async (wordId) => {
    if (!user?.id) {
      setMessage("Сначала войдите в аккаунт.");
      return;
    }

    try {
      const res = await api.post("/favorites", {
        userId: user.id,
        wordId
      });
      setMessage(res.data.message);
    } catch (err) {
      setMessage(err.response?.data?.message || "Ошибка");
    }
  };

  const handleCreateComment = async (e) => {
    e.preventDefault();

    if (!user?.id || !commentText.trim()) return;

    try {
      const res = await api.post("/comments", {
        userId: user.id,
        lessonId: id,
        text: commentText
      });

      setComments((prev) => [res.data, ...prev]);
      setCommentText("");
    } catch {
      setMessage("Не удалось добавить комментарий");
    }
  };

  const handleUpdateComment = async (commentId) => {
    try {
      const res = await api.put(`/comments/${commentId}`, { text: editingText });
      setComments((prev) =>
        prev.map((item) => (item._id === commentId ? res.data : item))
      );
      setEditingId("");
      setEditingText("");
    } catch {
      setMessage("Не удалось обновить комментарий");
    }
  };

  const handleDeleteComment = async (commentId) => {
    try {
      await api.delete(`/comments/${commentId}`);
      setComments((prev) => prev.filter((item) => item._id !== commentId));
    } catch {
      setMessage("Не удалось удалить комментарий");
    }
  };

  if (!lesson) {
    return (
      <section className="page">
        <div className="panel stub-card">
          <h2>Загрузка</h2>
          <p>Подгружаем урок...</p>
        </div>
      </section>
    );
  }

  return (
    <section className="page lesson-page">
      <div className="panel lesson-hero">
        <div className="lesson-hero__top">
          <div className="lesson-hero__badges">
            <span className="badge">{lesson.language}</span>
            <span className="badge badge--muted">{lesson.level}</span>
          </div>

          <div className="list-links">
            <Link to="/lessons" className="btn btn--secondary">Назад к урокам</Link>
            <Link to={`/quiz/${lesson._id}`} className="btn btn--primary">Пройти тест</Link>
          </div>
        </div>

        <h1 className="page-title">{lesson.title}</h1>
        <p className="page-subtitle">{lesson.description}</p>

        <div className="lesson-content-box">
          <h3>Текст урока</h3>
          <p>{lesson.content}</p>
        </div>
      </div>

      {message && <div className="info">{message}</div>}

      <div className="lesson-layout">
        <div className="panel words-section">
          <h2>Слова урока</h2>

          <div className="word-list">
            {words.map((word) => (
              <div key={word._id} className="word-card">
                <div className="word-card__head">
                  <div>
                    <h3>{word.word}</h3>
                    <p>{word.translation}</p>
                  </div>

                  <button
                    className="btn btn--secondary btn--small"
                    onClick={() => handleAddFavorite(word._id)}
                  >
                    В избранное
                  </button>
                </div>

                {word.transcription && (
                  <div className="word-card__line">
                    <span>Транскрипция:</span> {word.transcription}
                  </div>
                )}

                {word.example && (
                  <div className="word-card__line">
                    <span>Пример:</span> {word.example}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="panel comments-section">
          <h2>Комментарии</h2>

          <form className="comment-form" onSubmit={handleCreateComment}>
            <textarea
              className="textarea"
              placeholder="Напишите комментарий..."
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
            />
            <button className="btn btn--primary" type="submit">
              Добавить комментарий
            </button>
          </form>

          <div className="comment-list">
            {comments.length === 0 ? (
              <p className="comment-empty">Комментариев пока нет.</p>
            ) : (
              comments.map((comment) => (
                <div key={comment._id} className="comment-card">
                  <div className="comment-card__head">
                    <strong>{comment.userId?.username || "Пользователь"}</strong>
                  </div>

                  {editingId === comment._id ? (
                    <>
                      <textarea
                        className="textarea"
                        value={editingText}
                        onChange={(e) => setEditingText(e.target.value)}
                      />
                      <div className="list-links">
                        <button
                          className="btn btn--primary btn--small"
                          onClick={() => handleUpdateComment(comment._id)}
                        >
                          Сохранить
                        </button>
                        <button
                          className="btn btn--secondary btn--small"
                          onClick={() => {
                            setEditingId("");
                            setEditingText("");
                          }}
                        >
                          Отмена
                        </button>
                      </div>
                    </>
                  ) : (
                    <>
                      <p>{comment.text}</p>
                      <div className="list-links">
                        <button
                          className="btn btn--secondary btn--small"
                          onClick={() => {
                            setEditingId(comment._id);
                            setEditingText(comment.text);
                          }}
                        >
                          Редактировать
                        </button>
                        <button
                          className="btn btn--secondary btn--small"
                          onClick={() => handleDeleteComment(comment._id)}
                        >
                          Удалить
                        </button>
                      </div>
                    </>
                  )}
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default LessonDetails;
