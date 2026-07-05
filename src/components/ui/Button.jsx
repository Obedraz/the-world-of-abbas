import "./Button.css";
import { Link } from "react-router-dom";

function Button({
  children,
  to,
  onClick,
  type = "button",
}) {

  if (to) {
    return (
      <Link
        to={to}
        className="primary-button-link"
      >
        {children}
      </Link>
    );
  }

  return (
    <button
      type={type}
      className="primary-button"
      onClick={onClick}
    >
      {children}
    </button>
  );
}

export default Button;