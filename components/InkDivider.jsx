export default function InkDivider({ className = "" }) {
  return (
    <div
      aria-hidden="true"
      className={`ink-divider opacity-70 ${className}`}
    />
  );
}
