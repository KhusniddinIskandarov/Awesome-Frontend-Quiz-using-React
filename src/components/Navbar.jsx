import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import SubjectIcon from "./SubjectIcon";

export default function Navbar() {
  const { pathname } = useLocation();
  const [dark, setDark] = useState(() => {
    try { return localStorage.getItem("darkMode") === "dark-mode"; }
    catch { return false; }
  });
  useEffect(() => {
    document.body.classList.toggle("dark-mode", dark);
    try { localStorage.setItem("darkMode", dark ? "dark-mode" : "light"); } catch { /* storage unavailable */ }
  }, [dark]);
  return <header className="site-header">
    <div className="nav-inner">
      <Link to="/" className="brand" aria-label="Frontend Quiz home">
        <span className="brand-mark"><SubjectIcon name="mark" size={23}/></span>
        <span>Frontend <strong>Quiz</strong></span>
      </Link>
      <div className="nav-actions">
        {pathname !== "/" && <Link className="back-link" to="/"><SubjectIcon name="back" size={18}/> <span>All subjects</span></Link>}
        <button className="theme-toggle" type="button" onClick={() => setDark(v => !v)}
          aria-label={dark ? "Switch to light theme" : "Switch to dark theme"} title={dark ? "Light theme" : "Dark theme"}>
          <SubjectIcon name={dark ? "sun" : "moon"} size={20}/>
        </button>
      </div>
    </div>
  </header>;
}
