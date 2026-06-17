import Link from "next/link";

interface OtherService {
  title: string;
  description: string;
  href: string;
}

interface OtherServicesProps {
  services: OtherService[];
}

export default function OtherServices({ services }: OtherServicesProps) {
  return (
    <section className="py-20 bg-[#F4F6F5]">
      <div className="container">
        <h2
          className="text-[#001C2D] mb-12"
          style={{ fontFamily: "var(--font-garamond,'EB Garamond',Georgia,serif)" }}
        >
          Other Services
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((s) => (
            <div key={s.href} className="border-t-2 border-[#2FB88A] pt-8">
              <h3
                className="text-xl text-[#001C2D] mb-4"
                style={{ fontFamily: "var(--font-garamond,'EB Garamond',Georgia,serif)" }}
              >
                {s.title}
              </h3>
              <p
                className="text-[#58595B] text-base leading-relaxed mb-6"
                style={{ fontFamily: "var(--font-barlow,Barlow,sans-serif)" }}
              >
                {s.description}
              </p>
              <Link href={s.href} className="btn-text">
                Learn More
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
