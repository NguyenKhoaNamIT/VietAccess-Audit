const express = require("express");
const { chromium } = require("playwright");
const AxeBuilder = require("@axe-core/playwright").default;
const crypto = require("node:crypto");
const dns = require("node:dns").promises;
const net = require("node:net");
const path = require("node:path");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json({ limit: "50kb" }));
app.use(express.static(path.join(__dirname, "public")));

// Pre-configured Demo Audits with rich A11y diagnostic data
const DEMO_DATASETS = {
  "bus-ticket": {
    url: "https://bus-ticket-booking-demo.vieta11y.vn",
    scannedAt: new Date().toISOString(),
    score: 72,
    violationCount: 4,
    affectedElementCount: 6,
    screenshotUrl: "/screenshots/bus-ticket-audit.png",
    violations: [
      {
        id: "color-contrast",
        impact: "serious",
        impactLabel: { vi: "Trung bình", en: "Moderate" },
        wcag: "WCAG 2.1 AA (1.4.3)",
        category: "contrast",
        title: {
          vi: "Màu chữ có độ tương phản thấp",
          en: "Text has insufficient color contrast"
        },
        description: {
          vi: "Nội dung có độ tương phản 2.8:1, không đạt mức tối thiểu 4.5:1 của WCAG. Người lớn tuổi hoặc người có thị lực kém rất khó đọc.",
          en: "Content contrast ratio is 2.8:1, failing WCAG minimum requirement of 4.5:1. Elderly or low-vision users cannot read easily."
        },
        userImpact: {
          vi: "Người lớn tuổi, người thị lực kém hoặc sử dụng thiết bị dưới ánh nắng mặt trời không thể đọc được mô tả thông tin chuyến xe.",
          en: "Elderly users, visually impaired individuals, or people outdoor under sunlight cannot read bus schedule descriptions."
        },
        elements: [
          {
            selector: 'p.description',
            html: '<p class="description">Giảm 20% cho vé khứ hồi khi đặt trước 7 ngày. Áp dụng cho tất cả chuyến xe Bắc - Nam.</p>',
            failureSummary: 'Tỷ lệ tương phản màu thực tế là 2.8:1 (Chữ xám #999999 trên nền trắng #FFFFFF). Cần ít nhất 4.5:1.',
            badCode: '<p class="description" style="color: #999999; background: #ffffff;">\n  Giảm 20% cho vé khứ hồi khi đặt trước 7 ngày.\n</p>',
            goodCode: '<!-- Mã nguồn đã sửa chuẩn WCAG 2.1 AA (Tỷ lệ tương phản 7.1:1) -->\n<p class="description" style="color: #1e293b; background: #ffffff; font-weight: 500;">\n  Giảm 20% cho vé khứ hồi khi đặt trước 7 ngày.\n</p>',
            fixExplanation: {
              vi: "Thay đổi màu chữ từ xám nhạt (#999999) sang màu xám đậm (#1e293b) để đạt tỷ lệ tương phản 7.1:1 vượt chuẩn WCAG AA.",
              en: "Change text color from light gray (#999999) to dark slate (#1e293b) to achieve 7.1:1 contrast ratio exceeding WCAG AA standard."
            }
          }
        ]
      },
      {
        id: "keyboard-focusable-button",
        impact: "critical",
        impactLabel: { vi: "Nghiêm trọng", en: "Critical" },
        wcag: "WCAG 2.1 A (2.1.1)",
        category: "keyboard",
        title: {
          vi: "Nút 'Đặt vé' không thể chọn hoặc kích hoạt bằng phím Tab",
          en: "Button 'Book Ticket' cannot be focused or activated via Tab key"
        },
        description: {
          vi: "Nút bấm được tạo bằng thẻ `<div>` không có `tabindex='0'` và không lắng nghe sự kiện phím Space/Enter.",
          en: "Button created with a `<div>` element lacks `tabindex='0'` and keyboard event listeners for Space/Enter."
        },
        userImpact: {
          vi: "Người dùng khiếm thị, người tàn tật chỉ dùng bàn phím (hoặc thiết bị điều khiển bằng đầu/mắt) hoàn toàn không thể bấm 'Đặt vé'.",
          en: "Visually impaired users or motor-impaired individuals relying solely on keyboard navigation cannot click 'Book Ticket'."
        },
        elements: [
          {
            selector: 'div.btn-book-ticket',
            html: '<div class="btn-book-ticket" onclick="submitBooking()">Đặt vé ngay</div>',
            failureSummary: 'Thẻ <div> không thể nhận tiêu điểm (focus) bằng phím Tab và không tương tác được bằng phím Enter/Space.',
            badCode: '<!-- Lỗi: Dùng thẻ <div> không truy cập được bằng bàn phím -->\n<div class="btn-book-ticket" onclick="submitBooking()">\n  Đặt vé ngay\n</div>',
            goodCode: '<!-- Mã nguồn đã sửa: Sử dụng thẻ <button> chuẩn ngữ nghĩa HTML5 -->\n<button type="button" class="btn-book-ticket" onclick="submitBooking()">\n  Đặt vé ngay\n</button>',
            fixExplanation: {
              vi: "Thay thế thẻ `<div>` bằng thẻ `<button type='button'>`. Thẻ button mặc định nhận phím Tab và phản hồi Enter/Space.",
              en: "Replace `<div>` with `<button type='button'>`. Native button elements receive Tab focus and handle Enter/Space automatically."
            }
          }
        ]
      },
      {
        id: "input-label-missing",
        impact: "critical",
        impactLabel: { vi: "Nghiêm trọng", en: "Critical" },
        wcag: "WCAG 2.1 A (1.3.1 & 4.1.2)",
        category: "label",
        title: {
          vi: "Ô nhập mật khẩu & thông tin không có nhãn (Label)",
          en: "Password & input fields lack explicit form labels"
        },
        description: {
          vi: "Ô nhập liệu chỉ dùng `placeholder` mà không có thẻ `<label>` hoặc thuộc tính `aria-label` đính kèm.",
          en: "Form input uses only `placeholder` without explicit `<label>` or `aria-label` attribute."
        },
        userImpact: {
          vi: "Phần mềm đọc màn hình (Screen Reader) của người khiếm thị sẽ chỉ đọc 'Edit text' mà không biết ô này dùng để nhập mật khẩu hay tên.",
          en: "Screen readers for blind users will announce 'Edit text' without stating whether it's for password or username."
        },
        elements: [
          {
            selector: 'input#password-field',
            html: '<input type="password" id="password-field" placeholder="Mật khẩu">',
            failureSummary: 'Thiếu nhãn liên kết <label for="..."> hoặc aria-label cho ô nhập mật khẩu.',
            badCode: '<!-- Lỗi: Không có label liên kết, placeholder biến mất khi gõ -->\n<input type="password" id="password-field" placeholder="Mật khẩu">',
            goodCode: '<!-- Mã nguồn đã sửa chuẩn WCAG -->\n<label for="password-field" class="form-label">Mật khẩu tài khoản</label>\n<input type="password" id="password-field" name="password" autocomplete="current-password" required>',
            fixExplanation: {
              vi: "Bổ sung thẻ `<label for='password-field'>` rõ ràng phía trên ô nhập liệu để phần mềm đọc màn hình xướng tên trường dữ liệu.",
              en: "Add explicit `<label for='password-field'>` above the input so screen readers accurately announce the input field purpose."
            }
          }
        ]
      },
      {
        id: "image-alt-missing",
        impact: "critical",
        impactLabel: { vi: "Nghiêm trọng", en: "Critical" },
        wcag: "WCAG 2.1 A (1.1.1)",
        category: "image",
        title: {
          vi: "Ảnh hướng dẫn đặt vé không có phần mô tả (alt text)",
          en: "Guide image lacks alternative description (alt text)"
        },
        description: {
          vi: "Thẻ `<img>` truyền tải sơ đồ nhà xe không có thuộc tính `alt` mô tả nội dung.",
          en: "Image element `<img>` showing seating chart lacks descriptive `alt` attribute."
        },
        userImpact: {
          vi: "Người khiếm thị bỏ lỡ thông tin quan trọng về sơ đồ ghế ngồi và hướng dẫn lên xe.",
          en: "Visually impaired users miss crucial seating layout and boarding instructions provided inside the image."
        },
        elements: [
          {
            selector: 'img.seating-guide',
            html: '<img src="/assets/bus-layout.jpg" class="seating-guide">',
            failureSummary: 'Thẻ <img> thiếu thuộc tính alt.',
            badCode: '<!-- Lỗi: Thiếu thuộc tính alt -->\n<img src="/assets/bus-layout.jpg" class="seating-guide">',
            goodCode: '<!-- Mã nguồn đã sửa chuẩn WCAG -->\n<img src="/assets/bus-layout.jpg" class="seating-guide" alt="Sơ đồ 36 ghế nằm 2 tầng của xe VIP giường nằm Bắc Nam">',
            fixExplanation: {
              vi: "Thêm thuộc tính `alt='Sơ đồ 36 ghế nằm...'` tóm tắt ngắn gọn nội dung hình ảnh cho người dùng máy đọc màn hình.",
              en: "Add `alt='Sơ đồ 36 ghế nằm...'` attribute concisely summarizing image content for screen reader users."
            }
          }
        ]
      }
    ]
  },
  "registration": {
    url: "https://register.demo.vieta11y.vn",
    scannedAt: new Date().toISOString(),
    score: 65,
    violationCount: 4,
    affectedElementCount: 7,
    screenshotUrl: "/screenshots/register-audit.png",
    violations: [
      {
        id: "button-name",
        impact: "critical",
        impactLabel: { vi: "Nghiêm trọng", en: "Critical" },
        wcag: "WCAG 2.1 A (4.1.2)",
        category: "keyboard",
        title: {
          vi: "Nút gửi biểu mẫu đăng ký chỉ có biểu tượng, không có chữ",
          en: "Registration submit button has icon only, no accessible label"
        },
        description: {
          vi: "Nút bấm chứa thẻ `<i class='fa fa-arrow-right'></i>` không có văn bản hoặc `aria-label` bổ trợ.",
          en: "Button contains `<i class='fa fa-arrow-right'></i>` with no inner text or `aria-label`."
        },
        userImpact: {
          vi: "Screen Reader chỉ đọc là 'Button' trống rỗng, người dùng khiếm thị không biết nút dùng để Gửi hay Hủy.",
          en: "Screen Readers read an empty 'Button', leaving visually impaired users unsure if clicking submits or cancels."
        },
        elements: [
          {
            selector: 'button.btn-submit-icon',
            html: '<button class="btn-submit-icon"><i class="fa fa-arrow-right"></i></button>',
            failureSummary: 'Nút không có tên có thể truy cập (Accessible Name).',
            badCode: '<!-- Lỗi: Nút chỉ có icon -->\n<button class="btn-submit-icon">\n  <i class="fa fa-arrow-right"></i>\n</button>',
            goodCode: '<!-- Mã nguồn đã sửa chuẩn WCAG -->\n<button class="btn-submit-icon" type="submit" aria-label="Hoàn tất đăng ký tài khoản">\n  <span>Đăng ký</span>\n  <i class="fa fa-arrow-right" aria-hidden="true"></i>\n</button>',
            fixExplanation: {
              vi: "Bổ sung `aria-label='Hoàn tất đăng ký tài khoản'` và văn bản mô tả để máy đọc màn hình xướng tên chính xác.",
              en: "Provide `aria-label='Hoàn tất đăng ký tài khoản'` and visible label text for accurate screen reader announcements."
            }
          }
        ]
      },
      {
        id: "color-contrast",
        impact: "serious",
        impactLabel: { vi: "Trung bình", en: "Moderate" },
        wcag: "WCAG 2.1 AA (1.4.3)",
        category: "contrast",
        title: {
          vi: "Chữ điều khoản màu xám mờ trên nền trắng",
          en: "Terms & conditions text is dim gray on white background"
        },
        description: {
          vi: "Văn bản chú thích màu `#a3a3a3` có độ tương phản 2.4:1, không đạt mốc 4.5:1.",
          en: "Secondary text `#a3a3a3` color yields 2.4:1 contrast ratio, failing 4.5:1 requirement."
        },
        userImpact: {
          vi: "Người lớn tuổi không thể đọc các điều khoản dịch vụ và quyền lợi khi đăng ký.",
          en: "Elderly users cannot comfortably read service terms and user rights when registering."
        },
        elements: [
          {
            selector: 'p.terms-text',
            html: '<p class="terms-text">Bằng việc đăng ký, bạn đồng ý với Điều khoản & Chính sách bảo mật.</p>',
            failureSummary: 'Tỷ lệ tương phản màu 2.4:1. Cần tối thiểu 4.5:1.',
            badCode: '<p class="terms-text" style="color: #a3a3a3;">\n  Bằng việc đăng ký, bạn đồng ý với Điều khoản…\n</p>',
            goodCode: '<p class="terms-text" style="color: #334155; font-weight: 500;">\n  Bằng việc đăng ký, bạn đồng ý với Điều khoản…\n</p>',
            fixExplanation: {
              vi: "Cập nhật màu chữ `#334155` tăng tương phản lên 8.2:1.",
              en: "Update text color to `#334155`, boosting contrast ratio to 8.2:1."
            }
          }
        ]
      }
    ]
  },
  "accessible": {
    url: "https://perfect-a11y.demo.vieta11y.vn",
    scannedAt: new Date().toISOString(),
    score: 98,
    violationCount: 0,
    affectedElementCount: 0,
    screenshotUrl: "/screenshots/accessible-audit.png",
    violations: []
  }
};

function isPrivateIp(ip) {
  if (net.isIPv4(ip)) {
    const [a, b] = ip.split(".").map(Number);
    return (
      a === 10 || a === 127 || a === 0 ||
      (a === 169 && b === 254) ||
      (a === 172 && b >= 16 && b <= 31) ||
      (a === 192 && b === 168)
    );
  }

  const normalized = ip.toLowerCase();
  return normalized === "::1" || normalized.startsWith("fc") ||
    normalized.startsWith("fd") || normalized.startsWith("fe80:");
}

async function validatePublicUrl(value) {
  let url;
  try {
    url = new URL(value);
  } catch {
    throw new Error("URL không hợp lệ. Ví dụ: https://example.com");
  }

  if (!["http:", "https:"].includes(url.protocol)) {
    throw new Error("Chỉ hỗ trợ địa chỉ http hoặc https.");
  }

  if (["localhost", "0.0.0.0"].includes(url.hostname)) {
    throw new Error("Không cho phép quét địa chỉ nội bộ.");
  }

  const addresses = await dns.lookup(url.hostname, { all: true });
  if (!addresses.length || addresses.some(({ address }) => isPrivateIp(address))) {
    throw new Error("Không cho phép quét địa chỉ nội bộ.");
  }

  return url.toString();
}

function vietnameseImpact(impact) {
  const labels = {
    critical: { vi: "Nghiêm trọng", en: "Critical" },
    serious: { vi: "Nghiêm trọng", en: "Serious" },
    moderate: { vi: "Trung bình", en: "Moderate" },
    minor: { vi: "Cảnh báo", en: "Warning" }
  };
  return labels[impact] || { vi: "Cảnh báo", en: "Warning" };
}

// Generate WCAG code fix snippets dynamically for standard Playwright Axe rules
function getFixSnippet(ruleId, htmlSnippet) {
  const cleanHtml = htmlSnippet || "";
  if (ruleId.includes("color-contrast")) {
    return {
      badCode: cleanHtml || '<p class="description" style="color: #a3a3a3;">Nội dung chữ màu nhạt</p>',
      goodCode: '<p class="description" style="color: #0f172a; font-weight: 500;">Nội dung chữ có độ tương phản chuẩn (4.5:1+)</p>',
      fixExplanation: {
        vi: "Đổi màu chữ sang màu sẫm hơn để đạt tỷ lệ tương phản tối thiểu 4.5:1 chuẩn WCAG AA.",
        en: "Darken text color to reach minimum 4.5:1 contrast ratio required by WCAG AA."
      }
    };
  }
  if (ruleId.includes("image-alt")) {
    return {
      badCode: cleanHtml || '<img src="banner.jpg">',
      goodCode: '<img src="banner.jpg" alt="Mô tả nội dung hình ảnh chi tiết cho người khiếm thị">',
      fixExplanation: {
        vi: "Bổ sung thuộc tính alt mô tả rõ ràng nội dung hình ảnh cho Screen Reader.",
        en: "Add explicit alt attribute concisely describing image contents for Screen Readers."
      }
    };
  }
  if (ruleId.includes("label") || ruleId.includes("input")) {
    return {
      badCode: cleanHtml || '<input type="text" placeholder="Nhập tên">',
      goodCode: '<label for="user-input">Họ và tên</label>\n<input id="user-input" type="text" placeholder="Nhập tên">',
      fixExplanation: {
        vi: "Bổ sung thẻ <label for='...'> để liên kết rõ ràng tên trường với ô nhập liệu.",
        en: "Add matching <label for='...'> element to bind input field name clearly."
      }
    };
  }
  return {
    badCode: cleanHtml,
    goodCode: `<!-- Thêm aria-label hoặc thuộc tính chuẩn WCAG -->\n${cleanHtml.replace('>', ' aria-label="Mô tả chức năng">')}`,
    fixExplanation: {
      vi: "Thêm ngữ nghĩa HTML5 hoặc thuộc tính aria-label để trình đọc màn hình dễ dàng nhận diện.",
      en: "Add HTML5 semantics or aria-label attribute for screen reader accessibility."
    }
  };
}

app.post("/api/scan", async (req, res) => {
  const { url, demoKey } = req.body || {};

  // Handle Preset Demo Sites instantly for interactive demo without network overhead
  if (demoKey && DEMO_DATASETS[demoKey]) {
    return res.json(DEMO_DATASETS[demoKey]);
  }

  let browser;
  try {
    const targetUrl = await validatePublicUrl(url);
    browser = await chromium.launch({ headless: true });
    const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    const page = await context.newPage();

    await page.goto(targetUrl, { waitUntil: "domcontentloaded", timeout: 30_000 });
    await page.waitForTimeout(1200);

    const results = await new AxeBuilder({ page }).analyze();
    const firstTarget = results.violations[0]?.nodes[0]?.target[0];

    if (firstTarget) {
      await page.locator(firstTarget).first().evaluate((element) => {
        element.style.setProperty("outline", "5px solid #ef4444", "important");
        element.style.setProperty("outline-offset", "3px", "important");
        element.scrollIntoView({ block: "center" });
      }).catch(() => {});
    }

    const fileName = `scan-${Date.now()}-${crypto.randomUUID().slice(0, 8)}.png`;
    const screenshotPath = path.join(__dirname, "public", "screenshots", fileName);
    
    // Ensure screenshots folder exists
    const fs = require("node:fs");
    if (!fs.existsSync(path.dirname(screenshotPath))) {
      fs.mkdirSync(path.dirname(screenshotPath), { recursive: true });
    }

    await page.screenshot({
      path: screenshotPath,
      fullPage: false
    });

    const violations = results.violations.map((violation) => {
      const impactObj = vietnameseImpact(violation.impact);
      const firstNode = violation.nodes[0] || {};
      const fixData = getFixSnippet(violation.id, firstNode.html);

      return {
        id: violation.id,
        impact: violation.impact,
        impactLabel: impactObj,
        wcag: violation.tags?.find(t => t.startsWith("wcag"))?.toUpperCase() || "WCAG 2.1 AA",
        category: violation.id.includes("contrast") ? "contrast" : violation.id.includes("image") ? "image" : violation.id.includes("label") ? "label" : "keyboard",
        title: {
          vi: violation.help,
          en: violation.help
        },
        description: {
          vi: violation.description,
          en: violation.description
        },
        userImpact: {
          vi: "Gây trở ngại cho người lớn tuổi, người có thị lực kém hoặc người dùng phần mềm đọc màn hình.",
          en: "Impedes navigation for elderly users, low-vision individuals, or screen reader users."
        },
        elements: violation.nodes.slice(0, 5).map((node) => ({
          selector: node.target.join(" "),
          html: node.html,
          failureSummary: node.failureSummary,
          badCode: fixData.badCode,
          goodCode: fixData.goodCode,
          fixExplanation: fixData.fixExplanation
        }))
      };
    });

    const failedRules = violations.length;
    const passedRules = results.passes.length;
    const score = Math.max(10, Math.round((passedRules / Math.max(passedRules + failedRules, 1)) * 100));

    res.json({
      url: targetUrl,
      scannedAt: new Date().toISOString(),
      score,
      violationCount: failedRules,
      affectedElementCount: results.violations.reduce((sum, item) => sum + item.nodes.length, 0),
      screenshotUrl: `/screenshots/${fileName}`,
      violations
    });
  } catch (error) {
    console.error("Scan error:", error);
    let errorMsg = error.message || "Không thể mở và kiểm tra website này.";
    if (errorMsg.includes("Executable doesn't exist") || errorMsg.includes("playwright install")) {
      errorMsg = "Trình duyệt tự động Playwright đang được khởi tạo. Bạn có thể sử dụng các mẫu thử nghiệm có sẵn bên dưới trong lúc chờ đợi!";
    }
    res.status(400).json({ error: errorMsg });
  } finally {
    await browser?.close();
  }
});

app.listen(PORT, () => {
  console.log(`VietA11y Server đang chạy tại http://localhost:${PORT}`);
});

