function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-content">
        <p className="footer-logo">CineVault</p>

        <p className="footer-text">
          Movie data is provided by TMDB. This product uses the TMDB API but is
          not endorsed or certified by TMDB.
        </p>

        <p className="footer-copy">
          © {currentYear} CineVault. Built for learning and portfolio use.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
