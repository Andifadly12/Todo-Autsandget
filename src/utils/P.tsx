interface PProps {
  children: React.ReactNode;
  size?: "sm" | "base" | "lg" | "xl" | "2xl";
  color?: "primary" | "secondary" | "white" | "success" | "danger";
  bold?: boolean;
}

const P = ({
  children,
  size = "base",
  color = "secondary",
  bold = false,
}: PProps) => {
  const sizes = {
    sm: "text-sm",
    base: "text-base",
    lg: "text-lg",
    xl: "text-xl",
    "2xl": "text-2xl",
  };

  const colors = {
    primary: "text-slate-900",
    secondary: "text-slate-500",
    white: "text-white",
    success: "text-emerald-500",
    danger: "text-rose-500",
  };

  return (
    <p
      className={`
        ${sizes[size]}
        ${colors[color]}
        ${bold ? "font-bold" : ""}
      `}
    >
      {children}
    </p>
  );
};

export default P;
