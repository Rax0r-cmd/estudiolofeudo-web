---
name: ESTUDIO LOFEUDO
description: Bespoke burgundy, wine, champagne gold, warm ivory, and ebony editorial design system for ESTUDIO LOFEUDO.
colors:
  burgundy: "#481f2b"
  wine: "#763847"
  champagne: "#c5a67d"
  champagne-bright: "#d7bc97"
  ivory: "#f5efe6"
  ivory-soft: "#ebe2d4"
  ebony: "#292321"
  ebony-muted: "#574d4a"
  error-red: "#f2b8b5"
typography:
  display:
    fontFamily: "Schibsted Grotesk, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif"
    fontSize: "5.25rem"
    fontWeight: 800
    lineHeight: 0.94
    letterSpacing: "-0.035em"
  display-serif:
    fontFamily: "Instrument Serif, Georgia, serif"
    fontSize: "5.25rem"
    fontWeight: 400
    lineHeight: 0.94
    letterSpacing: "-0.015em"
  headline:
    fontFamily: "Schibsted Grotesk, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif"
    fontSize: "4.75rem"
    fontWeight: 800
    lineHeight: 0.96
    letterSpacing: "-0.035em"
  title:
    fontFamily: "Schibsted Grotesk, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif"
    fontSize: "3.5rem"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "-0.03em"
  body:
    fontFamily: "Schibsted Grotesk, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.55
    letterSpacing: "0em"
  label:
    fontFamily: "Schibsted Grotesk, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 600
    lineHeight: 1.4
    letterSpacing: "0.03em"
rounded:
  none: "0px"
spacing:
  gutter: "clamp(1.5rem, 4vw, 4.5rem)"
  grid-gap: "clamp(1.25rem, 2.5vw, 2.5rem)"
components:
  top-header:
    backgroundColor: "{colors.burgundy}"
    textColor: "{colors.ivory}"
    rounded: "{rounded.none}"
  hero-cta:
    backgroundColor: "{colors.champagne}"
    textColor: "{colors.burgundy}"
    rounded: "{rounded.none}"
    padding: "0.95rem 1.65rem"
  submit-action:
    backgroundColor: "{colors.champagne}"
    textColor: "{colors.burgundy}"
    rounded: "{rounded.none}"
    padding: "1.15rem 1.5rem"
---

## Overview

Bespoke editorial design system for **ESTUDIO LOFEUDO**, built on Astro, Tailwind CSS v4, Custom CSS, GSAP/ScrollTrigger, and Lenis. It pairs deep burgundy (`#481F2B`), sophisticated wine (`#763847`), champagne gold (`#C5A67D`), warm ivory (`#F5EFE6`), and ebony (`#292321`) with `Schibsted Grotesk` + italic `Instrument Serif` typography and natural-color editorial photography.

## Colors

- **Deep Burgundy (`#481f2b`):** Institutional hero ground, scrolled header state, and confidential consultation closing spread.
- **Sophisticated Wine (`#763847`):** Manifesto spread, secondary headings, dossier metadata, and interactive hover states.
- **Warm Ivory (`#f5efe6` / `#ebe2d4`):** Practice Index and Criterion editorial spreads, portrait mat, and light typography on dark grounds.
- **Champagne Gold (`#c5a67d` / `#d7bc97`):** Primary CTAs, scroll progress hairline, animated nav underlines, active tab borders, and focus rings.
- **Ebony (`#292321` / `#574d4a`):** Body copy and structural hairline rules on light grounds.

## Typography

Self-hosted variable `Schibsted Grotesk` (`400–900`) paired with italic `Instrument Serif` (`400`) in `/Abogada/assets/fonts/`.

## Layout & Rhythm

Transparent fixed horizontal header (`TopHeader.astro`) transitioning to `#481f2b` on scroll. Alternates deep burgundy/wine institutional spreads with warm ivory editorial spreads.

## Elevation & Shapes

Zero shadows, zero gradients, zero blur/glassmorphism, and strict `0px` (`--rounded-none`) sharp corners across all components and frames.
