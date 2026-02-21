# Build Plan: Dark Mode Toggle

## Feature Goal

Add a Dark Mode toggle to a simple HTML/CSS/JS site with persistence.

## Implementation Steps

1. Add a `.dark` selector that overrides the existing CSS custom properties with dark theme values.

   - Test: Manually add `class="dark"` to `<html>` in DevTools and confirm the theme switches.

2. Wire up the toggle button in `js/script.js` to toggle the `dark` class on `<html>`.

   - Test: Click the button and confirm the theme switches and updates aria-pressed.

3. Persist the theme preference using `localStorage` and restore it on page load.

   - Test: Toggle to dark, refresh the page, confirm it remains dark.

4. If no saved preference exists, respect `prefers-color-scheme` using `matchMedia`.

   - Test: Clear localStorage and confirm the theme follows system settings.

5. Add transitions and polish styling for smooth theme changes.
   - Test: Confirm transitions are smooth and no flicker occurs.
