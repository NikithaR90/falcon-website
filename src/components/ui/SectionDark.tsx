interface SectionDarkProps {
  children: React.ReactNode;
  teal?: boolean;
  className?: string;
}

export default function SectionDark({ children, teal = false, className = "" }: SectionDarkProps) {
  return (
    <section
      className={`on-dark py-20 ${teal ? "bg-[#002D2D]" : "bg-[#001C2D]"} ${className}`}
    >
      {children}
    </section>
  );
}
