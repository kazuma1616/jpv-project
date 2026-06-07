document.addEventListener('DOMContentLoaded', () => {
    
    // ==========================================
    // 1. 頂部滑動閱讀進度條
    // ==========================================
    window.addEventListener('scroll', () => {
        const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (winScroll / height) * 100;
        document.getElementById('progressBar').style.width = scrolled + '%';
    });

    // ==========================================
    // 2. 深色/淺色模式流暢切換 (預設進入日光模式)
    // ==========================================
    const themeToggle = document.getElementById('themeToggle');
    const currentTheme = localStorage.getItem('theme') || 'light';
    
    if (currentTheme === 'dark') {
        document.body.setAttribute('data-theme', 'dark');
    } else {
        document.body.removeAttribute('data-theme'); 
    }

    themeToggle.addEventListener('click', () => {
        let theme = 'light';
        if (!document.body.hasAttribute('data-theme')) {
            document.body.setAttribute('data-theme', 'dark');
            theme = 'dark';
        } else {
            document.body.removeAttribute('data-theme');
        }
        localStorage.setItem('theme', theme);
    });

    // ==========================================
    // 3. 返回頂部小按鈕
    // ==========================================
    const backToTopBtn = document.getElementById('backToTop');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 400) {
            backToTopBtn.classList.add('show');
        } else {
            backToTopBtn.classList.remove('show');
        }
    });

    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // ==========================================
    // 4. 圖片點擊全螢幕放大系統 (Lightbox)
    // ==========================================
    const modal = document.getElementById('lightboxModal');
    const modalImg = document.getElementById('lightboxImage');
    const captionText = document.getElementById('lightboxCaption');
    const closeBtn = document.querySelector('.close-lightbox');

    const targets = document.querySelectorAll('.lightbox-target');
    
    targets.forEach(img => {
        img.addEventListener('click', function() {
            modal.style.display = "block";
            modalImg.src = this.src;
            
            const parent = this.parentElement;
            const captionElement = parent.querySelector('.caption');
            if (captionElement) {
                captionText.innerHTML = captionElement.innerHTML;
            } else {
                captionText.innerHTML = this.alt;
            }
        });
    });

    // 關閉燈箱的涵式
    const closeModal = () => {
        modal.style.display = "none";
    };

    closeBtn.addEventListener('click', closeModal);

    // 修正點擊邏輯：只有點到背景遮罩（modal）本身才關閉，點到圖片（modalImg）不關閉
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.style.display === "block") {
            closeModal();
        }
    });
});