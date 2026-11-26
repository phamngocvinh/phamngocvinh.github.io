document.addEventListener("DOMContentLoaded", () => {
    // MathJax Config before it loads
    window.MathJax = {
        tex: {
            inlineMath: [['$', '$'], ['\\(', '\\)']],
            displayMath: [['$$', '$$'], ['\\[', '\\]']]
        },
        svg: {
            fontCache: 'global'
        }
    };

    const urlParams = new URLSearchParams(window.location.search);
    const paramLang = urlParams.get('lang');
    let currentLang = (paramLang === 'en' || paramLang === 'vi')
        ? paramLang
        : (localStorage.getItem('deeplott_wiki_lang') || 'vi');

    function applyLanguage(lang) {
        currentLang = lang === 'en' ? 'en' : 'vi';
        localStorage.setItem('deeplott_wiki_lang', currentLang);
        document.documentElement.setAttribute('data-lang', currentLang);
        document.documentElement.lang = currentLang;

        const titleEl = document.querySelector('title');
        if (titleEl) {
            const t = titleEl.getAttribute(`data-${currentLang}`);
            if (t) document.title = t;
        }

        document.querySelectorAll('.lang-btn').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.lang === currentLang);
        });

        if (window.MathJax && typeof window.MathJax.typesetPromise === 'function') {
            window.MathJax.typesetPromise().catch(() => {});
        }
    }

    const menuSections = [
        {
            groupVi: 'Tổng quan',
            groupEn: 'Overview',
            items: [
                { id: 'index', vi: 'Giới thiệu chung', en: 'Introduction', icon: 'fas fa-home', url: 'index.html' }
            ]
        },
        {
            groupVi: 'Phân tích (Analytics)',
            groupEn: 'Analytics',
            items: [
                { id: 'general', vi: 'Phân tích Tổng quan', en: 'General Overview', icon: 'fas fa-chart-pie', url: 'general.html' },
                { id: 'deep_dive', vi: 'Phân tích Chuyên sâu', en: 'Deep Dive', icon: 'fas fa-microscope', url: 'deep_dive.html' },
                { id: 'latest_draw', vi: 'Kỳ quay gần nhất', en: 'Latest Draw', icon: 'fas fa-history', url: 'latest_draw.html' },
                { id: 'special', vi: 'Số đặc biệt', en: 'Special Number', icon: 'fas fa-star', url: 'special.html' },
                { id: 'overdue', vi: 'Phân tích Gan', en: 'Overdue Analysis', icon: 'fas fa-hourglass-half', url: 'overdue.html' },
                { id: 'omission_pressure', vi: 'Áp lực Gan', en: 'Omission Pressure', icon: 'fas fa-fire', url: 'omission_pressure.html' },
                { id: 'relationships', vi: 'Mối quan hệ & Bộ số', en: 'Relationships & Sets', icon: 'fas fa-people-arrows', url: 'relationships.html' },
                { id: 'conflict_numbers', vi: 'Số kỵ nhau', en: 'Conflict Numbers', icon: 'fas fa-ban', url: 'conflict_numbers.html' },
                { id: 'follow_numbers', vi: 'Số theo sau', en: 'Follow Numbers', icon: 'fas fa-arrow-trend-up', url: 'follow_numbers.html' },
                { id: 'apriori', vi: 'Luật kết hợp Apriori', en: 'Apriori Association', icon: 'fas fa-project-diagram', url: 'apriori.html' },
                { id: 'chain', vi: 'Chuỗi Dẫn-Theo', en: 'Lead-Follow Chain', icon: 'fas fa-link', url: 'chain.html' },
                { id: 'consecutive', vi: 'Chuỗi liên tiếp', en: 'Consecutive Runs', icon: 'fas fa-layer-group', url: 'consecutive.html' },
                { id: 'modulo', vi: 'Khoảng cách & Modulo', en: 'Gaps & Modulo', icon: 'fas fa-percentage', url: 'modulo.html' },
                { id: 'ratios', vi: 'Tỷ lệ Chẵn/Lẻ & Lớn/Nhỏ', en: 'Odd/Even & High/Low', icon: 'fas fa-balance-scale', url: 'ratios.html' },
                { id: 'distribution', vi: 'Phân phối & Kiểm định', en: 'Distribution & Tests', icon: 'fas fa-th-large', url: 'distribution.html' },
                { id: 'weekday', vi: 'Phân tích theo Thứ', en: 'Weekday Analytics', icon: 'fas fa-calendar-alt', url: 'weekday.html' },
                { id: 'empty_cycle', vi: 'Chu kỳ rỗng', en: 'Empty Cycle', icon: 'fas fa-battery-empty', url: 'empty_cycle.html' },
                { id: 'poisson', vi: 'Phân bố Poisson', en: 'Poisson Distribution', icon: 'fas fa-chart-area', url: 'poisson.html' },
                { id: 'markov_insight', vi: 'Phân tích Markov', en: 'Markov Insight', icon: 'fas fa-diagram-project', url: 'markov_insight.html' },
                { id: 'trend_matrix', vi: 'Ma trận xu hướng', en: 'Trend Matrix', icon: 'fas fa-table-cells', url: 'trend_matrix.html' },
                { id: 'anti_keno', vi: 'Chiến lược Anti-Keno', en: 'Anti-Keno Strategy', icon: 'fas fa-shield-halved', url: 'anti_keno.html' },
                { id: 'daily_stats', vi: 'Thống kê theo Ngày', en: 'Daily VIP Stats', icon: 'fas fa-calendar-day', url: 'daily_stats.html' },
                { id: 'knn', vi: 'K-Nearest Neighbors', en: 'K-Nearest Neighbors', icon: 'fas fa-sparkles', url: 'knn.html' },
                { id: 'ml_predict', vi: 'Dự đoán Machine Learning', en: 'ML Predict', icon: 'fas fa-brain', url: 'ml_predict.html', pro: true },
                { id: 'advanced', vi: 'Chỉ số Nâng cao', en: 'Advanced Metrics', icon: 'fas fa-vial', url: 'advanced.html' }
            ]
        },
        {
            groupVi: 'Công cụ (Tools)',
            groupEn: 'Tools',
            items: [
                { id: 'smart_picker', vi: 'Smart Picker & Bộ số', en: 'Smart Picker & Sets', icon: 'fas fa-wand-magic-sparkles', url: 'smart_picker.html' },
                { id: 'convergence', vi: 'Điểm Hội tụ', en: 'Convergence', icon: 'fas fa-bullseye', url: 'convergence.html', pro: true },
                { id: 'backtest', vi: 'Kiểm thử Backtest', en: 'Backtest', icon: 'fas fa-flask', url: 'backtest.html' },
                { id: 'smart_wheel', vi: 'Tổ hợp Smart Wheel', en: 'Smart Wheel', icon: 'fas fa-dharmachakra', url: 'smart_wheel.html', pro: true },
                { id: 'time_machine', vi: 'Cỗ máy thời gian', en: 'Time Machine', icon: 'fas fa-clock-rotate-left', url: 'time_machine.html', pro: true },
                { id: 'model_performance', vi: 'Hiệu suất mô hình', en: 'Model Performance', icon: 'fas fa-gauge-high', url: 'model_performance.html' }
            ]
        }
    ];

    const currentPage = window.location.pathname.split('/').pop() || 'index.html';

    const menuItemsHtml = menuSections.map(section => `
        <li class="menu-group-label">
            <span class="lang-vi">${section.groupVi}</span>
            <span class="lang-en">${section.groupEn}</span>
        </li>
        ${section.items.map(item => `
            <li class="menu-item ${currentPage === item.url ? 'active' : ''}">
                <a href="${item.url}">
                    <i class="${item.icon}"></i>
                    <span class="lang-vi">${item.vi}</span>
                    <span class="lang-en">${item.en}</span>
                    ${item.pro ? '<span class="badge-pro">PRO</span>' : ''}
                </a>
            </li>
        `).join('')}
    `).join('');

    const sidebarHTML = `
        <div class="sidebar-header">
            <div class="logo-container">
                <div class="logo-icon">D</div>
                <div class="logo-text">Deeplott Wiki</div>
            </div>
            <div class="sidebar-controls">
                <div class="lang-switcher" role="group" aria-label="Language">
                    <button type="button" class="lang-btn" data-lang="vi">VI</button>
                    <button type="button" class="lang-btn" data-lang="en">EN</button>
                </div>
                <button class="mobile-menu-btn" id="mobile-menu-btn" title="Toggle Menu">
                    <i class="fas fa-bars"></i>
                </button>
            </div>
        </div>
        <ul class="menu-list" id="menu-list">
            ${menuItemsHtml}
        </ul>
        <div class="sidebar-footer" style="margin-top: auto; padding-top: 2rem; font-size: 0.8rem; color: var(--nord3); text-align: center;">
            <span class="lang-vi">Phiên bản 2.0 • Toán học ứng dụng</span>
            <span class="lang-en">Version 2.0 • Applied Mathematics</span>
        </div>
    `;

    const sidebarContainer = document.getElementById('sidebar-container');
    if (sidebarContainer) {
        sidebarContainer.innerHTML = sidebarHTML;
    }

    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.addEventListener('click', () => applyLanguage(btn.dataset.lang));
    });

    applyLanguage(currentLang);

    const mobileBtn = document.getElementById('mobile-menu-btn');
    const menuList = document.getElementById('menu-list');
    const sidebarFooter = document.querySelector('.sidebar-footer');
    if (mobileBtn && menuList) {
        mobileBtn.addEventListener('click', () => {
            menuList.classList.toggle('show');
            if (sidebarFooter) {
                sidebarFooter.classList.toggle('show');
            }
        });
    }

    if (!document.getElementById('fontawesome')) {
        const fa = document.createElement('link');
        fa.id = 'fontawesome';
        fa.rel = 'stylesheet';
        fa.href = 'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css';
        document.head.appendChild(fa);
    }

    if (!document.getElementById('mathjax-script')) {
        const mj = document.createElement('script');
        mj.id = 'mathjax-script';
        mj.src = 'https://cdn.jsdelivr.net/npm/mathjax@3/es5/tex-mml-chtml.js';
        mj.async = true;
        document.head.appendChild(mj);
    }
});
