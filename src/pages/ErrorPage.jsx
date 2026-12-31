import { Link } from "react-router-dom";
export default function ErrorPage() {
  return <div className="page-shell empty-state"><div className="eyebrow">404 / NOT FOUND</div>
    <h1>Page not found.</h1><Link className="primary-link" to="/">Back to subjects</Link></div>;
}
