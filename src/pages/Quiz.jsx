// rrd import
import { useParams } from "react-router-dom";

// react hooks
import { useEffect } from "react";

// components
import { Test } from "../components";

// local quiz data
import db from "../../data/db.json";

function Quiz() {
  const { title } = useParams();
  const matchedQuiz = db.quizzes.find(
    (item) => item.title.toLowerCase() === (title || "").toLowerCase()
  );
  const quiz = matchedQuiz
    ? { ...matchedQuiz, icon: matchedQuiz.icon.replace(/^\.\//, "/") }
    : null;

  useEffect(() => {
    document.title = "Quiz " + (title || "");
  }, [title]);

  return (
    <section className="quiz-container container">
      {!quiz && <h3>Quiz not found</h3>}

      {quiz && <Test questions={quiz} />}
    </section>
  );
}

export default Quiz;
