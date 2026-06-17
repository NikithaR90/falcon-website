import Link from "next/link";

interface ServiceCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  href: string;
}

export default function ServiceCard({ icon, title, description, href }: ServiceCardProps) {
  return (
    <div className="flex flex-col gap-5 p-8 border border-[#C5CFD4] bg-white hover:border-[#2FB88A] transition-colors duration-200">
      <div className="text-[#2FB88A] w-10 h-10 flex-shrink-0">{icon}</div>
      <h3
        className="text-[#001C2D]"
        style={{ fontFamily: "var(--font-garamond,'EB Garamond',Georgia,serif)" }}
      >
        {title}
      </h3>
      <p
        className="text-[#58595B] text-base leading-relaxed flex-1"
        style={{ fontFamily: "var(--font-barlow,Barlow,sans-serif)" }}
      >
        {description}
      </p>
      <Link href={href} className="btn-text mt-auto self-start">
        Learn More
      </Link>
    </div>
  );
}
