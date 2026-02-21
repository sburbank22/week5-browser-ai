const toggle = document.getElementById('themeToggle');

// Sync button to the state the inline head script already applied
function syncButton() {
    const isDark = document.documentElement.classList.contains('dark');
    toggle.setAttribute('aria-pressed', String(isDark));
    toggle.textContent = isDark ? 'Light mode' : 'Dark mode';
}
syncButton();

// Toggle on click and save preference
toggle.addEventListener('click', () => {
    const isDark = document.documentElement.classList.toggle('dark');
    toggle.setAttribute('aria-pressed', String(isDark));
    toggle.textContent = isDark ? 'Light mode' : 'Dark mode';
    try { localStorage.setItem('theme', isDark ? 'dark' : 'light'); } catch (e) {}
});

// If the OS theme changes and user has no saved preference, follow it
window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
    try { if (localStorage.getItem('theme')) return; } catch (err) {}
    document.documentElement.classList.toggle('dark', e.matches);
    syncButton();
});
