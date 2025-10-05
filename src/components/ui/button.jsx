import { RiLoaderLine } from "react-icons/ri";

const buttonVariants = {
  primary: "bg-amber-500",
  danger: "bg-red-500",
  secondary: "bg-white",
};

export function Button({
  as,
  children,
  className,
  variant = "primary",
  isLoading = false,
  disabled,
  ...props
}) {
  const Element = as ?? "button";
  const variantClassNames = buttonVariants[variant];

  return (
    <Element
      disabled={disabled ?? isLoading}
      className={[
        "text-black cursor-pointer brutalism-border inline-flex justify-center items-center py-1.5 px-4 gap-2 font-medium min-h-11 no-underline disabled:opacity-65 disabled:cursor-not-allowed",
        variantClassNames,
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      {...props}
    >
      {isLoading && <RiLoaderLine className="animate-spin" />}
      {children}
    </Element>
  );
}
