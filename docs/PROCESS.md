# Process Reflection – Browser-Based AI Development

For this assignment, I built a Dark Mode toggle for a simple HTML/CSS/JS site. The feature allows users to switch between light and dark themes, saves the preference using localStorage, respects system-level theme settings when no preference is saved, and prevents a flash of incorrect theme on page load.

Using micro-iteration felt repetitive at times, but it was also useful. Breaking the feature into small steps made the process feel slower, especially when I had to stop and review after each change. However, it made debugging easier because each step was isolated and testable. If something broke, I knew exactly which change caused it.

During self-review, Claude mostly focused on edge cases and potential environment issues, such as handling localStorage errors and preventing flash-of-white before paint. It also pointed out accessibility considerations like syncing aria-pressed correctly. I did not notice major issues that it missed, but the review step helped confirm that the implementation was stable.

I have only used Claude in the browser, so I do not have direct CLI comparison experience. The browser-based workflow felt conversational and structured, but slightly disconnected from the coding environment since I had to switch between Claude and VS Code.

I would use micro-iteration with self-review for UI features, state management, or anything involving multiple edge cases. For very small or simple changes, the full workflow might feel unnecessary.
