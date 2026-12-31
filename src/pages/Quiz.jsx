import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import db from "../../data/db.json";
import Test from "../components/Test";

export default function Quiz() {
  const { title } = useParams();
  const quiz = db.quizzes.find(q => q.title.toLowerCase() === (title || "").toLowerCase());
  useEffect(() => { document.title = quiz ? `${quiz.title} Quiz · Frontend Quiz` : "Quiz not found"; }, [quiz]);
  return <div className="page-shell quiz-page">
    {quiz ? <Test key={quiz.title} quiz={quiz}/> : <div className="empty-state"><h1>Quiz not found</h1><Link className="primary-link" to="/">All subjects</Link></div>}
  </div>;
}
