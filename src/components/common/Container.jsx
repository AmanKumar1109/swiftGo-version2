export function Container({ children, className = '', ...props }) {
  return (
    <div
      className={`mx-auto w-full max-w-[1120px] px-5 sm:px-8 ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}
