// rrd importss
import { Link } from "react-router-dom";

// local quiz data
import db from "../../data/db.json";

function MenuLinks() {
  const quizzes = db.quizzes;

  return (
    <div>
      <div className="menu-list">
        {quizzes &&
          quizzes.map((item) => {
            const iconSrc = item.icon.replace(/^\.\//, "/");
            return (
              <Link
                to={`/quiz/${item.title}`}
                key={item.title}
                className="menu-item header-logo"
              >
                <figure style={{ backgroundColor: item.color }}>
                  <img src={iconSrc} alt={item.title} />
                </figure>
                <span>{item.title}</span>
              </Link>
            );
          })}
      </div>
    </div>
  );
}

export default MenuLinks;
