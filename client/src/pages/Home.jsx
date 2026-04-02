import { Link } from "react-router-dom";

function Home() {
  return (
    <section className="page">
      <div className="hero">
        <div className="panel hero__content">
          <div className="kicker">✨ Изучайте языки с интересом</div>

          <h1 className="hero__headline">
            Погружайтесь в язык <span>через уроки, слова и практику</span>
          </h1>

          <p className="hero__description">
            GetTongued помогает изучать английский, немецкий и испанский язык
            через тематические уроки, тесты, избранные слова, прогресс и
            удобный личный кабинет.
          </p>

          <div className="hero__actions">
            <Link to="/register" className="btn btn--primary">
              Начать обучение
            </Link>
            <Link to="/login" className="btn btn--secondary">
              Уже есть аккаунт
            </Link>
          </div>

          <div className="hero__stats">
            <div className="stat-card">
              <div className="stat-card__value">3 языка</div>
              <div className="stat-card__label">для обучения</div>
            </div>
            <div className="stat-card">
              <div className="stat-card__value">Уроки</div>
              <div className="stat-card__label">по уровням сложности</div>
            </div>
            <div className="stat-card">
              <div className="stat-card__value">Практика</div>
              <div className="stat-card__label">тесты и словарь</div>
            </div>
          </div>
        </div>

        <div className="panel hero__side">
          <div className="side-card">
            <h3>Почему это удобно</h3>
            <p>
              Учитесь в одном месте: проходите уроки, сохраняйте слова,
              проверяйте себя тестами и отслеживайте результат.
            </p>
          </div>

          <div className="side-card">
            <h3>Доступные языки</h3>

            <div className="lang-grid">
              <div className="lang-card">
                <div className="lang-card__emoji">🇬🇧</div>
                <div className="lang-card__body">
                  <div className="lang-card__title">Английский</div>
                  <div className="lang-card__text">
                    Базовые темы, слова и тесты
                  </div>
                </div>
              </div>

              <div className="lang-card">
                <div className="lang-card__emoji">🇩🇪</div>
                <div className="lang-card__body">
                  <div className="lang-card__title">Немецкий</div>
                  <div className="lang-card__text">
                    Полезные слова и фразы
                  </div>
                </div>
              </div>

              <div className="lang-card">
                <div className="lang-card__emoji">🇪🇸</div>
                <div className="lang-card__body">
                  <div className="lang-card__title">Испанский</div>
                  <div className="lang-card__text">
                    Лёгкий старт и практика
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Home;
