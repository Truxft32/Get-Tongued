import { Link } from "react-router-dom";

function NotFound() {
  return (
    <section className="page">
      <div className="panel stub-card">
        <h2>404</h2>
        <p>Такой страницы не существует.</p>
        <div className="list-links">
          <Link to="/" className="btn btn--primary">На главную</Link>
        </div>
      </div>
    </section>
  );
}

export default NotFound;
