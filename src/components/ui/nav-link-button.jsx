import { NavLink } from "react-router-dom";

export function NavLinkButton({ children, ...props }) {
  return (
    <NavLink
      {...props}
      className={({ isActive }) => {
        return [
          "text-black cursor-pointer brutalism-border inline-flex justify-center items-center py-1.5 px-4 gap-2 font-medium min-h-11 no-underline disabled:opacity-65 disabled:cursor-not-allowed",
          isActive ? "bg-amber-500" : "bg-white",
        ]
          .filter(Boolean)
          .join(" ");
      }}
    >
      {children}
    </NavLink>
  );
}
