/* eslint-disable react/prop-types -- Props come from the bundled quiz data. */
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import SubjectIcon from "./SubjectIcon";

export default function Test({ quiz }) {
  const { title, questions } = quiz;
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState(null);
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(0);
  const heading = useRef(null);
  const started = useRef(false);
  const finished = index >= questions.length;
  const q = questions[index];
  useEffect(() => {
    if (started.current) heading.current?.focus();
    else started.current = true;
  }, [index]);
  function submit(e) {
    e.preventDefault();
    if (selected === null || submitted || finished) return;
    if (selected === q.answer) setScore(s => s + 1);
    setSubmitted(true);
  }
  function next() { setIndex(i => i + 1); setSelected(null); setSubmitted(false); }
  function restart() { setIndex(0); setSelected(null); setSubmitted(false); setScore(0); }
  if (finished) return <section className="result-panel">
    <span className="result-icon"><SubjectIcon name="check" size={32}/></span>
    <div className="eyebrow">SESSION COMPLETE</div>
    <h1 ref={heading} tabIndex={-1}>Quiz complete.</h1>
    <p>You finished the {title} module.</p>
    <div className="score-display">{score}<span> / {questions.length}</span></div>
    <div className="result-actions"><button className="primary-link" onClick={restart}>Try again <SubjectIcon name="arrow" size={18}/></button>
      <Link className="secondary-link" to="/">All subjects</Link></div>
  </section>;
  const correct = selected === q.answer;
  return <section className="session">
    <div className="session-top"><div className="session-subject"><span className="mini-icon"><SubjectIcon name={title} size={22}/></span>{title} module</div>
      <span className="session-counter">Question {String(index + 1).padStart(2, "0")} / {questions.length}</span></div>
    <div className="progress-track" role="progressbar" aria-label="Quiz progress" aria-valuemin={0} aria-valuemax={questions.length} aria-valuenow={index + 1}>
      <span style={{width: `${(index + 1) / questions.length * 100}%`}}/>
    </div>
    <div className="question-panel">
      <div className="eyebrow"><span className="signal-dot"/> KNOWLEDGE CHECK</div>
      <h1 ref={heading} tabIndex={-1}>{q.question}</h1>
      <form onSubmit={submit}>
        <fieldset className="answer-list"><legend className="sr-only">Select one answer</legend>
          {q.options.map((option, i) => {
            let state = selected === option ? "selected" : "";
            if (submitted && option === q.answer) state = "right";
            else if (submitted && selected === option) state = "wrong";
            return <label key={option} className={`answer-option ${state}`}>
              <input type="radio" name="answer" checked={selected === option} disabled={submitted}
                onChange={() => setSelected(option)}/>
              <span className="answer-letter">{String.fromCharCode(65 + i)}</span><span>{option}</span>
              {(state === "right" || state === "wrong") && <SubjectIcon name={state === "right" ? "check" : "close"} size={22}/>}
            </label>;
          })}
        </fieldset>
        <div className="session-bottom">
          <p className="feedback" aria-live="polite">{submitted ? (correct ? "Correct answer!" : "Not quite. The correct answer is highlighted.") : "Choose one answer to continue."}</p>
          {submitted ? <button className="primary-link" type="button" onClick={next}>{index + 1 === questions.length ? "See results" : "Next question"} <SubjectIcon name="arrow" size={18}/></button>
            : <button className="primary-link" type="submit" disabled={selected === null}>Check answer <SubjectIcon name="arrow" size={18}/></button>}
        </div>
      </form>
    </div>
  </section>;
}
