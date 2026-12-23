"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { links } from "@/app/constants/appConstants";
import { Button } from "../ui";

gsap.registerPlugin(useGSAP);

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const tl = useRef<gsap.core.Timeline | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
  if (!open) return;

  const html = document.documentElement;
  html.style.overflow = "hidden";
  document.body.style.overflow = "hidden";

  // close the menu if the screen becomes desktop size
  const desktop = window.matchMedia("(min-width: 768px)");
  const onChange = () => desktop.matches && setOpen(false);
  desktop.addEventListener("change", onChange);

  return () => {
    html.style.overflow = "";
    document.body.style.overflow = "";
    desktop.removeEventListener("change", onChange);
  };
}, [open]);

  // 1. Build the timeline once
  useGSAP(
    () => {
      gsap.set(".bar-top", { y: -6 });
      gsap.set(".bar-bottom", { y: 6 });

      tl.current = gsap
        .timeline({ paused: true })
        // icon: lines meet, then form an X
        .to(".bar-top, .bar-bottom", { y: 0, duration: 0.2, ease: "power2.in" })
        .to(".bar-mid", { scaleX: 0, duration: 0.2 }, "<")
        .to(".bar-top", { rotation: 45, duration: 0.35, ease: "back.out(2)" })
        .to(".bar-bottom", { rotation: -45, duration: 0.35, ease: "back.out(2)" }, "<")
        // panel: circular reveal from the top right
        .fromTo(
          ".mobile-menu",
          { autoAlpha: 0, clipPath: "circle(0% at 92% 0%)" },
          { autoAlpha: 1, clipPath: "circle(150% at 92% 0%)", duration: 0.6, ease: "power3.inOut" },
          0.1
        )
        // links: one by one
        .fromTo(
          ".menu-item",
          { x: 40, opacity: 0 },
          { x: 0, opacity: 1, duration: 0.4, stagger: 0.07, ease: "power3.out" },
          "-=0.3"
        );
    },
    { scope: headerRef }
  );

  // 2. Play or reverse when state changes
  useGSAP(
    () => {
      if (open) tl.current?.timeScale(1).play();
      else tl.current?.timeScale(1.5).reverse(); // close a bit faster
    },
    { dependencies: [open] }
  );

  return (
    <header
      ref={headerRef}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? "py-3" : "py-5"
      }`}
    >
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <nav
          className={`flex items-center justify-between rounded-2xl px-4 py-3 transition-all duration-500 ${
            scrolled ? "glass-strong glow-soft" : "border border-transparent"
          }`}
        >
          <a href="#home" className="group flex items-center gap-2.5">
            <span className="font-display text-lg font-bold tracking-tight text-foreground">
              Nee<span className="text-gradient">raj</span>
            </span>
          </a>

          <div className="hidden items-center gap-1 md:flex">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="group relative rounded-lg px-4 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
              >
                {l.label}
                <span className="absolute inset-x-3 -bottom-0.5 h-px scale-x-0 bg-linear-to-r from-violet-500 to-cyan-300 transition-transform duration-300 group-hover:scale-x-100" />
              </a>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <Button
              asChild
              variant="glow"
              size="sm"
              className="hidden sm:inline-flex gap-2 rounded-xl px-5 py-2.5 text-sm hover:scale-105 active:scale-95"
            >
              <a href="#contact">
                Hire Me
                <span className="size-1.5 animate-pulse rounded-full bg-cyan-400" />
              </a>
            </Button>
            <button
              onClick={() => setOpen((v) => !v)}
              className="relative flex h-10 w-10 items-center justify-center rounded-xl glass text-foreground md:hidden"
              aria-label="Toggle menu"
              aria-expanded={open}
            >
              <span className="bar-top absolute h-0.5 w-5 rounded-full bg-current" />
              <span className="bar-mid absolute h-0.5 w-5 rounded-full bg-current" />
              <span className="bar-bottom absolute h-0.5 w-5 rounded-full bg-current" />
            </button>
          </div>
        </nav>

        <div className="mobile-menu invisible absolute inset-x-5 top-full mt-2 flex flex-col gap-1 rounded-2xl glass-strong p-3 sm:inset-x-8 md:hidden">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="menu-item rounded-lg px-4 py-2.5 text-sm font-medium transition-colors hover:bg-white/5 text-foreground"
            >
              {l.label}
            </a>
          ))}
          <div className="menu-item">
            <Button asChild variant="default" className="mt-1 w-full text-sm">
              <a href="#contact" onClick={() => setOpen(false)} className="text-white!">
                Hire Me
              </a>
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}