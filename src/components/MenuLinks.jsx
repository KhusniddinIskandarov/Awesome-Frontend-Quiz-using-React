/* eslint-disable react/prop-types -- Optional navigation callback. */
import { Link } from "react-router-dom";
import db from "../../data/db.json";
import SubjectIcon from "./SubjectIcon";

const details = {
  HTML: ["Structure & semantics", "orange"],
  CSS: ["Layout & styling", "mint"],
  JavaScript: ["Logic & interaction", "blue"],
  Accessibility: ["Inclusive experiences", "violet"],
};

export default function MenuLinks({ onNavigate }) {
  return <div className="subject-grid">
    {db.quizzes.map((item, i) => {
      const [description, tone] = details[item.title] || ["Practice questions", "blue"];
      return <Link key={item.title} to={`/quiz/${encodeURIComponent(item.title)}`} onClick={onNavigate} className={`subject-card tone-${tone}`}>
        <span className="subject-icon"><SubjectIcon name={item.title} size={28}/></span>
        <span className="subject-info"><span className="subject-kicker">MODULE {String(i + 1).padStart(2, "0")}</span>
          <strong>{item.title}</strong><span className="subject-description">{description} · {item.questions.length} questions</span>
        </span>
        <span className="card-arrow"><SubjectIcon name="arrow" size={21}/></span>
      </Link>;
    })}
  </div>;
}
