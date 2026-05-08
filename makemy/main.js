document.addEventListener('DOMContentLoaded', () => {
    // Top Categories Selection
    const catItems = document.querySelectorAll('.top-categories .cat-item');
    catItems.forEach(item => {
        item.addEventListener('click', () => {
            catItems.forEach(c => c.classList.remove('active'));
            item.classList.add('active');

            // tiny bounce animation on click
            gsap.fromTo(item.querySelector('.cat-icon'),
                { scale: 0.9 },
                { scale: 1, duration: 0.3, ease: 'back.out(1.7)' }
            );
        });
    });

    // Bottom Navigation Selection
    const navItems = document.querySelectorAll('.bottom-nav .nav-item');
    navItems.forEach(item => {
        item.addEventListener('click', (e) => {
            navItems.forEach(n => n.classList.remove('active'));
            item.classList.add('active');

            // small pop animation
            gsap.fromTo(item.querySelector('i'),
                { y: -5, opacity: 0.5 },
                { y: 0, opacity: 1, duration: 0.3, ease: 'power2.out' }
            );

            // Allow default navigation to happen naturally
        });
    });

    // Sidebar Slide Logic with GSAP
    const menuBtn = document.getElementById('menu-btn');
    const sidebar = document.getElementById('sidebar');
    const overlay = document.getElementById('sidebar-overlay');
    const closeSlide = document.getElementById('close-sidebar-slide');

    let isSidebarOpen = false;

    const openSidebar = () => {
        if (!sidebar || !overlay || isSidebarOpen) return;
        isSidebarOpen = true;

        overlay.style.display = 'block';

        gsap.to(overlay, { opacity: 1, duration: 0.3, ease: 'power2.out' });
        gsap.to(sidebar, { left: '0%', duration: 0.4, ease: 'power3.out' });

        // stagger list items animation
        gsap.fromTo('.sidebar .list-item, .sidebar .quick-links',
            { x: -20, opacity: 0 },
            { x: 0, opacity: 1, duration: 0.4, stagger: 0.03, ease: 'power2.out', delay: 0.1 }
        );
    };

    const closeSidebar = () => {
        if (!isSidebarOpen) return;
        isSidebarOpen = false;

        gsap.to(overlay, {
            opacity: 0, duration: 0.3, ease: 'power2.in', onComplete: () => {
                overlay.style.display = 'none';
            }
        });
        gsap.to(sidebar, { left: '-100%', duration: 0.4, ease: 'power3.inOut' });
    };

    if (menuBtn) menuBtn.addEventListener('click', openSidebar);
    if (overlay) overlay.addEventListener('click', closeSidebar);

    // allow swiping left to close
    let initialX = null;
    if (sidebar) {
        sidebar.addEventListener('touchstart', (e) => {
            initialX = e.touches[0].clientX;
        });
        sidebar.addEventListener('touchmove', (e) => {
            if (!initialX) return;
            let currentX = e.touches[0].clientX;
            let diffX = initialX - currentX;

            // if swiped left more than 50px
            if (diffX > 50) {
                closeSidebar();
                initialX = null;
            }
        });
    }

    if (closeSlide) closeSlide.addEventListener('click', closeSidebar);
});
