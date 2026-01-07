document.addEventListener('DOMContentLoaded', () => {
    const addBtn = document.getElementById('add-btn');
    const modalOverlay = document.getElementById('modal-overlay');
    const closeModal = document.getElementById('close-modal');
    const linkForm = document.getElementById('link-form');
    const linksGrid = document.getElementById('links-grid');
    const emptyState = document.getElementById('empty-state');
    const searchInput = document.getElementById('search-input');

    let links = JSON.parse(localStorage.getItem('quick-links')) || [];

    // Initialize
    renderLinks();

    // Show/Hide Modal
    addBtn.addEventListener('click', () => {
        modalOverlay.classList.remove('hidden');
        document.getElementById('link-name').focus();
    });

    closeModal.addEventListener('click', () => {
        modalOverlay.classList.add('hidden');
        linkForm.reset();
    });

    modalOverlay.addEventListener('click', (e) => {
        if (e.target === modalOverlay) {
            modalOverlay.classList.add('hidden');
            linkForm.reset();
        }
    });

    // Form Submission
    linkForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const name = document.getElementById('link-name').value;
        let url = document.getElementById('link-url').value;

        // Add protocol if missing
        if (!/^https?:\/\//i.test(url)) {
            url = 'https://' + url;
        }

        const newLink = {
            id: Date.now(),
            name,
            url
        };

        links.unshift(newLink);
        saveLinks();
        renderLinks();

        modalOverlay.classList.add('hidden');
        linkForm.reset();
    });

    // Search functionality
    searchInput.addEventListener('input', (e) => {
        const term = e.target.value.toLowerCase();
        const filtered = links.filter(link =>
            link.name.toLowerCase().includes(term) ||
            link.url.toLowerCase().includes(term)
        );
        renderLinks(filtered);
    });

    function saveLinks() {
        localStorage.setItem('quick-links', JSON.stringify(links));
    }

    function deleteLink(id) {
        links = links.filter(link => link.id !== id);
        saveLinks();
        renderLinks();
    }

    function getFavicon(url) {
        try {
            const domain = new URL(url).hostname;
            return `https://www.google.com/s2/favicons?sz=64&domain=${domain}`;
        } catch (e) {
            return '';
        }
    }

    function renderLinks(linksToRender = links) {
        linksGrid.innerHTML = '';

        if (linksToRender.length === 0) {
            emptyState.classList.remove('hidden');
            return;
        }

        emptyState.classList.add('hidden');

        linksToRender.forEach(link => {
            const card = document.createElement('div');
            card.className = 'link-card';

            const initial = link.name.charAt(0).toUpperCase();

            card.innerHTML = `
                <a href="${link.url}" target="_blank" class="link-info">
                    <div class="link-icon">${initial}</div>
                    <div class="link-details">
                        <h3>${link.name}</h3>
                        <p>${link.url.replace(/^https?:\/\//, '')}</p>
                    </div>
                </a>
                <button class="delete-btn" aria-label="Delete link">
                    <svg viewBox="0 0 24 24" width="20" height="20"><path fill="currentColor" d="M19,4H15.5L14.5,3H9.5L8.5,4H5V6H19V4M6,19A2,2 0 0,0 8,21H16A2,2 0 0,0 18,19V7H6V19Z" /></svg>
                </button>
            `;

            // Handle delete
            const delBtn = card.querySelector('.delete-btn');
            delBtn.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                if (confirm(`Delete "${link.name}"?`)) {
                    deleteLink(link.id);
                }
            });

            linksGrid.appendChild(card);
        });
    }
});
