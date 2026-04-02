import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import api from "../services/api";

function QuizPage() {
  const { lessonId } = useParams();
  const navigate = useNavigate();

  const [quizzes, setQuizzes] = useState([]);
  const [lessonTitle, setLessonTitle] = useState("");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selected, setSelected] = useState("");
  const [answers, setAnswers] = useState([]);
  const [finished, setFinished] = useState(false);
  const [result, setResult] = useState(0);

  const user = JSON.parse(localStorage.getItem("user") || "null");

  useEffect(() => {
    const fetchQuiz = async () => {
      const quizRes = await api.get(`/quizzes/${lessonId}`);
      const lessonRes = await api.get(`/lessons/${lessonId}`);

      setQuizzes(quizRes.data);
      setLessonTitle(lessonRes.data.lesson.title);
    };

    fetchQuiz();
  }, [lessonId]);

  const currentQuiz = useMemo(() => quizzes[currentIndex], [quizzes, currentIndex]);

  const handleNext = async () => {
    if (!selected) return;

    const updatedAnswers = [
      ...answers,
      {
        questionId: currentQuiz._id,
        selectedAnswer: selected,
        isCorrect: selected === currentQuiz.correctAnswer
      }
    ];

    setAnswers(updatedAnswers);
    setSelected("");

    if (currentIndex < quizzes.length - 1) {
      setCurrentIndex((prev) => prev + 1);
      return;
    }

    const score = updatedAnswers.filter((item) => item.isCorrect).length;
    setResult(score);
    setFinished(true);

    if (user?.id) {
      await api.post("/progress", {
        userId: user.id,
        lessonId,
        score,
        completed: true
      });
    }
  };

  if (!quizzes.length) {
    return (
      <section className="page">
        <div className="panel stub-card">
          <h2>Загрузка</h2>
          <p>Подгружаем тест...</p>
        </div>
      </section>
    );
  }

  if (finished) {
    return (
      <section className="page">
        <div className="panel quiz-result">
          <h1 className="page-title">Результат теста</h1>
          <p className="page-subtitle">Урок: {lessonTitle}</p>

          <div className="quiz-result__score">
            {result} / {quizzes.length}
          </div>

          <div className="list-links">
            <Link to="/progress" className="btn btn--primary">Смотреть прогресс</Link>
            <button className="btn btn--secondary" onClick={() => navigate(`/lessons/${lessonId}`)}>
              Назад к уроку
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="page">
      <div className="panel quiz-page">
        <div className="quiz-page__top">
          <div>
            <h1 className="page-title">Тест</h1>
            <p className="page-subtitle">
              Урок: {lessonTitle} · Вопрос {currentIndex + 1} из {quizzes.length}
            </p>
          </div>

          <Link to={`/lessons/${lessonId}`} className="btn btn--secondary">
            Выйти
          </Link>
        </div>

        <div className="quiz-question">
          <h2>{currentQuiz.question}</h2>
        </div>

        <div className="quiz-options">
          {currentQuiz.options.map((option) => (
            <button
              key={option}
              className={`quiz-option ${selected === option ? "quiz-option--active" : ""}`}
              onClick={() => setSelected(option)}
            >
              {option}
            </button>
          ))}
        </div>

        <div className="quiz-actions">
          <button className="btn btn--primary" onClick={handleNext} disabled={!selected}>
            {currentIndex === quizzes.length - 1 ? "Завершить тест" : "Следующий вопрос"}
          </button>
        </div>
      </div>
    </section>
  );
}

export default QuizPage;
