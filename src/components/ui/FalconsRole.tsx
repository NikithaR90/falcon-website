interface FalconsRoleProps {
  items: string[];
}

export default function FalconsRole({ items }: FalconsRoleProps) {
  return (
    <section className="py-20 bg-[#001C2D] on-dark">
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <h2
            className="text-white"
            style={{ fontFamily: "var(--font-garamond,'EB Garamond',Georgia,serif)" }}
          >
            Falcon&apos;s Role
          </h2>
          <div>
            <p
              className="text-white/80 mb-8 text-base"
              style={{ fontFamily: "var(--font-barlow,Barlow,sans-serif)" }}
            >
              Where appointed, Falcon&apos;s role may include:
            </p>
            <ul className="space-y-4">
              {items.map((item, i) => (
                <li
                  key={i}
                  className="flex items-start gap-4 text-white/80 text-base leading-relaxed"
                  style={{ fontFamily: "var(--font-barlow,Barlow,sans-serif)" }}
                >
                  <span className="text-[#2FB88A] mt-1 flex-shrink-0">—</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
