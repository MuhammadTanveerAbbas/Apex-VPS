import { Globe } from "lucide-react";
import Link from "next/link";
import { NewsletterForm } from "./NewsletterForm";

const quickLinks = [
  { href: "/services", label: "Services" },
  { href: "/pricing", label: "Pricing" },
  { href: "/#faq", label: "FAQ" },
  { href: "/#contact", label: "Contact" },
];

const socials = [
  {
    label: "GitHub",
    icon: (
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    ),
    extra: <path d="M9 18c-4.51 2-5-2-7-2" />,
  },
  {
    label: "X",
    icon: (
      <path d="M4 3h4.6l4.2 6.1L17.9 3H21l-6.6 8.2L21.4 21h-4.6l-4.5-6.5L6.6 21H3.5l7-8.7z" />
    ),
  },
  {
    label: "LinkedIn",
    icon: (
      <>
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4V9h4v1.5A5.98 5.98 0 0 1 16 8z" />
        <rect x="2" y="9" width="4" height="12" />
        <circle cx="4" cy="4" r="2" />
      </>
    ),
  },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t bg-muted/30">
      <div className="container mx-auto px-4 py-12 md:px-6">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="mb-4 flex items-center gap-2">
              <div className="rounded-lg bg-primary/10 p-2">
                <Globe className="h-6 w-6 text-primary" />
              </div>
              <span className="font-headline text-2xl font-bold text-foreground">
                ApexVPS
              </span>
            </div>
            <p className="text-sm text-muted-foreground">
              High performance VPS and RDP hosting with global data centers for
              fast, reliable servers.
            </p>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold text-foreground">
              Quick links
            </h3>
            <nav className="flex flex-col gap-2 text-sm">
              {quickLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-muted-foreground transition-colors hover:text-foreground"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold text-foreground">
              Follow us
            </h3>
            <div className="flex gap-2">
              {socials.map((social) => (
                <Link
                  key={social.label}
                  href="#"
                  aria-label={social.label}
                  className="rounded-lg border bg-background p-2 text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-5 w-5"
                    aria-hidden="true"
                  >
                    {social.icon}
                    {"extra" in social ? social.extra : null}
                  </svg>
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold text-foreground">
              Newsletter
            </h3>
            <p className="mb-3 text-sm text-muted-foreground">
              Stay up to date with our latest news and offers.
            </p>
            <NewsletterForm />
          </div>
        </div>

        <div className="mt-12 border-t pt-6 text-center text-sm text-muted-foreground">
          © {year} ApexVPS. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
