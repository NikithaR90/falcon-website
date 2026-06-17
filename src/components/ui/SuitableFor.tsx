interface SuitableItem {
  title: string;
  description: string;
}

interface SuitableForProps {
  items: SuitableItem[];
}

export default function SuitableFor({ items }: SuitableForProps) {
  return (
    <section className="py-20 bg-white">
      <div className="container">
        <h2
          className="text-[#001C2D] mb-12"
          style={{ fontFamily: "var(--font-garamond,'EB Garamond',Georgia,serif)" }}
        >
          Suitable For
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {items.map((item) => (
            <div key={item.title} className="suitable-card">
              <p className="suitable-card-title">{item.title}</p>
              <p
                className="text-sm text-[#58595B] leading-relaxed"
                style={{ fontFamily: "var(--font-barlow,Barlow,sans-serif)" }}
              >
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
