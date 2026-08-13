// VietA11y Studio — Application Logic & i18n Engine
// VS Code IDE Layout Compatible

let currentLang = "vi";
let currentData = null;
let currentSelectedViolation = null;
let activeFilter = "all";

// ============================================================
// i18n Dictionary
// ============================================================
const I18N = {
  vi: {
    skipLink: "Nhảy tới trình biên tập chính",
    appTitle: "VietA11y Studio — Accessibility Auditor (WCAG 2.1)",
    nav1: "1. Nhập URL & Demo",
    nav2: "2. Kết quả kiểm tra",
    nav3: "3. Chi tiết & Sửa Code",
    contrastBtn: "☯️ High Contrast",
    sidebarTitle: "A11Y EXPLORER",
    labelUrl: "Địa chỉ website cần kiểm tra:",
    btnScan: "Bắt đầu kiểm tra",
    demoTitle: "🧪 WEBSITE MẪU THỬ NGHIỆM:",
    demo1Name: "Website Bán Vé Xe",
    demo1Tag: "4 Lỗi A11y",
    demo2Name: "Trang Đăng Ký Tài Khoản",
    demo2Tag: "Lỗi Trang Đăng Ký",
    demo3Name: "Website Chuẩn WCAG",
    demo3Tag: "Điểm 98/100",
    eyebrow: "BÁC SĨ KHÁM BỆNH CHO WEBSITE (WEB A11Y DOCTOR)",
    heroTitle: "VietA11y Studio - Chẩn Đoán & Sửa Lỗi Truy Cập Website",
    heroDesc: "Hệ thống tự động truy cập website, kiểm tra các vấn đề khiến người lớn tuổi, người thị lực kém và người khiếm thị gặp khó khăn. VietA11y chỉ ra vị trí chính xác và cung cấp code sửa chuẩn WCAG 2.1.",
    demo1Title: "Kịch bản: Website Bán Vé Xe Khách",
    demo1Desc: "Nút 'Đặt vé' không thể chọn bằng phím Tab, màu chữ xám mờ (Contrast 2.8:1), ảnh sơ đồ thiếu mô tả và ô mật khẩu thiếu nhãn.",
    demo1Btn: "Chạy thử kịch bản này →",
    demo2Title: "Kịch bản: Trang Đăng Ký Tài Khoản",
    demo2Desc: "Nút gửi chỉ có Icon không có chữ cho Screen Reader, chữ điều khoản màu xám mờ và thiếu nhãn liên kết ô nhập.",
    demo2Btn: "Chạy thử kịch bản này →",
    demo3Title: "Kịch bản: Website Chuẩn WCAG 98/100",
    demo3Desc: "Mẫu website được tối ưu hoàn hảo, tương phản sắc nét, phím Tab mượt mà và thẻ ngữ nghĩa đầy đủ.",
    demo3Btn: "Xem kịch bản mẫu →",
    audienceTitle: "Dự án VietA11y Phục Vụ Cho Ai?",
    aud1Title: "Lập trình viên Web",
    aud1Desc: "Kiểm tra nhanh theo chuẩn WCAG 2.1, có ngay code sửa copy-paste.",
    aud2Title: "Công ty & Doanh nghiệp",
    aud2Desc: "Tăng trải nghiệm người dùng, tiếp cận 15% khách hàng người khuyết tật.",
    aud3Title: "Tester / QA",
    aud3Desc: "Kiểm tra chất lượng giao diện, lỗi phím Tab và máy đọc màn hình.",
    aud4Title: "Trường học & Cơ quan",
    aud4Desc: "Đảm bảo cổng điện tử phục vụ tốt người lớn tuổi và cộng đồng.",
    resUrlLabel: "Website đang kiểm tra:",
    btnRescan: "Quét lại",
    btnExport: "Tải báo cáo JSON",
    scoreTitle: "Điểm Tổng Accessibility",
    statCrit: "🔴 Lỗi Nghiêm Trọng",
    statCritSub: "Cần sửa ngay lập tức",
    statMod: "🟠 Lỗi Trung Bình",
    statModSub: "Ảnh hưởng trải nghiệm",
    statWarn: "🟡 Cảnh Báo A11y",
    statWarnSub: "Nên được tối ưu",
    statPass: "🟢 Kiểm Tra Đạt",
    statPassSub: "Đạt tiêu chuẩn WCAG",
    shotTitle: "📷 Ảnh Chụp Màn Hình & Vị Trí Lỗi",
    shotHint: "Viền đỏ khoanh vùng phần tử bị phát hiện",
    btnBack: "Quay lại danh sách kết quả",
    secImpact: "Ảnh Hưởng Đến Đối Tượng Người Dùng Nào?",
    secElement: "Phần Tử Bị Lỗi (Target Element)",
    secReason: "Nguyên Nhân Gây Lỗi",
    secFix: "Hướng Dẫn & Mã Nguồn Sửa Lỗi (VS Code Diff View)",
    btnCopy: "Sao chép Code",
    btnSim: "Áp dụng mã đã sửa & Quét lại",
  },
  en: {
    skipLink: "Skip to main editor",
    appTitle: "VietA11y Studio — Accessibility Auditor (WCAG 2.1)",
    nav1: "1. URL & Demo",
    nav2: "2. Audit Results",
    nav3: "3. Inspector & Fix",
    contrastBtn: "☯️ High Contrast",
    sidebarTitle: "A11Y EXPLORER",
    labelUrl: "Website URL to inspect:",
    btnScan: "Start Audit",
    demoTitle: "🧪 SAMPLE WEBSITES:",
    demo1Name: "Bus Ticket Site",
    demo1Tag: "4 A11y Bugs",
    demo2Name: "User Registration Page",
    demo2Tag: "Registration Bugs",
    demo3Name: "WCAG Compliant Site",
    demo3Tag: "Score 98/100",
    eyebrow: "WEB ACCESSIBILITY DOCTOR (A11Y RADAR)",
    heroTitle: "VietA11y Studio - Diagnose & Fix Web Accessibility Issues",
    heroDesc: "Automatically scan websites for accessibility barriers affecting elderly, low-vision, and visually impaired users. VietA11y identifies exact bug locations and provides WCAG 2.1 compliant code fixes.",
    demo1Title: "Scenario: Bus Ticket Booking Site",
    demo1Desc: "'Book Ticket' button unreachable via Tab key, dim gray text (Contrast 2.8:1), missing image alt text, and unlabelled password field.",
    demo1Btn: "Run this scenario →",
    demo2Title: "Scenario: User Registration Page",
    demo2Desc: "Submit button has icon only without text for screen readers, low contrast terms text, and missing form label bindings.",
    demo2Btn: "Run this scenario →",
    demo3Title: "Scenario: WCAG Compliant Site 98/100",
    demo3Desc: "Perfectly optimized website with sharp contrast, seamless Tab navigation, and full semantic HTML.",
    demo3Btn: "View sample →",
    audienceTitle: "Who Benefits From VietA11y?",
    aud1Title: "Web Developers",
    aud1Desc: "Instantly check WCAG 2.1 compliance with copy-paste code fixes.",
    aud2Title: "Businesses & Enterprises",
    aud2Desc: "Expand reach to 15%+ additional users including elderly and disabled.",
    aud3Title: "QA Testers",
    aud3Desc: "Audit keyboard Tab flow and screen reader announcements automatically.",
    aud4Title: "Schools & Public Services",
    aud4Desc: "Ensure portals serve elderly citizens and local communities well.",
    resUrlLabel: "Audited Website:",
    btnRescan: "Re-scan",
    btnExport: "Download JSON Report",
    scoreTitle: "Overall Accessibility Score",
    statCrit: "🔴 Critical Bugs",
    statCritSub: "Requires immediate fix",
    statMod: "🟠 Moderate Bugs",
    statModSub: "Impairs user experience",
    statWarn: "🟡 A11y Warnings",
    statWarnSub: "Recommended to optimize",
    statPass: "🟢 Checks Passed",
    statPassSub: "Meets WCAG standard",
    shotTitle: "📷 Page Screenshot & Bug Overlay",
    shotHint: "Red outline highlights detected element",
    btnBack: "Back to audit results",
    secImpact: "Impacted User Demographics",
    secElement: "Target Element in DOM",
    secReason: "Root Cause Analysis",
    secFix: "Code Fix Guide & Source Comparison (VS Code Diff View)",
    btnCopy: "Copy Fixed Code",
    btnSim: "Apply Fix & Re-scan Page",
  }
};

// ============================================================
// Screen Navigation — VS Code Editor Tab switcher
// ============================================================
function showScreen(screenId) {
  // Hide all view screens
  document.querySelectorAll(".view-screen").forEach((sc) => {
    sc.classList.remove("active-screen");
    sc.classList.add("hidden-screen");
  });

  // Deactivate all editor tabs
  document.querySelectorAll(".editor-tab").forEach((btn) => btn.classList.remove("active"));

  // Show target screen
  const targetScreen = document.getElementById(screenId);
  if (targetScreen) {
    targetScreen.classList.remove("hidden-screen");
    targetScreen.classList.add("active-screen");
  }

  // Activate corresponding editor tab
  const tabMap = {
    "input-screen": "nav-tab-1",
    "results-screen": "nav-tab-2",
    "detail-screen": "nav-tab-3",
  };

  if (tabMap[screenId]) {
    const btn = document.getElementById(tabMap[screenId]);
    if (btn) {
      btn.disabled = false;
      btn.classList.add("active");
    }
  }

  // Update sidebar issues tree visibility
  document.getElementById("sidebar-issues-tree").classList.toggle(
    "hidden",
    screenId === "input-screen"
  );

  // Scroll editor view to top
  const editor = document.getElementById("main-editor");
  if (editor) editor.scrollTop = 0;
}

// ============================================================
// i18n Language Switcher
// ============================================================
function setLanguage(lang) {
  currentLang = lang;
  document.documentElement.lang = lang;
  const dict = I18N[lang];

  // Update all elements with i18n IDs
  document.querySelectorAll("[id^='i18n-']").forEach((el) => {
    const key = el.id.replace("i18n-", "").replace(/-([a-z])/g, (g) => g[1].toUpperCase());
    if (dict[key] !== undefined) {
      el.textContent = dict[key];
    }
  });

  // Update lang button active states
  document.getElementById("lang-vi").classList.toggle("active", lang === "vi");
  document.getElementById("lang-en").classList.toggle("active", lang === "en");

  // Re-render dynamic content if available
  if (currentData) {
    renderResults(currentData);
    if (currentSelectedViolation) renderDetailScreen(currentSelectedViolation);
  }
}

// ============================================================
// Toast Notification
// ============================================================
function showToast(message) {
  const toast = document.getElementById("toast-notification");
  document.getElementById("toast-message").textContent = message;
  toast.classList.remove("hidden");
  setTimeout(() => toast.classList.add("hidden"), 3000);
}

// ============================================================
// Audit Runner (API + Loading Overlay)
// ============================================================
async function runAudit(url, demoKey = null) {
  const modal = document.getElementById("loading-overlay");
  modal.classList.remove("hidden");

  try {
    const response = await fetch("/api/scan", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ url, demoKey }),
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || "Scan failed");

    currentData = data;
    renderResults(data);
    renderSidebarTree(data.violations);
    showScreen("results-screen");

    // Update statusbar
    document.getElementById("status-score-indicator").textContent = `Score: ${data.score}/100`;
  } catch (error) {
    alert(error.message || "Không thể thực hiện kiểm tra website.");
  } finally {
    modal.classList.add("hidden");
  }
}

// ============================================================
// Render Sidebar Issues Tree
// ============================================================
function renderSidebarTree(violations) {
  const treeContainer = document.getElementById("tree-items-container");
  const treeSection = document.getElementById("sidebar-issues-tree");
  treeSection.classList.remove("hidden");

  if (!violations || violations.length === 0) {
    treeContainer.innerHTML = `<div class="tree-item">✅ Không tìm thấy lỗi!</div>`;
    return;
  }

  treeContainer.innerHTML = violations.map((v) => {
    const title = v.title[currentLang] || v.title.vi || v.title;
    const icon = (v.impact === "critical" || v.impact === "serious") ? "🔴" : v.impact === "moderate" ? "🟠" : "🟡";
    return `<div class="tree-item" onclick="inspectViolation('${v.id}')" tabindex="0" role="button" aria-label="Xem chi tiết: ${escapeHtml(title)}">
      <span>${icon}</span>
      <span style="flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${escapeHtml(title)}</span>
    </div>`;
  }).join("");
}

// ============================================================
// Render Results Screen (Screen 2)
// ============================================================
function renderResults(data) {
  document.getElementById("res-target-url").textContent = data.url;
  document.getElementById("res-target-url").href = data.url;
  document.getElementById("res-score-value").textContent = data.score;

  // Score Gauge Ring (stroke-dasharray = 314 for r=50)
  const ring = document.getElementById("score-progress-ring");
  const offset = 314 - (314 * data.score) / 100;
  ring.style.strokeDashoffset = offset;

  if (data.score >= 90) {
    ring.style.stroke = "var(--pass)";
    document.getElementById("res-score-status").textContent =
      currentLang === "vi" ? "Xuất Sắc (WCAG AAA)" : "Excellent (WCAG AAA)";
  } else if (data.score >= 60) {
    ring.style.stroke = "var(--moderate)";
    document.getElementById("res-score-status").textContent =
      currentLang === "vi" ? "Cần cải thiện (WCAG AA)" : "Needs Improvement";
  } else {
    ring.style.stroke = "var(--critical)";
    document.getElementById("res-score-status").textContent =
      currentLang === "vi" ? "Lỗi nghiêm trọng" : "Critical Issues";
  }

  // Stat counters
  const critCount = data.violations.filter((v) => v.impact === "critical" || v.impact === "serious").length;
  const modCount = data.violations.filter((v) => v.impact === "moderate").length;
  const warnCount = data.violations.filter((v) => v.impact === "minor").length;
  const passCount = Math.max(15, 35 - data.violations.length * 4);

  document.getElementById("stat-count-critical").textContent = critCount;
  document.getElementById("stat-count-moderate").textContent = modCount;
  document.getElementById("stat-count-warning").textContent = warnCount;
  document.getElementById("stat-count-passed").textContent = passCount;

  // Screenshot
  const img = document.getElementById("res-screenshot-img");
  img.src = data.screenshotUrl || "/screenshots/bus-ticket-audit.png";
  document.getElementById("screenshot-zoom-link").href = img.src;

  // Scan time
  const now = new Date();
  document.getElementById("res-scan-time").textContent =
    `${now.getHours()}:${String(now.getMinutes()).padStart(2, "0")}`;

  renderViolationsList(data.violations);
}

// ============================================================
// Render Violations Cards List with Filter/Search
// ============================================================
function renderViolationsList(violations) {
  const container = document.getElementById("violations-container");
  const searchEl = document.getElementById("issues-search");
  const query = searchEl ? searchEl.value.toLowerCase() : "";

  const filtered = violations.filter((v) => {
    if (activeFilter === "critical" && v.impact !== "critical" && v.impact !== "serious") return false;
    if (activeFilter === "serious" && v.impact !== "moderate") return false;
    const text = (v.title[currentLang] || v.title.vi || "") + " " + (v.description[currentLang] || v.description.vi || "");
    return text.toLowerCase().includes(query);
  });

  if (!filtered.length) {
    container.innerHTML = `<div style="padding:20px;color:var(--text-muted);text-align:center;">🎉 ${
      currentLang === "vi" ? "Không tìm thấy lỗi nào khớp." : "No violations match your filter."
    }</div>`;
    return;
  }

  container.innerHTML = filtered.map((v) => {
    const titleText = v.title[currentLang] || v.title.vi || v.title;
    const descText = v.description[currentLang] || v.description.vi || v.description;
    const impactLabel = v.impactLabel?.[currentLang] || v.impactLabel?.vi || v.impact;
    const isSerious = v.impact === "critical" || v.impact === "serious";
    const badgeColor = isSerious ? "var(--critical)" : v.impact === "moderate" ? "var(--moderate)" : "var(--pass)";
    const badgeBg = isSerious ? "rgba(241,76,76,0.15)" : v.impact === "moderate" ? "rgba(204,167,0,0.15)" : "rgba(137,209,133,0.15)";

    return `
      <article class="violation-card-item">
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px;">
          <span style="font-size:11px;font-weight:700;padding:2px 8px;border-radius:3px;background:${badgeBg};color:${badgeColor};">${escapeHtml(impactLabel)}</span>
          <span style="font-size:11px;color:var(--text-muted);background:rgba(255,255,255,0.06);padding:2px 8px;border-radius:3px;">${v.wcag || "WCAG 2.1 AA"}</span>
        </div>
        <h3 style="font-size:14px;font-weight:700;color:#fff;margin-bottom:6px;">${escapeHtml(titleText)}</h3>
        <p style="font-size:12px;color:var(--text-muted);margin-bottom:12px;line-height:1.5;">${escapeHtml(descText)}</p>
        <div style="display:flex;align-items:center;justify-content:space-between;">
          <span style="font-size:11px;color:var(--text-muted);">🎯 ${v.elements.length} ${currentLang === "vi" ? "phần tử bị ảnh hưởng" : "affected elements"}</span>
          <button type="button" class="inspect-btn" onclick="inspectViolation('${v.id}')">
            🔍 ${currentLang === "vi" ? "Xem chi tiết" : "Inspect & Fix"}
          </button>
        </div>
      </article>
    `;
  }).join("");
}

// ============================================================
// Inspect Violation → Show Detail Screen (Screen 3)
// ============================================================
window.inspectViolation = function (id) {
  if (!currentData) return;
  const violation = currentData.violations.find((v) => v.id === id);
  if (!violation) return;
  currentSelectedViolation = violation;
  renderDetailScreen(violation);
  showScreen("detail-screen");
};

// ============================================================
// Render Detail & Code Fix Screen (Screen 3)
// ============================================================
function renderDetailScreen(violation) {
  document.getElementById("det-wcag-tag").textContent = violation.wcag || "WCAG 2.1 AA";

  const titleText = violation.title[currentLang] || violation.title.vi || violation.title;
  const descText = violation.description[currentLang] || violation.description.vi || violation.description;
  const impactLabel = violation.impactLabel?.[currentLang] || violation.impactLabel?.vi || "Nghiêm trọng";

  document.getElementById("det-issue-title").textContent = titleText;
  document.getElementById("det-issue-desc").textContent = descText;
  document.getElementById("det-severity-badge").textContent = impactLabel;

  // User impact
  const userImpactText = violation.userImpact?.[currentLang] || violation.userImpact?.vi
    || "Ảnh hưởng tới người sử dụng phần mềm đọc màn hình và người già.";
  document.getElementById("det-user-impact").innerHTML = `<p>🦯 ${escapeHtml(userImpactText)}</p>`;

  // Target element
  const firstElem = violation.elements[0] || {};
  document.getElementById("det-selector-string").textContent = firstElem.selector || "element";
  document.getElementById("det-html-snippet").textContent = firstElem.html || '<element />';

  // Failure reason
  document.getElementById("det-failure-reason").textContent =
    firstElem.failureSummary || "Vi phạm quy tắc truy cập accessibility của WCAG 2.1.";

  // Fix explanation
  const fixText = firstElem.fixExplanation?.[currentLang] || firstElem.fixExplanation?.vi
    || "Đã bổ sung thuộc tính ngữ nghĩa chuẩn WCAG.";
  document.getElementById("det-fix-explanation").textContent = fixText;

  // Diff editor code
  document.getElementById("det-bad-code-block").textContent = firstElem.badCode || firstElem.html || "<!-- code bị lỗi -->";
  document.getElementById("det-good-code-block").textContent = firstElem.goodCode || `<!-- Mã chuẩn WCAG -->\n${firstElem.html || ""}`;
}

// ============================================================
// Utility: Escape HTML
// ============================================================
function escapeHtml(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

// ============================================================
// DOMContentLoaded — Wire up all event listeners
// ============================================================
document.addEventListener("DOMContentLoaded", () => {

  // --- Editor Tab Navigation ---
  document.querySelectorAll(".editor-tab").forEach((btn) => {
    btn.addEventListener("click", () => {
      const view = btn.getAttribute("data-view");
      if (view && !btn.disabled) showScreen(view);
    });
  });

  // --- Language Switcher ---
  document.getElementById("lang-vi").addEventListener("click", () => setLanguage("vi"));
  document.getElementById("lang-en").addEventListener("click", () => setLanguage("en"));

  // --- High Contrast Toggle ---
  document.getElementById("toggle-contrast").addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme");
    const next = current === "high-contrast" ? "vscode-dark" : "high-contrast";
    document.documentElement.setAttribute("data-theme", next);
    showToast(next === "high-contrast" ? "✅ Đã bật High Contrast Mode" : "✅ Về VS Code Dark Mode");
  });

  // --- Font Scaling ---
  document.getElementById("font-increase").addEventListener("click", () =>
    document.documentElement.setAttribute("data-font-size", "large"));
  document.getElementById("font-decrease").addEventListener("click", () =>
    document.documentElement.setAttribute("data-font-size", "small"));
  document.getElementById("font-reset").addEventListener("click", () =>
    document.documentElement.setAttribute("data-font-size", "normal"));

  // --- Scan Form Submit ---
  document.getElementById("scan-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const url = document.getElementById("url-input").value.trim();
    if (url) runAudit(url);
  });

  // --- Sidebar Preset Items (sidebar buttons) ---
  document.querySelectorAll(".sidebar-preset-item").forEach((btn) => {
    btn.addEventListener("click", () => {
      const demoKey = btn.getAttribute("data-demo");
      if (demoKey) runAudit(null, demoKey);
    });
  });

  // --- Main Editor Preset Cards (vscode-card-preset) ---
  document.querySelectorAll(".vscode-card-preset").forEach((card) => {
    card.addEventListener("click", () => {
      const demoKey = card.getAttribute("data-demo");
      if (demoKey) runAudit(null, demoKey);
    });
  });

  // --- Results Action Buttons ---
  const rescanBtn = document.getElementById("btn-rescan-top");
  if (rescanBtn) rescanBtn.addEventListener("click", () => showScreen("input-screen"));

  document.getElementById("btn-back-to-results").addEventListener("click", () =>
    showScreen("results-screen"));

  // --- Export JSON Report ---
  document.getElementById("btn-export-report").addEventListener("click", () => {
    if (!currentData) { showToast("Chưa có dữ liệu để xuất!"); return; }
    const blob = new Blob([JSON.stringify(currentData, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `VietA11y-Report-${Date.now()}.json`;
    a.click();
    showToast("✅ Đã tải xuống báo cáo JSON!");
  });

  // --- Copy Fixed Code Button ---
  document.getElementById("btn-copy-code").addEventListener("click", () => {
    const code = document.getElementById("det-good-code-block").textContent;
    navigator.clipboard.writeText(code).then(() =>
      showToast(currentLang === "vi" ? "✅ Đã sao chép mã chuẩn WCAG!" : "✅ Copied WCAG code!")
    );
  });

  // --- Simulate Fix & Rescan ---
  document.getElementById("btn-simulate-fix").addEventListener("click", () => {
    if (!currentData) return;
    currentData.score = Math.min(98, currentData.score + 22);
    if (currentSelectedViolation) {
      currentData.violations = currentData.violations.filter(
        (v) => v.id !== currentSelectedViolation.id
      );
    }
    renderResults(currentData);
    renderSidebarTree(currentData.violations);
    showScreen("results-screen");
    showToast(`🎉 Đã sửa lỗi! Điểm tăng lên ${currentData.score}/100`);
  });

  // --- Filter Buttons ---
  document.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      activeFilter = btn.getAttribute("data-filter");
      if (currentData) renderViolationsList(currentData.violations);
    });
  });

  // --- Issues Live Search ---
  const searchInput = document.getElementById("issues-search");
  if (searchInput) {
    searchInput.addEventListener("input", () => {
      if (currentData) renderViolationsList(currentData.violations);
    });
  }

  // --- Sidebar tree keyboard support ---
  document.getElementById("tree-items-container").addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.target.click();
    }
  });

  // Initial language setup
  setLanguage("vi");
});
