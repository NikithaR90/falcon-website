interface ImportantNoticeProps {
  children: React.ReactNode;
  title?: string;
}

export default function ImportantNotice({ children, title = "Important Notice" }: ImportantNoticeProps) {
  return (
    <section className="py-16 bg-[#F4F6F5]">
      <div className="container">
        <div className="notice-box max-w-3xl">
          <h4
            className="text-sm font-semibold uppercase tracking-widest text-[#001C2D] mb-4"
            style={{ fontFamily: "var(--font-barlow,Barlow,sans-serif)" }}
          >
            {title}
          </h4>
          <div
            className="space-y-3 text-sm text-[#58595B] leading-relaxed"
            style={{ fontFamily: "var(--font-barlow,Barlow,sans-serif)" }}
          >
            {children}
          </div>
        </div>
      </div>
    </section>
  );
}
