import { NavLink } from "react-router-dom";
import { cn } from "../../libs/utils.lib";

export function NavLinkButton({ children, className, ...props }) {
  return (
    <NavLink
      {...props}
      className={({ isActive }) =>
        cn(
          "text-black cursor-pointer brutalism-border inline-flex justify-center items-center py-1.5 px-4 gap-2 font-medium min-h-11 no-underline disabled:opacity-65 disabled:cursor-not-allowed",
          isActive ? "bg-amber-500" : "bg-white",
          className,
        )
      }
    >
      {children}
    </NavLink>
  );
}
