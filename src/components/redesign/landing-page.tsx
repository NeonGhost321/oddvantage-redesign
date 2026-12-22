/**
 * LandingPage — MotionSites-inspired ODD-Vantage landing.
 * Calm dark near-black stage, single accent (#8b5cf6), tokenized type/space/radius/motion.
 * Follows design-ui principles: no emoji, no loud gradients, concentric radii, shadcn-style primitives.
 */

import { useEffect, useState } from "react";
import { ApolloLogo, ParentBrandPill } from "../logo";
import { asset } from "../../lib/asset";

const MAIN_SITE = "https://neonghost321.github.io/oddvantage-live";

export function LandingPage() {
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setRevealed(true), 300);
    return () => clearTimeout(t);
  }, []);

  const navLinks = [
    { label: "About", href: `${MAIN_SITE}/about/` },
    { label: "FAQ", href: `${MAIN_SITE}/faq/` },
    { label: "Privacy", href: `${MAIN_SITE}/privacy/` },
    { label: "Terms", href: `${MAIN_SITE}/terms/` },
  ];

  return (
    <div className="redesign-landing min-h-screen w-full bg-[var(--ms-color-bg)] text-[var(--ms-color-fg)] font-sans antialiased overflow-x-hidden">
      {/* Fixed nav */}
      <nav
        className="fixed top-0 left-0 right-0 z-40 flex items-center justify-between px-6 py-4"
        style={{
          backdropFilter: "blur(12px)",
          backgroundColor: "color-mix(in oklab, var(--ms-color-bg) 60%, transparent)",
          borderBottom: `1px solid var(--ms-color-border)`,
        }}
      >
        <a href="#top" className="flex items-center gap-3" aria-label="ODD-Vantage home">
          <img src={asset("odd-only.png")} alt="" className="h-7 w-auto" aria-hidden="true" />
          <span className="text-lg font-medium tracking-[-0.02em] text-[var(--ms-color-fg)]">ODD-Vantage</span>
        </a>
        <div className="hidden md:flex items-center gap-8 text-xs font-medium tracking-[-0.01em]">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-[var(--ms-color-fg-muted)] hover:text-[var(--ms-color-fg)] transition-colors duration-150"
            >
              {link.label}
            </a>
          ))}
        </div>
        <div className="flex items-center gap-3">
          <a
            href={`${MAIN_SITE}/auth/`}
            className="inline-flex items-center h-9 px-3.5 rounded-[var(--ms-radius-lg)] border border-[var(--ms-color-border)] bg-transparent text-[var(--ms-color-fg-muted)] text-xs font-medium hover:bg-[var(--ms-color-bg-elevated)] transition-colors duration-150"
          >
            Log in
          </a>
          <a
            href={`${MAIN_SITE}/home/`}
            className="inline-flex items-center h-9 px-4 rounded-[var(--ms-radius-lg)] bg-[var(--ms-color-accent)] text-[var(--ms-color-accent-fg)] text-xs font-medium hover:opacity-90 transition-opacity duration-150"
          >
            Get started
          </a>
        </div>
      </nav>

      {/* Hero */}
      <section id="top" className="relative pt-32 pb-24 px-6 md:pt-48 md:pb-32 md:px-12">
        <div className="max-w-[720px] mx-auto text-center">
          <div
            className="flex justify-center mb-6"
            style={{
              opacity: revealed ? 1 : 0,
              transform: revealed ? "translateY(0)" : "translateY(12px)",
              transition: "all 500ms cubic-bezier(0.22, 1, 0.36, 1)",
            }}
          >
            <ParentBrandPill />
          </div>
          <span
            className="inline-block mb-6 px-3 py-1.5 rounded-full border border-[var(--ms-color-border)]/50 bg-[var(--ms-color-bg-elevated)] text-[var(--ms-color-fg-muted)] text-[var(--ms-text-xs)] font-medium tracking-[-0.01em] uppercase"
            style={{ letterSpacing: "-0.01em" }}
          >
            Sports intelligence · Model vs market
          </span>
          <h1
            className="text-[clamp(2.5rem,5vw,4rem)] font-medium tracking-[-0.03em] leading-[1.1] text-[var(--ms-color-fg)] mb-6"
            style={{
              opacity: revealed ? 1 : 0,
              transform: revealed ? "translateY(0)" : "translateY(12px)",
              transition: "all 500ms cubic-bezier(0.22, 1, 0.36, 1)",
            }}
          >
            See beyond the odds.
          </h1>
          <p
            className="text-[clamp(1rem,2vw,1.25rem)] leading-[1.6] text-[var(--ms-color-fg-muted)] mb-10 max-w-[48ch] mx-auto"
            style={{
              opacity: revealed ? 1 : 0,
              transform: revealed ? "translateY(0)" : "translateY(12px)",
              transition: "all 500ms cubic-bezier(0.22, 1, 0.36, 1) 100ms",
              transitionDelay: "100ms",
            }}
          >
            Model probabilities, market comparison and research for people who want the reasoning, not a tip.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a
              href={`${MAIN_SITE}/home/`}
              className="flex-1 inline-flex items-center justify-center h-11 px-6 rounded-[var(--ms-radius-lg)] bg-[var(--ms-color-accent)] text-[var(--ms-color-accent-fg)] text-sm font-medium tracking-[-0.01em] hover:opacity-90 transition-opacity duration-150"
            >
              Enter the desk
            </a>
            <a
              href={`${MAIN_SITE}/about/`}
              className="flex-1 inline-flex items-center justify-center h-11 px-6 rounded-[var(--ms-radius-lg)] border border-[var(--ms-color-border)] bg-transparent text-[var(--ms-color-fg)] text-sm font-medium tracking-[-0.01em] hover:bg-[var(--ms-color-bg-elevated)] transition-colors duration-150"
            >
              About ODD-Vantage
            </a>
          </div>
        </div>
      </section>

      {/* Feature grid */}
      <section className="py-24 px-6 md:py-32 md:px-12 border-y border-[var(--ms-color-border)]/30">
        <div className="max-w-[1200px] mx-auto">
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Model vs market",
                desc: "Every selection shows our probability beside the market price, so the edge is visible.",
              },
              {
                title: "65K+ matches",
                desc: "Form, injuries and head-to-head data across 20+ leagues, surfaced in one calm research desk.",
              },
              {
                title: "Honest uncertainty",
                desc: "Risks and missing data stay in plain sight. Estimates only — never guaranteed outcomes.",
              },
            ].map((feature, i) => (
              <div
                key={feature.title}
                className="group p-6 rounded-[var(--ms-radius-lg)] border border-[var(--ms-color-border)]/40 bg-[var(--ms-color-bg-elevated)] hover:border-[var(--ms-color-border)]/60 transition-colors duration-200"
                style={{
                  opacity: revealed ? 1 : 0,
                  transform: revealed ? "translateY(0)" : "translateY(16px)",
                  transition: "all 500ms cubic-bezier(0.22, 1, 0.36, 1)",
                  transitionDelay: `${i * 80}ms`,
                }}
              >
                <h3 className="text-lg font-medium tracking-[-0.02em] text-[var(--ms-color-fg)] mb-2">{feature.title}</h3>
                <p className="text-sm leading-[1.6] text-[var(--ms-color-fg-muted)]">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA band */}
      <section className="py-24 px-6 md:py-32 md:px-12">
        <div className="max-w-[720px] mx-auto text-center">
          <h2 className="text-[clamp(2rem,4vw,3rem)] font-medium tracking-[-0.02em] text-[var(--ms-color-fg)] mb-4">
            Read the game, not the noise.
          </h2>
          <p className="text-[var(--ms-color-fg-muted)] text-sm mb-8 max-w-[42ch] mx-auto">
            The MotionSites-inspired ODD-Vantage experience is live at{" "}
            <code className="text-[var(--ms-color-accent)]">/redesign</code>.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a
              href="https://neonghost321.github.io/oddvantage-welcome/"
              className="inline-flex items-center justify-center h-11 px-8 rounded-[var(--ms-radius-lg)] border border-[var(--ms-color-accent)] bg-transparent text-[var(--ms-color-accent)] text-sm font-medium tracking-[-0.01em] hover:bg-[var(--ms-color-accent)]/10 transition-colors duration-150"
            >
              Watch the welcome
            </a>
            <a
              href={`${MAIN_SITE}/contact/`}
              className="inline-flex items-center justify-center h-11 px-8 rounded-[var(--ms-radius-lg)] border border-[var(--ms-color-border)] bg-transparent text-[var(--ms-color-fg)] text-sm font-medium tracking-[-0.01em] hover:bg-[var(--ms-color-bg-elevated)] transition-colors duration-150"
            >
              Get in touch
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-16 px-6 md:py-24 md:px-12 border-t border-[var(--ms-color-border)]/30">
        <div className="max-w-[1200px] mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex flex-col sm:flex-row items-center gap-4">
            <ApolloLogo className="h-7 w-auto opacity-90" />
            <span className="text-[var(--ms-color-fg-subtle)] text-xs tracking-[-0.01em] text-center sm:text-left">
              A product of ApolloT3ch Inc. · Limitless Creative
            </span>
          </div>
          <div className="flex items-center gap-6 text-xs text-[var(--ms-color-fg-subtle)]">
            <a href={`${MAIN_SITE}/about/`} className="hover:text-[var(--ms-color-fg)] transition-colors duration-150">About</a>
            <a href={`${MAIN_SITE}/faq/`} className="hover:text-[var(--ms-color-fg)] transition-colors duration-150">FAQ</a>
            <a href={`${MAIN_SITE}/contact/`} className="hover:text-[var(--ms-color-fg)] transition-colors duration-150">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
