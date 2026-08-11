# AI Usage Documentation

## InAmigos Foundation — "Every Child Deserves a Chance" Campaign Website

This document describes how AI tools were used in the development of this internship project, as required by the submission guidelines.

---

## AI Tools Used

### 1. Cursor (Composer AI Agent)
**Role:** AI-assisted website development and implementation

Used for:
- Project structure and file organization
- HTML semantic markup for all 10 sections and footer
- CSS design system (color palette, typography, responsive layouts)
- JavaScript for interactions (navbar, animations, form validation, counters)
- Content drafting for campaign copy (problem statement, story, program descriptions)
- Quality checks and accessibility considerations

### 2. Cursor Image Generation
**Role:** AI-generated campaign photography

Used for:
- Hero image: children studying together in a community learning space
- Story section: student reading with focus
- Gallery images: volunteers teaching, learning materials, group learning, mentorship, community event

All images were generated with documentary/editorial photography prompts to achieve an authentic humanitarian aesthetic. Image URLs are stored locally in `assets/images/` and can be replaced with official InAmigos Foundation photographs before publication.

---

## What AI Was Used For

| Area | AI Contribution |
|------|-----------------|
| **Website structure** | Full page architecture, section ordering, semantic HTML |
| **UI design** | Color system, typography hierarchy, spacing, editorial layouts |
| **Content drafting** | Campaign copy, section headings, supporting text, pull quote |
| **Code generation** | HTML, CSS, JavaScript (no frameworks) |
| **Visual generation** | 7 campaign photographs via AI image generation |

---

## What Was Not AI-Generated

- Placeholder statistics and campaign figures (clearly marked in HTML comments for replacement)
- Contact information and social media links (placeholder values only)
- Donation link (`#donation-link` placeholder)
- Form backend (front-end validation only; backend endpoint to be connected later)

---

## Notes for Reviewers

This project demonstrates intentional use of AI as a development accelerator while maintaining human-directed design decisions: editorial typography over card grids, warm humanitarian palette over generic gradients, and documentary-style imagery over stock-photo aesthetics. All placeholder data is clearly marked in the source code for replacement before any public launch.
