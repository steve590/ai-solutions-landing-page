document.addEventListener('DOMContentLoaded', () => {
    const mobileNavToggle = document.getElementById('mobileNavToggle');
    const mobileNav = document.getElementById('mobileNav');
    const mobileNavLinks = mobileNav.querySelectorAll('a');

    mobileNavToggle.addEventListener('click', () => {
        mobileNav.classList.toggle('active');
    });

    // Close mobile nav when a link is clicked
    mobileNavLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileNav.classList.remove('active');
        });
    });

    // Optional: Close mobile nav if clicked outside (advanced)
    document.addEventListener('click', (event) => {
        if (!mobileNav.contains(event.target) && !mobileNavToggle.contains(event.target) && mobileNav.classList.contains('active')) {
            mobileNav.classList.remove('active');
        }
    });
});