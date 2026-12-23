import { portfolioData } from "@/data/portfolio";
import Image from "next/image";

export default function Footer() {
  const { profile } = portfolioData;

  return (
    <footer className="relative overflow-hidden border-t border-[var(--border)] py-10 sm:py-12">
      {/* Ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 bottom-0 h-64 w-64 rounded-full bg-[var(--accent)]/5 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
          {/* Brand / Copyright */}
          <div>
            <a
              href="#home"
              className="inline-flex items-center gap-3"
              aria-label="Amir Suhail Home"
            >
              <Image
                src="/as-logo.png"
                alt="Amir Suhail"
                width={40}
                height={40}
                className="h-10 w-10 rounded-full object-cover"
              />

              <span className="text-sm font-black tracking-tight">
                {profile.name}
              </span>
            </a>

            <p className="mt-4 text-sm font-medium text-[var(--foreground)]">
              © {new Date().getFullYear()} {profile.name}
            </p>

            <p className="mt-1 text-xs text-[var(--muted)]">
              Built with Next.js, TypeScript & Tailwind CSS.
            </p>
          </div>

          {/* Back To Top */}
          <a
            href="#home"
            className="group inline-flex w-fit items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--card)] px-4 py-2.5 text-xs font-bold text-[var(--muted)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent)]/40 hover:text-[var(--accent)]"
          >
            Back to top

            <span className="transition-transform duration-200 group-hover:-translate-y-0.5">
              ↑
            </span>
          </a>
        </div>


        {/* Developer Credit */}
        <div className="mt-10 flex flex-col gap-5 border-t border-[var(--border)] pt-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-col gap-4">
            <p className="flex flex-wrap items-center gap-1 text-xs text-[var(--muted)]">
              Designed & Developed with
              <svg
                aria-label="love"
                role="img"
                viewBox="0 0 24 24"
                className="h-4 w-4 fill-red-500"
              >
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78Z" />
              </svg>
              by
              <a
                href="https://amir-suhail-portfolio.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold text-[var(--foreground)] transition-colors hover:text-[var(--accent)]"
              >
                Amir Suhail
              </a>
            </p>

            <div className="flex flex-wrap items-center gap-4">
              {/* LinkedIn */}
              <a href="https://www.linkedin.com/in/amir-suhail-13a776338/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" title="LinkedIn" className="text-[var(--muted)] transition-all duration-200 hover:-translate-y-1 hover:text-[var(--accent)]">
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor">
                  <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.13 1.45-2.13 2.94v5.67H9.35V9h3.42v1.56h.05a3.75 3.75 0 0 1 3.37-1.85c3.6 0 4.26 2.37 4.26 5.45v6.29ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.78C.8 0 0 .77 0 1.73v20.54C0 23.23.8 24 1.78 24h20.44c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
                </svg>
              </a>

              {/* GitHub */}
              <a href="https://github.com/amirsuhail21" target="_blank" rel="noopener noreferrer" aria-label="GitHub" title="GitHub" className="text-[var(--muted)] transition-all duration-200 hover:-translate-y-1 hover:text-[var(--accent)]">
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor">
                  <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.56.1.76-.24.76-.54v-2.1c-3.1.67-3.76-1.32-3.76-1.32-.5-1.3-1.23-1.65-1.23-1.65-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15.99 1.7 2.6 1.21 3.23.93.1-.72.39-1.21.71-1.49-2.48-.28-5.09-1.24-5.09-5.52 0-1.22.44-2.21 1.15-2.99-.12-.28-.5-1.42.11-2.95 0 0 .94-.3 3.05 1.14a10.6 10.6 0 0 1 5.55 0c2.12-1.44 3.05-1.14 3.05-1.14.61 1.53.23 2.67.12 2.95.71.78 1.14 1.77 1.14 2.99 0 4.29-2.62 5.24-5.11 5.51.4.35.76 1.03.76 2.08v3.09c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z" />
                </svg>
              </a>

              {/* Instagram */}
              <a href="https://www.instagram.com/amir_suhail_2.1_/" target="_blank" rel="noopener noreferrer" aria-label="Instagram" title="Instagram" className="text-[var(--muted)] transition-all duration-200 hover:-translate-y-1 hover:text-[var(--accent)]">
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                </svg>
              </a>

              {/* WhatsApp */}
              <a href="https://wa.me/918445939397" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" title="WhatsApp" className="text-[var(--muted)] transition-all duration-200 hover:-translate-y-1 hover:text-[var(--accent)]">
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor">
                  <path d="M12.04 2a9.9 9.9 0 0 0-8.46 15.05L2.27 22l5.07-1.33A9.9 9.9 0 1 0 12.04 2Zm0 18.05a8.1 8.1 0 0 1-4.13-1.13l-.3-.18-3.01.79.8-2.93-.2-.31a8.1 8.1 0 1 1 6.84 3.76Zm4.44-6.06c-.24-.12-1.43-.7-1.65-.78-.22-.08-.38-.12-.54.12-.16.24-.62.78-.76.94-.14.16-.28.18-.52.06-.24-.12-1.02-.38-1.95-1.2-.72-.64-1.2-1.43-1.34-1.67-.14-.24-.02-.37.1-.49.1-.1.24-.28.36-.42.12-.14.16-.24.24-.4.08-.16.04-.3-.02-.42-.06-.12-.54-1.3-.74-1.78-.2-.47-.4-.4-.54-.41h-.46c-.16 0-.42.06-.64.3-.22.24-.84.82-.84 2s.86 2.32.98 2.48c.12.16 1.69 2.58 4.1 3.62.57.25 1.02.4 1.37.51.58.18 1.1.16 1.51.1.46-.07 1.43-.58 1.63-1.14.2-.56.2-1.04.14-1.14-.06-.1-.22-.16-.46-.28Z" />
                </svg>
              </a>

              {/* Email */}
              <a href="mailto:mannuraien3@gmail.com" aria-label="Email" title="Email" className="text-[var(--muted)] transition-all duration-200 hover:-translate-y-1 hover:text-[var(--accent)]">
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <rect x="3" y="5" width="18" height="14" rx="2" />
                  <path d="m3 7 9 6 9-6" />
                </svg>
              </a>

              {/* Portfolio */}
              <a href="https://amir-suhail-portfolio.vercel.app/" target="_blank" rel="noopener noreferrer" aria-label="Portfolio" title="Portfolio" className="text-[var(--muted)] transition-all duration-200 hover:-translate-y-1 hover:text-[var(--accent)]">
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <circle cx="12" cy="12" r="9" />
                  <path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18" />
                </svg>
              </a>
            </div>
          </div>

          <p className="text-xs text-[var(--muted)]">
            Full-Stack Web Developer
          </p>
        </div>

      </div>
    </footer>
  );
}