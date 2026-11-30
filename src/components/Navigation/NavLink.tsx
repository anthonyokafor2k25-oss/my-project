
import {
  NavLink as RouterNavLink,
} from "react-router-dom";

import type { ReactNode } from "react";

interface NavLinkProps {
  to: string;
  children: ReactNode;
  onClick?: () => void;
  className?: string;
}

function NavLink({
  to,
  children,
  onClick,
  className = "",
}: NavLinkProps) {
  return (
    <RouterNavLink
      to={to}
      onClick={onClick}
      className={({ isActive }) =>
        `text-sm font-medium transition-colors duration-200 ${
          isActive
            ? "text-[#B88E2F]"
            : "text-black hover:text-[#B88E2F]"
        } ${className}`
      }
    >
      {children}
    </RouterNavLink>
  );
}

export default NavLink;
