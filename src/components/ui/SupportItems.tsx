interface SupportItem {
  label: string;
  description: string;
}

interface Props {
  title: string;
  intro: string;
  items: SupportItem[];
}

export default function SupportItems({ title, intro, items }: Props) {
  return (
    <section className="py-20 bg-[#F4F6F5]">
      <div className="container">
        {/* Section header */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 mb-16">
          <h2 className="text-[#001C2D]" style={{ fontFamily: "var(--font-garamond,'EB Garamond',Georgia,serif)" }}>
            {title}
          </h2>
          <p className="text-[#58595B] leading-relaxed self-end" style={{ fontFamily: "var(--font-barlow,Barlow,sans-serif)" }}>
            {intro}
          </p>
        </div>

        {/* Numbered rows — no grid holes */}
        <div className="border-t border-[#C5CFD4]">
          {items.map((item, i) => (
            <div
              key={item.label}
              className="grid grid-cols-12 gap-6 lg:gap-12 py-8 border-b border-[#C5CFD4] items-start"
            >
              {/* Step number */}
              <div className="col-span-1">
                <span
                  className="text-[#2FB88A] font-semibold text-sm tabular-nums"
                  style={{ fontFamily: "var(--font-barlow,Barlow,sans-serif)" }}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>

              {/* Label */}
              <div className="col-span-11 lg:col-span-3">
                <p
                  className="font-semibold text-[#001C2D] leading-snug"
                  style={{ fontFamily: "var(--font-barlow,Barlow,sans-serif)" }}
                >
                  {item.label}
                </p>
              </div>

              {/* Description */}
              <div className="col-span-11 lg:col-span-8 lg:col-start-5">
                <p
                  className="text-[#58595B] text-sm leading-relaxed"
                  style={{ fontFamily: "var(--font-barlow,Barlow,sans-serif)" }}
                >
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
