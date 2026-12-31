import { useRef } from "react";
import MenuLinks from "../components/MenuLinks";
import OrbitalArt from "../components/OrbitalArt";
import SubjectIcon from "../components/SubjectIcon";

export default function Home() {
  const picker = useRef(null);
  const trigger = useRef(null);
  function openPicker() { picker.current?.showModal(); }
  function closePicker() { picker.current?.close(); }
  return <div className="page-shell home-page">
    <section className="hero">
      <div className="hero-copy">
        <div className="eyebrow"><span className="signal-dot"/> INTERACTIVE PRACTICE LAB</div>
        <h1>Frontend <span>Quiz.</span></h1>
        <p>Explore the building blocks of the web, one question at a time.</p>
        <button className="primary-link" type="button" ref={trigger} onClick={openPicker} aria-haspopup="dialog">Explore subjects <SubjectIcon name="arrow" size={19}/></button>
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
    <dialog ref={picker} className="subject-picker" aria-labelledby="picker-title"
      onClose={() => trigger.current?.focus()}
      onClick={e => { if (e.target === e.currentTarget) closePicker(); }}>
      <div className="picker-head"><div><div className="eyebrow">PRACTICE LAB</div><h2 id="picker-title">Choose a subject</h2></div>
        <button className="theme-toggle" type="button" onClick={closePicker} aria-label="Close subject picker"><SubjectIcon name="close" size={20}/></button>
      </div>
      <MenuLinks onNavigate={closePicker}/>
    </dialog>
    <footer className="site-footer"><span>Frontend Quiz / Practice Lab</span><span>Built for learning</span></footer>
  </div>;
}
