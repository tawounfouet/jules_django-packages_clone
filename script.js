document.addEventListener('DOMContentLoaded', () => {
    // Handling Search Bar Focus Outline Simulation
    const searchInput = document.querySelector('input[placeholder="Search Django packages..."]');
    const inputGroupTexts = document.querySelectorAll('.input-group-text');

    if (searchInput) {
        searchInput.addEventListener('focus', () => {
            inputGroupTexts.forEach(el => {
                el.style.borderColor = 'var(--primary)';
            });
            searchInput.style.borderColor = 'var(--primary)';
        });

        searchInput.addEventListener('blur', () => {
            inputGroupTexts.forEach(el => {
                el.style.borderColor = '#e5e7eb';
            });
            searchInput.style.borderColor = '#e5e7eb';
        });
    }

    // Horizontal Scrolling for Category Tags
    const tagsContainer = document.getElementById('category-tags-container');
    if (tagsContainer) {
        let isDown = false;
        let startX;
        let scrollLeft;

        tagsContainer.addEventListener('mousedown', (e) => {
            isDown = true;
            tagsContainer.style.cursor = 'grabbing';
            startX = e.pageX - tagsContainer.offsetLeft;
            scrollLeft = tagsContainer.scrollLeft;
        });

        tagsContainer.addEventListener('mouseleave', () => {
            isDown = false;
            tagsContainer.style.cursor = 'auto';
        });

        tagsContainer.addEventListener('mouseup', () => {
            isDown = false;
            tagsContainer.style.cursor = 'auto';
        });

        tagsContainer.addEventListener('mousemove', (e) => {
            if (!isDown) return;
            e.preventDefault();
            const x = e.pageX - tagsContainer.offsetLeft;
            const walk = (x - startX) * 2; // scroll speed multiplier
            tagsContainer.scrollLeft = scrollLeft - walk;
        });

        // Add support for wheel scrolling
        tagsContainer.addEventListener('wheel', (e) => {
            if (e.deltaY !== 0) {
                e.preventDefault();
                tagsContainer.scrollLeft += e.deltaY;
            }
        }, { passive: false });
    }

    // Keyboard shortcut for search (Cmd/Ctrl + /)
    document.addEventListener('keydown', (e) => {
        if ((e.metaKey || e.ctrlKey) && e.key === '/') {
            e.preventDefault();
            if (searchInput) {
                searchInput.focus();
            }
        }
    });

    // Handling generic Search Inputs focus for the new pages
    const secondarySearchInputs = document.querySelectorAll('input[type="text"][placeholder*="Search"]');

    secondarySearchInputs.forEach(input => {
        // Skip the main one handled above
        if (input.placeholder === "Search Django packages...") return;

        const parentGroup = input.closest('.input-group');
        if (parentGroup) {
            const groupText = parentGroup.querySelector('.input-group-text');

            input.addEventListener('focus', () => {
                if (groupText) groupText.style.borderColor = 'var(--primary)';
                input.style.borderColor = 'var(--primary)';
                parentGroup.style.borderColor = 'var(--primary)';
            });

            input.addEventListener('blur', () => {
                if (groupText) groupText.style.borderColor = '#dee2e6';
                input.style.borderColor = '#dee2e6';
                parentGroup.style.borderColor = '#dee2e6';
            });
        }
    });
});
