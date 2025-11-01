import React from "react";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="simple-footer">
      <p>© {new Date().getFullYear()} MidusaMovies. All Rights Reserved.</p>
    </footer>
  );
};

export default Footer;
