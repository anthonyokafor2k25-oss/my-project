
import { Link } from "react-router-dom";

function Logo() {
  return (
    <Link to="/" className="flex shrink-0 items-center gap-1.5">
      <svg
        width="31"
        height="25"
        viewBox="0 0 31 25"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path
          d="M2 22L11.5 3L21 22H2Z"
          stroke="#B88E2F"
          strokeWidth="2"
          strokeLinejoin="round"
        />

        <path
          d="M13 22L21 7L29 22H13Z"
          stroke="#B88E2F"
          strokeWidth="2"
          strokeLinejoin="round"
        />
      </svg>

      <span className="text-[25px] font-bold tracking-tight text-black">
        Furniro
      </span>
    </Link>
  );
}

export default Logo;
