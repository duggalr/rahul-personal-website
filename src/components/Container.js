export default function Container({ children, className = "", wide = false }) {
  return (
    <div
      className={`mx-auto w-full px-5 sm:px-6 ${wide ? "max-w-[740px]" : "max-w-[640px]"} ${className}`}
    >
      {children}
    </div>
  );
}
