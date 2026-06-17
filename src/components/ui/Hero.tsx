import Link from "next/link";
import Image from "next/image";

interface HeroProps {
  breadcrumb?: string;
  headline: string;
  subheadline?: string;
  ctaLabel?: string;
  ctaHref?: string;
  teal?: boolean;
  bgImage?: string;
}

export default function Hero({
  breadcrumb,
  headline,
  subheadline,
  ctaLabel,
  ctaHref,
  teal = false,
  bgImage,
}: HeroProps) {
  const bg = teal ? "bg-[#002D2D]" : "bg-[#001C2D]";

  return (
    <section className={`${bg} relative overflow-hidden min-h-[480px] md:min-h-[560px] flex items-end`}>
      {bgImage && (
        <Image
          src={bgImage}
          alt=""
          fill
          className="object-cover"
          sizes="100vw"
          priority
        />
      )}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: bgImage
            ? "linear-gradient(to top, rgba(0,28,45,0.93) 0%, rgba(0,28,45,0.6) 55%, rgba(0,28,45,0.25) 100%)"
            : "radial-gradient(ellipse 70% 60% at 60% 50%, rgba(47,184,138,0.18) 0%, transparent 70%)",
          opacity: bgImage ? 1 : 0.2,
        }}
      />
      <div className="container relative z-10 py-20 md:py-28">
        {breadcrumb && (
          <p
            className="hero-enter hero-enter-1 text-sm text-white/50 mb-6 tracking-wide"
            style={{ fontFamily: "var(--font-barlow,Barlow,sans-serif)" }}
          >
            {breadcrumb}
          </p>
        )}
        <h1
          className="hero-enter hero-enter-2 text-white max-w-3xl"
          style={{ fontFamily: "var(--font-garamond,'EB Garamond',Georgia,serif)" }}
        >
          {headline}
        </h1>
        {subheadline && (
          <p
            className="hero-enter hero-enter-3 mt-6 text-white/80 max-w-2xl text-lg leading-relaxed"
            style={{ fontFamily: "var(--font-barlow,Barlow,sans-serif)" }}
          >
            {subheadline}
          </p>
        )}
        {ctaLabel && ctaHref && (
          <div className="hero-enter hero-enter-3 mt-10">
            <Link href={ctaHref} className="btn-primary on-dark">
              {ctaLabel}
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
