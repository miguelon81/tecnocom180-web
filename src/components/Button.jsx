function Button({
    children,
    variant = "primary",
    href,
    onClick,
  }) {
    const base =
      "inline-flex items-center justify-center rounded-xl px-6 py-3 font-semibold transition duration-300";
  
    const variants = {
      primary:
        "bg-blue-700 !text-white hover:bg-blue-800",
  
      secondary:
        "border border-gray-300 hover:bg-gray-100",
  
      outline:
        "border-2 border-blue-700 text-blue-700 hover:bg-blue-700 hover:text-white",
    };
  
    const className = `${base} ${variants[variant]}`;
  
    if (href) {
      return (
        <a href={href} className={className}>
          {children}
        </a>
      );
    }
  
    return (
      <button onClick={onClick} className={className}>
        {children}
      </button>
    );
  }
  
  export default Button;