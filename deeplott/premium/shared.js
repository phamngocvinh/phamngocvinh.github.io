/**
 * Shared logic cho Wiki Premium (Song ngữ VI / EN)
 */

const Translations = {
    vi: {
        AppName: "Deeplott",
        PremiumTitle: "Premium Experience",
        WelcomeTitle: "Nâng tầm trải nghiệm cùng",
        Home: "Trang chủ Premium",
        MenuTitle: "Đặc quyền Premium",
        Features: {
            History: "Phân tích kỳ quay không giới hạn",
            Speed: "Không quảng cáo & Mở khóa giới hạn",
            MlPredict: "Dự đoán Machine Learning",
            Convergence: "Điểm Hội tụ (Convergence)",
            SmartWheel: "Tối ưu bao Smart Wheel",
            TimeMachine: "Cỗ máy thời gian (Time Machine)",
            Management: "Quản lý bộ số & Google Drive Sync",
            Personalization: "Cá nhân hóa & Sổ mơ",
            FAB: "Quét vé, SMS & Import hàng loạt"
        },
        Descriptions: {
            History: "Soi 200, 500, 1000 hoặc toàn bộ kỳ quay lịch sử (Mega 6/45, Power 6/55, Lotto 5/35, Keno) thay vì giới hạn bản Free.",
            Speed: "Loại bỏ hoàn toàn quảng cáo, băng thông ưu tiên và mở khóa giới hạn ở các tab Áp lực Gan, Thống kê ngày, KNN, Thứ.",
            MlPredict: "Mở khóa tab Machine Learning với Model Battle, Confidence Gauge và Explainable AI.",
            Convergence: "Tổng hợp giao thoa từ nhiều thuật toán độc lập để tìm ra những con số có độ đồng thuận cao nhất.",
            SmartWheel: "Thuật toán bao lô rút gọn theo Thiết kế khối, giảm tới 90% số vé nhưng vẫn giữ bảo đảm trúng giải.",
            TimeMachine: "Tua ngược dữ liệu về một ngày trong quá khứ để kiểm chứng độ chính xác của mô hình mà không rò rỉ dữ liệu.",
            Management: "Lưu trữ bộ số không giới hạn, phân tích đa dạng danh mục và tự động sao lưu lên Google Drive.",
            Personalization: "Sổ mơ giải mã giấc mơ thành số, bộ số may mắn cá nhân và giao diện Theme Pro độc quyền.",
            FAB: "Quét vé giấy bằng camera (Barcode/QR), đọc tin nhắn SMS Vietlott và import hàng loạt bộ số."
        }
    },
    en: {
        AppName: "Deeplott",
        PremiumTitle: "Premium Experience",
        WelcomeTitle: "Elevate your analysis with",
        Home: "Premium Home",
        MenuTitle: "Premium Privileges",
        Features: {
            History: "Unlimited Draw History Range",
            Speed: "Ad-Free & Full Analytics Unlock",
            MlPredict: "Machine Learning Predict",
            Convergence: "Convergence Scoring",
            SmartWheel: "Smart Wheel Optimizer",
            TimeMachine: "Time Machine Backtesting",
            Management: "Portfolio & Google Drive Sync",
            Personalization: "Personalization & Dream Book",
            FAB: "Ticket Scan, SMS & Batch Import"
        },
        Descriptions: {
            History: "Analyze 200, 500, 1000, or all historical draws across Mega 6/45, Power 6/55, Lotto 5/35, and Keno.",
            Speed: "100% ad-free experience, priority processing, and full limits unlocked across Omission Pressure, Daily Stats, KNN & Weekday.",
            MlPredict: "Unlock the Machine Learning tab featuring Model Battle, Confidence Gauge, and Explainable AI.",
            Convergence: "Cross-check signals from multiple independent algorithms to surface highest-consensus numbers.",
            SmartWheel: "Combinatorial abbreviated wheeling that cuts ticket cost by up to 90% while preserving win guarantees.",
            TimeMachine: "Rewind the entire engine to any past date for strict out-of-sample model verification.",
            Management: "Unlimited saved sets, Portfolio Diversity analytics, and automatic Google Drive backup.",
            Personalization: "Dream Book number decoder, personal lucky profiles, and exclusive Pro themes.",
            FAB: "Camera ticket scanner (Barcode/QR), Vietlott SMS ticket parser, and batch number import."
        }
    }
};

const menuItems = [
    { id: 'home', icon: 'ph-house', vi: 'Trang chủ', en: 'Home', link: 'index.html' },
    { id: 'history', icon: 'ph-chart-line-up', vi: 'Soi kỳ quay', en: 'Draw History', link: 'draw-history.html' },
    { id: 'speed', icon: 'ph-lightning', vi: 'Không QC & Tốc độ', en: 'Ad-Free & Limits', link: 'speed-priority.html' },
    { id: 'ml', icon: 'ph-brain', vi: 'ML Predict', en: 'ML Predict', link: 'ml-predict.html' },
    { id: 'convergence', icon: 'ph-target', vi: 'Điểm Hội tụ', en: 'Convergence', link: 'convergence.html' },
    { id: 'wheel', icon: 'ph-circles-three-plus', vi: 'Tối ưu bao', en: 'Smart Wheel', link: 'smart-wheel.html' },
    { id: 'timemachine', icon: 'ph-clock-counter-clockwise', vi: 'Cỗ máy thời gian', en: 'Time Machine', link: 'time-machine.html' },
    { id: 'numbers', icon: 'ph-folder-star', vi: 'Quản lý bộ số', en: 'Saved Sets & Sync', link: 'personal-numbers.html' },
    { id: 'personal', icon: 'ph-user-focus', vi: 'Cá nhân hóa', en: 'Personalization', link: 'personalization.html' },
    { id: 'fab', icon: 'ph-plus-circle', vi: 'Quét vé & Import', en: 'Scan, SMS & Import', link: 'fab-features.html' }
];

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

    const dict = Translations[currentLang];
    document.querySelectorAll('[data-text]').forEach(el => {
        const key = el.getAttribute('data-text');
        const keys = key.split('.');
        let val = dict;
        keys.forEach(k => { val = val ? val[k] : undefined; });
        if (val) el.textContent = val;
    });

    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.lang === currentLang);
    });
}

function initCommonElements() {
    const currentPath = window.location.pathname.split('/').pop() || 'index.html';

    // Inject language switcher into header
    const header = document.querySelector('header');
    if (header && !header.querySelector('.lang-switcher')) {
        const badge = header.querySelector('.premium-badge');
        const actions = document.createElement('div');
        actions.className = 'header-actions';
        actions.innerHTML = `
            <div class="lang-switcher" role="group" aria-label="Language">
                <button type="button" class="lang-btn" data-lang="vi">VI</button>
                <button type="button" class="lang-btn" data-lang="en">EN</button>
            </div>
        `;
        if (badge) {
            header.insertBefore(actions, badge);
            actions.appendChild(badge);
        } else {
            header.appendChild(actions);
        }
    }

    // Create Sidebar
    const sidebar = document.createElement('aside');
    sidebar.className = 'sidebar';
    sidebar.id = 'sidebar';

    let menuHtml = `
        <div class="sidebar-header">
            <img src="screenshot/icon.png" alt="Logo" onerror="this.src='https://placehold.co/40x40?text=DL'">
            <h2>Deeplott</h2>
        </div>
        <ul class="nav-links">
    `;

    menuItems.forEach(item => {
        const isActive = currentPath === item.link ? 'active' : '';
        menuHtml += `
            <li>
                <a href="${item.link}" class="${isActive}">
                    <i class="${item.icon}"></i>
                    <span class="lang-vi">${item.vi}</span>
                    <span class="lang-en">${item.en}</span>
                </a>
            </li>
        `;
    });

    menuHtml += `</ul>`;
    sidebar.innerHTML = menuHtml;
    document.body.appendChild(sidebar);

    // Create Overlay
    const overlay = document.createElement('div');
    overlay.className = 'overlay';
    overlay.id = 'overlay';
    document.body.appendChild(overlay);

    // Menu toggle logic
    const menuBtn = document.querySelector('.menu-toggle');
    if (menuBtn) {
        menuBtn.onclick = () => {
            sidebar.classList.toggle('active');
            overlay.classList.toggle('active');
        };
    }

    overlay.onclick = () => {
        sidebar.classList.remove('active');
        overlay.classList.remove('active');
    };

    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.addEventListener('click', () => applyLanguage(btn.dataset.lang));
    });

    applyLanguage(currentLang);
}

document.addEventListener('DOMContentLoaded', initCommonElements);
