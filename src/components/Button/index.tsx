import clsx from "clsx";

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  size?: "small" | "medium" | "large";
  noShadow?: boolean;
};

function Button({
  size = "medium",
  noShadow = false,
  disabled = false,
  className,
  children,
  onClick,
  ...props
}: ButtonProps) {
  const sizeClasses = {
    small: "px-[16px] py-[4px]",
    medium: "px-[24px] py-[12px]",
    large: "px-[32px] py-[16px]",
  };

  const classNames = clsx(
    "inline-block border-2 border-[#161616] rounded-full bg-white text-[#161616] text-[22px] font-semibold transition-all duration-200",
    sizeClasses[size],
    {
      "shadow-[5px_5px_0_0_#161616] hover:-translate-y-[2px] hover:shadow-none":
        !noShadow,
      "shadow-none": noShadow,
      "opacity-50 pointer-events-none select-none cursor-not-allowed": disabled,
    },
    className,
  );

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={classNames}
      {...props}
    >
      {children}
    </button>
  );
}

export default Button;
