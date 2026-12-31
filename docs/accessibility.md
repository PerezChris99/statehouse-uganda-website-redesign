# Accessibility implementation target

Target: WCAG 2.2 AA and applicable NITA-U government website guidance. The application includes a skip link, semantic header/navigation/main/footer landmarks, visible keyboard focus, responsive navigation, language selector, adjustable text scale, high-contrast preference, link underline preference, reduced-motion CSS and forced-colours support. This is not a conformance claim. Manual keyboard and screen-reader review, axe-core page audits, contrast measurement and complete form validation tests remain required.

## Motion and parallax

The hero crossfade can be paused from the global **Accessibility and display preferences** panel using **Pause image and parallax motion**. This preference is stored with local display settings and stops automatic hero transitions and CSS scroll-linked parallax. The operating-system reduced-motion preference independently disables automatic image changes and parallax. The hero has no visible play button, dots, arrows or image counter. The implementation does not change page scroll position or use scroll-jacking.

Frosted-glass surfaces are decorative only. Text remains in the normal document flow and can be selected, zoomed and read without transparency effects. The reduced-transparency and high-contrast settings remove blur and use more opaque surfaces.
