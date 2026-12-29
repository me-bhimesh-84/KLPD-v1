# Kalpdrishya Season 02 Home-Page Prototype Plan

## Objective

Build a polished, mobile-first single-page prototype for **Kalpdrishya Season 02** in the existing React 19 + Vite 8 + Tailwind CSS v4 project. The prototype should translate the PRD’s midnight-indigo, neon, halftone, editor-timeline visual language into a cohesive scrolling experience that demonstrates the registration-phase home page.

The result should feel complete enough for visual and interaction review while making it explicit that dates, prizes, logos, registration URL, contact details, and source poster artwork are sample content rather than launch-ready data.

## Confirmed Decisions

- Use the event spelling **Kalpdrishya** throughout.
- Build only the **home-page prototype**.
- Do not build the standalone rules page, live-event phase, film gallery, film detail pages, analytics, CMS, or backend.
- Use realistic sample event content instead of blocking on final event details.
- Because no poster layers, footage, or brand logos exist in the repository, create an original poster-inspired composition from CSS, inline SVG, type, shapes, halftone patterns, and simple filmmaker silhouettes. Do not imply that placeholder marks are official logos.
- Stay within the existing Vite/React/Tailwind stack. Avoid animation and icon dependencies; use CSS, SVG, `IntersectionObserver`, pointer events, and lightweight React state.

## Prototype Content Assumptions

Centralize all replaceable content so reviewers can distinguish design decisions from sample data:

- Registration closes: **18 January 2027**
- Challenge window: **24–27 January 2027**
- Results: **2 February 2027**
- Team size: **3–6 students**
- Entry fee: **₹499 per team**
- Sample prize pool: **₹50,000**
- Eligibility: currently enrolled college students
- Organizer label: **Social Media Cell**
- Sponsor label: **SiliconTech**
- Sample Instagram handle: **@kalpdrishya**
- Sample contact: **hello@kalpdrishya.in**
- Registration URL remains intentionally unset. Register actions open an accessible prototype notice rather than navigating to a fabricated form.

Include a small “Prototype content” label near event logistics or in the footer so sample values cannot be mistaken for approved event information.

## Information Architecture

The single page will contain:

1. **Intro loader**
   - First visit: WRITE → SHOOT → EDIT sequence, approximately 3.5–4.5 seconds.
   - Returning visit: short wordmark flash based on `localStorage`.
   - Persistent Skip control.
   - Reduced-motion users get a brief static wordmark instead.

2. **Sticky utility header**
   - Compact SMC text mark on the left.
   - Sound, reduce-motion, and menu controls on the right.
   - Sound defaults off and only produces subtle synthesized UI ticks after explicit opt-in.
   - Controls remain usable over every section.

3. **Hero**
   - Large custom-composed `कALPDRISHYA` wordmark, “Season 02,” and “72 Hours Filmmaking Challenge.”
   - Primary Register CTA and secondary “See the challenge” anchor.
   - Hero art built from layered filmstrip, waveform, camera-frame, halftone, timecode, and silhouette elements.
   - Pointer/touch movement gently shifts the dot field; no device-orientation permission flow in this prototype.

4. **Challenge statement**
   - “Got ideas? Let’s make ’em move.”
   - Concise explanation of the inter-college 72-hour filmmaking challenge.
   - Oversized filmstrip “7” motif crossing the section.

5. **Four-track timeline**
   - Cut / Video Editing
   - Design / Graphic Design
   - Write / Content Writing
   - Think / Media Strategy
   - Desktop uses a sticky horizontal clip rail with a scroll-position playhead.
   - Mobile uses vertically stacked clips and a fixed side playhead to avoid fragile horizontal scroll-jacking.
   - Active clip expands and receives its assigned neon accent.

6. **72-hour story**
   - A responsive sticky scene showing Hour 00, 12, 36, 60, and 72 milestones.
   - Stages: brief, write, shoot, edit/design, submit.
   - Filmstrip “7” and waveform “2” assemble through transforms and SVG stroke drawing.
   - Mobile/reduced-motion version becomes a readable stacked milestone list.

7. **Prizes and key dates**
   - Sample prize pool, team size, entry fee, and key dates on taped, slightly rotated cards.
   - Timecode-style labels.
   - Register CTA opens the prototype notice.

8. **Presented by / Season 01 proof**
   - Text-based placeholder identity blocks for SMC and SiliconTech, clearly marked for replacement with approved SVG assets.
   - Sample recap metrics such as teams, colleges, and films, labeled as illustrative.

9. **FAQ teaser**
   - Five accessible accordion items covering eligibility, team structure, required outputs, judging, and submission.
   - One item open at a time; buttons expose `aria-expanded` and connect to labelled panels.
   - A “Full rules coming soon” treatment replaces the unavailable rules-page link.

10. **Final frame footer**
    - “THE END” halftone title.
    - Large Register CTA.
    - Sample Instagram and contact values presented as placeholders, not active external destinations.
    - Organizer/sponsor labels and prototype disclaimer.

11. **Bottom-sheet menu**
    - Opens from the persistent Menu button.
    - Anchor links appear as editor clips for Challenge, Tracks, 72 Hours, Prizes, FAQ, and Register.
    - Current section is reflected with a yellow playhead.
    - Close button, Escape support, scroll lock, initial focus, focus trap, and focus restoration.

12. **Prototype registration notice**
    - Accessible modal explaining that the real Google Form URL is pending.
    - Used consistently by every Register CTA.
    - Easy to replace later with a real external URL in the centralized content object.

## Visual System

### Color tokens

Define theme variables in `src/index.css`:

- `--ink-900: #140b2e`
- `--ink-700: #24164d`
- `--violet: #8b3dff`
- `--magenta: #ff2e9a`
- `--cyan: #22e4f5`
- `--yellow: #ffe21f`
- `--paper: #f4eeff`

Reserve yellow for wordmark emphasis, active playheads, and calls to action. Use violet, magenta, and cyan mainly for outlines, glow, dots, and track accents rather than large body-text areas.

### Typography

Load public Google fonts in the global stylesheet:

- **Bebas Neue** for major display headings.
- **Inter** for body text and controls.
- **Space Mono** for timecodes and technical labels.
- **Noto Sans Devanagari** for the `क` graphic accent.

Keep body copy at least 16px on mobile. Use wide tracking selectively for labels, not long body copy.

### Texture and illustration

- Build reusable halftone utilities with layered radial gradients and masks.
- Use hard-edged panels, registration marks, crop marks, tape strips, grain, and offset cyan/magenta shadows.
- Create decorative SVG/CSS elements as components rather than embedding one large inaccessible image.
- Keep all decorative graphics `aria-hidden`; important headings remain solid HTML text.
- Avoid photography or remote media so the prototype remains deterministic, fast, and self-contained.

## Component and Data Structure

Refactor `src/App.tsx` into the page composition and add a small component/data structure:

- `src/data/event.ts`
  - Typed event details, navigation items, tracks, milestones, date cards, metrics, and FAQs.
  - `registrationUrl` left empty to trigger prototype mode.
- `src/components/Header.tsx`
- `src/components/IntroLoader.tsx`
- `src/components/MenuSheet.tsx`
- `src/components/RegistrationNotice.tsx`
- `src/components/HalftoneField.tsx`
- `src/components/PosterArtwork.tsx`
- `src/components/TracksTimeline.tsx`
- `src/components/HoursStory.tsx`
- `src/components/FaqAccordion.tsx`
- `src/components/SectionLabel.tsx`
- `src/hooks/useActiveSection.ts`
- `src/hooks/useReducedMotion.ts`

Keep section-specific markup in `App.tsx` where extracting it would not improve readability. Avoid a generic component system beyond the repeated primitives above.

## Interaction Implementation

### Scroll and active-section behavior

- Use native scrolling and CSS `position: sticky`; do not add smooth-scroll interception.
- Use `IntersectionObserver` to track the current section for the menu playhead.
- Use passive scroll/pointer listeners and `requestAnimationFrame` only where continuous progress is required.
- Derive timeline and 72-hour scene progress from element bounds, writing progress to CSS custom properties to minimize React rerenders.

### Loader persistence

- Store a versioned key such as `kalpdrishya:intro-seen:v1`.
- Skip immediately on user action.
- Always release page scroll and remove timers during cleanup.
- Do not wait on external media.

### Preference controls

- Initialize reduced motion from `prefers-reduced-motion`.
- Let the visible control override it for the current session and persist the preference locally.
- Sound defaults off, persists locally, and uses the Web Audio API only after the user toggles it on.
- If Web Audio is unavailable, the visual state remains functional without errors.

### Registration behavior

- Centralize a `handleRegister` action:
  - If a real URL is configured later, open it in a new tab with `noopener,noreferrer`.
  - Otherwise open the prototype registration notice.
- This prevents dead links while making production wiring a one-line content change.

## Responsive Behavior

- Design from 360px mobile width upward.
- Hero typography uses `clamp()` and remains legible without horizontal clipping.
- Decorative layers are reduced below 768px.
- Tracks switch from the desktop sticky horizontal composition to a vertical timeline on mobile.
- The 72-hour pinned scene becomes shorter on tablets and non-sticky on narrow/reduced-motion layouts.
- Menu occupies most of the viewport on mobile and approximately 70% on desktop.
- All touch targets are at least 44×44px; Register CTAs are at least 56px tall.
- Respect safe-area insets for the sticky header, bottom sheet, and footer CTA.

## Accessibility

- Use semantic landmarks, a logical heading hierarchy, and a skip-to-content link.
- Make menu and registration dialogs modal with labelled titles, keyboard trapping, Escape support, and restored focus.
- Keep all controls keyboard operable with a clearly visible cyan focus ring.
- Set appropriate `aria-current`, `aria-expanded`, `aria-controls`, `role="dialog"`, and live-region messaging.
- Ensure no essential text is represented only by halftone, SVG, animation, or color.
- Remove sticky/pinned transforms, loader sequencing, dot-field response, and SVG drawing when reduced motion is active.
- Avoid flashes and rapid glitches.
- Preserve at least WCAG AA contrast for body copy and controls.

## Performance Guardrails

- Add no runtime dependencies.
- Use CSS/SVG instead of image/video payloads.
- Pause continuous visual updates when the hero is outside the viewport or the document is hidden.
- Limit halftone density and decorative DOM count on mobile.
- Prefer transform and opacity animation; avoid layout-triggering animation.
- Keep all listeners cleaned up and passive where applicable.
- Ensure the page remains understandable with JavaScript motion disabled.

## Files to Change

- Modify `src/App.tsx`.
- Expand `src/index.css` with font imports, theme tokens, base styles, halftone utilities, animation keyframes, reduced-motion rules, and small custom styles not expressed clearly in Tailwind.
- Add `src/data/event.ts`.
- Add the focused components and hooks listed above under `src/components/` and `src/hooks/`.
- Do not modify Vite configuration, add backend services, or introduce routing.

## Verification

1. Run the repository formatter through its prescribed entry point: `.figma/make/format`.
2. Run `pnpm build` because this is a broad multi-component implementation.
3. Confirm the build produces no TypeScript or JSX errors.
4. Manually review the existing Make preview at mobile and desktop widths for:
   - Loader completion and Skip behavior.
   - Returning-visit loader behavior.
   - Header controls and section navigation.
   - Menu focus trap, Escape close, scroll lock, and focus restoration.
   - Timeline and 72-hour progress behavior in both responsive modes.
   - Accordion keyboard behavior.
   - Registration notice from every CTA.
   - Reduced-motion layout preserving all content.
   - No horizontal overflow at 360px.
5. Verify the browser console only if a concrete preview failure appears.

## Acceptance Criteria

- The page contains all agreed home-page prototype sections and reads as one coherent cinematic editorial experience.
- The first mobile viewport clearly communicates the event, 72-hour premise, sample timing, and Register action.
- Every Register CTA behaves consistently without relying on a fake external form.
- Navigation and dialogs are fully keyboard operable.
- The layout works at 360px mobile and wide desktop sizes without clipped essential content.
- Reduced motion changes the experience to a complete, static presentation rather than merely stopping animations mid-state.
- Sample data and placeholder identities are visibly identified as prototype content.
- No backend, router, CMS, gallery, standalone rules page, or live-event functionality is introduced.
- The prescribed formatter and production build complete successfully.
