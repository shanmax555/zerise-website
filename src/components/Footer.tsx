import Link from "next/link";

const WHATSAPP_NUMBER = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "919188631390";

export function Footer() {
  const waHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    "Hi ZÉRISE, I need support with an order or product."
  )}`;

  return (
    <footer className="theme-transition mt-auto border-t border-[var(--border)] bg-[var(--bg)]">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-8 text-xs tracking-wider text-[var(--muted)] sm:flex-row sm:px-6">
        <span className="font-semibold tracking-[0.25em] text-[var(--fg)]">
          ZÉRISE
        </span>

        <nav className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 uppercase">
          <Link
            href="/privacy"
            className="transition-colors hover:text-[var(--fg)]"
          >
            Privacy Guarantee
          </Link>
          <span aria-hidden="true">•</span>
          <Link
            href="/privacy#terms"
            className="transition-colors hover:text-[var(--fg)]"
          >
            Terms
          </Link>
          <span aria-hidden="true">•</span>
          <a
            href="https://instagram.com/zerise.in"
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-[var(--fg)]"
          >
            Instagram
          </a>
          <span aria-hidden="true">•</span>
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-[#D4AF37]"
          >
            WhatsApp Support
          </a>
        </nav>
      </div>
    </footer>
  );
}
