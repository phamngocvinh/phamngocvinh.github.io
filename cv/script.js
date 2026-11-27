const yearsOfExp = new Date().getFullYear() - 2015;
let currentLang = 'en';

const cvTranslations = {
  en: {
    navBack: 'Portfolio',
    btnPrint: 'Export PDF',
    roleTag: 'Developer · Project Manager',
    secSummary: 'Profile',
    secContact: 'Contact',
    locationVal: 'Ho Chi Minh, VN',
    secEducation: 'Education & Languages',
    eduDegree: 'Bachelor Degree in Software Engineering',
    eduSchool: 'Hoa Sen University',
    langJaLabel: 'Japanese',
    langEnLabel: 'English',
    secSocial: 'Social',
    secExp: 'Experiences',
    exp1Role: 'Developer',
    exp1Time: 'Jul 2024 - Present',
    exp1Desc: 'Business Analyst and Developer for migration project',
    exp2Role: 'Project Manager',
    exp2Time: 'Jan 2023 - Jun 2024',
    exp2Desc: 'Project Manager for migration project',
    exp3Role: 'Team Leader',
    exp3Time: 'May 2022 - Dec 2022',
    exp3Desc: 'Working as Project Team Leader',
    exp4Role: 'Leader',
    exp4Time: 'Mar 2015 - May 2022',
    exp4Desc: "Working as leader to develop and managing company's projects",
    exp5Role: 'Software Engineer',
    exp5Time: 'Jul 2019 - Apr 2021',
    exp5Desc: "Working onsite in Tokyo, Japan to develop C# windows program for managing Company's Tire Production",
    exp6Role: 'Software Engineer',
    exp6Time: 'Jan 2016 - Dec 2018',
    exp6Desc: 'Working onsite in Toyama, Japan to develop Java web management system for Electricity Company',
    secSkills: 'Skills',
    lvlExpert: 'Expert',
    lvlProficient: 'Proficient',
    lvlIntermediate: 'Intermediate',
    skillEn: 'English',
    skillJa: 'Japanese',
    secProjects: 'Side Projects',
    subZenith: 'Zenith Studio · Mobile & Web',
    subTools: 'Open Source Utilities',
    spDeeplott: 'Big Data Analytics',
    spBrain: 'Cognitive Test App',
    spPrompt: 'Prompt Puzzle Game',
    spAuto: 'Tool to rename multiple files',
    spRegex: 'Regular Expression Info & Tutorial',
    spExcel: 'Various Excel Utilities',
    spChecksum: 'Generate & Verify File Hashes',
    spTrader: 'MetaTrader 5 EA',
    spSciTitle: 'Science Translations',
    spSciDesc: 'Subtitles on Captionfy',
    spMore: 'View all repositories →',
    introBullets: [
      `Over ${yearsOfExp} years of experience developing, testing software, and writing technical specs for Japanese companies.`,
      'Fast learner with strong curiosity for new technologies and clean architecture.',
      'Passionate about building minimal utilities that solve everyday workflow problems.',
      'In free time, I watch and translate science videos to learn and share knowledge.'
    ]
  },
  vi: {
    navBack: 'Trang chủ',
    btnPrint: 'Xuất PDF',
    roleTag: 'Lập trình viên · Quản lý dự án',
    secSummary: 'Giới thiệu',
    secContact: 'Liên hệ',
    locationVal: 'TP. Hồ Chí Minh, VN',
    secEducation: 'Học vấn & Ngoại ngữ',
    eduDegree: 'Cử nhân Kỹ thuật Phần mềm',
    eduSchool: 'Đại học Hoa Sen',
    langJaLabel: 'Tiếng Nhật',
    langEnLabel: 'Tiếng Anh',
    secSocial: 'Mạng xã hội',
    secExp: 'Kinh nghiệm làm việc',
    exp1Role: 'Developer',
    exp1Time: '07/2024 - Hiện tại',
    exp1Desc: 'Phân tích nghiệp vụ (BA) và lập trình cho dự án chuyển đổi hệ thống (migration)',
    exp2Role: 'Project Manager',
    exp2Time: '01/2023 - 06/2024',
    exp2Desc: 'Quản lý dự án chuyển đổi hệ thống (migration)',
    exp3Role: 'Team Leader',
    exp3Time: '05/2022 - 12/2022',
    exp3Desc: 'Trưởng nhóm phát triển dự án phần mềm',
    exp4Role: 'Leader',
    exp4Time: '03/2015 - 05/2022',
    exp4Desc: 'Trưởng nhóm phát triển và quản lý các dự án phần mềm của công ty',
    exp5Role: 'Software Engineer',
    exp5Time: '07/2019 - 04/2021',
    exp5Desc: 'Làm việc onsite tại Tokyo, Nhật Bản phát triển phần mềm C# Windows quản lý sản xuất lốp xe',
    exp6Role: 'Software Engineer',
    exp6Time: '01/2016 - 12/2018',
    exp6Desc: 'Làm việc onsite tại Toyama, Nhật Bản phát triển hệ thống web Java quản lý cho công ty điện lực',
    secSkills: 'Kỹ năng',
    lvlExpert: 'Chuyên sâu',
    lvlProficient: 'Thành thạo',
    lvlIntermediate: 'Khá',
    skillEn: 'Tiếng Anh',
    skillJa: 'Tiếng Nhật',
    secProjects: 'Dự án cá nhân',
    subZenith: 'Zenith Studio · Mobile & Web',
    subTools: 'Công cụ Mã nguồn mở',
    spDeeplott: 'Phân tích Dữ liệu lớn',
    spBrain: 'Đo hiệu suất não bộ',
    spPrompt: 'Game giải đố Prompt',
    spAuto: 'Công cụ đổi tên hàng loạt file',
    spRegex: 'Hướng dẫn & tra cứu Regex',
    spExcel: 'Bộ tiện ích xử lý Excel',
    spChecksum: 'Tạo & kiểm tra mã băm file',
    spTrader: 'Bot giao dịch MetaTrader 5',
    spSciTitle: 'Dịch thuật Khoa học',
    spSciDesc: 'Phụ đề video trên Captionfy',
    spMore: 'Xem tất cả repository →',
    introBullets: [
      `Hơn ${yearsOfExp} năm kinh nghiệm phát triển, kiểm thử phần mềm và viết tài liệu kỹ thuật cho doanh nghiệp Nhật Bản.`,
      'Tiếp thu nhanh, luôn hứng thú tìm hiểu công nghệ mới và kiến trúc gọn nhẹ.',
      'Yêu thích xây dựng các tiện ích tối giản giúp giải quyết vấn đề thực tế hằng ngày.',
      'Thời gian rảnh thường xem và dịch video khoa học để học hỏi và chia sẻ tri thức.'
    ]
  },
  ja: {
    navBack: 'ポートフォリオ',
    btnPrint: 'PDF出力',
    roleTag: '開発者 · プロジェクトマネージャー',
    secSummary: 'プロフィール',
    secContact: '連絡先',
    locationVal: 'ホーチミン市, ベトナム',
    secEducation: '学歴・語学',
    eduDegree: 'ソフトウェア工学 学士',
    eduSchool: 'ホアセン大学',
    langJaLabel: '日本語',
    langEnLabel: '英語',
    secSocial: 'SNS・リンク',
    secExp: '職務経歴',
    exp1Role: 'Developer',
    exp1Time: '2024年7月 - 現在',
    exp1Desc: 'マイグレーションプロジェクトのBAおよび開発を担当',
    exp2Role: 'Project Manager',
    exp2Time: '2023年1月 - 2024年6月',
    exp2Desc: 'マイグレーションプロジェクトのプロジェクトマネジメントを担当',
    exp3Role: 'Team Leader',
    exp3Time: '2022年5月 - 2022年12月',
    exp3Desc: 'プロジェクトチームリーダーとして開発を推進',
    exp4Role: 'Leader',
    exp4Time: '2015年3月 - 2022年5月',
    exp4Desc: '社内ソフトウェア開発プロジェクトのリーダー・管理を担当',
    exp5Role: 'Software Engineer',
    exp5Time: '2019年7月 - 2021年4月',
    exp5Desc: '東京にてオンサイト勤務。タイヤ製造管理向けC# Windowsアプリケーションを開発',
    exp6Role: 'Software Engineer',
    exp6Time: '2016年1月 - 2018年12月',
    exp6Desc: '富山にてオンサイト勤務。電力会社向けJava Web管理システムを開発',
    secSkills: 'スキル',
    lvlExpert: '上級',
    lvlProficient: '実務レベル',
    lvlIntermediate: '中級',
    skillEn: '英語',
    skillJa: '日本語',
    secProjects: '個人プロジェクト',
    subZenith: 'Zenith Studio · モバイル & Web',
    subTools: 'オープンソースツール',
    spDeeplott: 'ビッグデータ統計分析',
    spBrain: '認知機能ベンチマーク',
    spPrompt: 'プロンプトパズルゲーム',
    spAuto: '複数ファイル一括リネームツール',
    spRegex: '正規表現リファレンス＆解説',
    spExcel: 'Excel業務効率化ツール集',
    spChecksum: 'ハッシュ値生成・検証ツール',
    spTrader: 'MetaTrader 5 自動売買EA',
    spSciTitle: '科学動画の翻訳',
    spSciDesc: 'Captionfyでの字幕作成',
    spMore: 'すべてのリポジトリを見る →',
    introBullets: [
      `日系企業向けのソフトウェア開発・テスト・仕様書作成において${yearsOfExp}年以上の経験。`,
      '新しい技術の習得が早く、シンプルで実用的な設計を重視。',
      '日常のPC作業課題を解決する軽量ユーティリティの開発が得意。',
      '趣味として科学動画の視聴・翻訳を行い、知識のアップデートを継続。'
    ]
  }
};

function renderIntro(lang) {
  const ul = document.getElementById('introduce');
  if (!ul) return;
  ul.innerHTML = '';
  cvTranslations[lang].introBullets.forEach(text => {
    const li = document.createElement('li');
    li.className = 'flex items-start gap-2.5';
    li.innerHTML = `<span class="text-[#7aa2f7] mt-0.5 print-accent">•</span><span>${text}</span>`;
    ul.appendChild(li);
  });
}

function changeLang(lang) {
  if (!cvTranslations[lang]) return;
  currentLang = lang;
  document.documentElement.lang = lang;

  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.classList.toggle('active', btn.getAttribute('data-lang') === lang);
  });

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (cvTranslations[lang][key]) {
      el.textContent = cvTranslations[lang][key];
    }
  });

  renderIntro(lang);
}

document.querySelectorAll('.lang-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    changeLang(btn.getAttribute('data-lang'));
  });
});

renderIntro('en');

try {
  if (window.lucide) {
    lucide.createIcons();
  }
} catch (err) {
  // Ignore icon CDN errors so CV content & language switcher always work
}
