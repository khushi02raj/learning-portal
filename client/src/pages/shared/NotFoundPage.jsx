import { Link } from "react-router-dom";

function NotFoundPage() {
  return (
    <main className="simple-page">
      <h1>404 - Not Found</h1>
      <p>The page you requested does not exist.</p>
      <Link to="/">Go home</Link>
    </main>
  );
}

export default NotFoundPage;
