import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useAuth } from "../context/AuthContext";

function NotFoundPage() {
  const { user } = useAuth();

  return (
    <main className="not-found-page">
      {user && <Navbar />}

      <section className="not-found-content">
        <p className="not-found-code">404</p>

        <h1>Lost in the archive.</h1>

        <p>
          The page you are looking for does not exist, vanished, or was never
          part of the collection.
        </p>

        <Link className="not-found-button" to={user ? "/" : "/login"}>
          {user ? "Return Home" : "Go to Login"}
        </Link>
      </section>

      {user && <Footer />}
    </main>
  );
}

export default NotFoundPage;
