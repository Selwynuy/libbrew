type Props = {
  className?: string;
  variant?: "dark" | "light" | "amber";
};

export function Logo({ className = "", variant = "dark" }: Props) {
  const color = {
    dark: "var(--color-coffee)",
    light: "var(--color-cream)",
    amber: "var(--color-amber)",
  }[variant];

  const accent = "var(--color-amber)";

  return (
    <span
      className={`inline-flex items-baseline font-display font-bold tracking-tight ${className}`}
      style={{ color }}
      aria-label="LIB.brew"
    >
      <span>LIB</span>
      <span style={{ color: accent }}>.</span>
      <span className="lowercase">brew</span>
    </span>
  );
}
