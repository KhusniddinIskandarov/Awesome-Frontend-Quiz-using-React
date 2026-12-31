import MenuLinks from "../components/MenuLinks";
import OrbitalArt from "../components/OrbitalArt";
import SubjectIcon from "../components/SubjectIcon";

export default function Home() {
  return <div className="page-shell home-page">
    <section className="hero">
      <div className="hero-copy">
        <div className="eyebrow"><span className="signal-dot"/> INTERACTIVE PRACTICE LAB</div>
        <h1>Frontend <span>Quiz.</span></h1>
        <p>Explore the building blocks of the web, one question at a time.</p>
        <a className="primary-link" href="#subjects">Explore subjects <SubjectIcon name="arrow" size={19}/></a>
      </div>
      <div className="hero-art" aria-hidden="true">
        <div className="art-grid"/><OrbitalArt />
        <span className="art-label">FIG. 01 / WEB ORBIT</span>
      </div>
    </section>
    <section id="subjects" className="subjects-section">
      <div className="section-head"><div><div className="eyebrow section-eyebrow">01 / MODULES</div><h2>Choose a subject</h2></div>
        <span className="section-count">04 subjects</span></div>
      <MenuLinks />
    </section>
    <footer className="site-footer"><span>Frontend Quiz / Practice Lab</span><span>Built for learning</span></footer>
  </div>;
}
