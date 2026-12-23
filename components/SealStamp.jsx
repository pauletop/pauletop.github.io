export default function SealStamp({ label = "富", size = "md", className = "" }) {
  const sizeClass =
    size === "sm"
      ? "w-7 h-7 text-sm"
      : size === "lg"
        ? "w-11 h-11 text-xl"
        : "w-9 h-9 text-base";

  return (
    <span
      aria-hidden="true"
      className={`hanko-seal ${sizeClass} ${className}`}
    >
      {label}
    </span>
  );
}
