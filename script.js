document.addEventListener("DOMContentLoaded", () => {
  const navItems = document.querySelectorAll(".nav-item");
  const tabContents = document.querySelectorAll(".tab-content");
  const sidebar = document.getElementById("sidebar");
  const menuBtn = document.getElementById("menuBtn");
  const overlay = document.getElementById("sidebarOverlay");

  // ===== 사이드바 네비게이션 (탭 전환) =====
  navItems.forEach((item) => {
    item.addEventListener("click", (e) => {
      e.preventDefault();
      const target = item.dataset.tab;

      // 활성 상태 변경
      navItems.forEach((n) => n.classList.remove("active"));
      item.classList.add("active");

      // 콘텐츠 전환
      tabContents.forEach((c) => c.classList.remove("active"));
      const panel = document.getElementById("tab-" + target);
      if (panel) {
        panel.classList.add("active");
      }

      // 모바일: 사이드바 닫기
      closeSidebar();
    });
  });

  // ===== 모바일 메뉴 토글 =====
  function openSidebar() {
    sidebar.classList.add("open");
    overlay.classList.add("show");
  }

  function closeSidebar() {
    sidebar.classList.remove("open");
    overlay.classList.remove("show");
  }

  if (menuBtn) {
    menuBtn.addEventListener("click", openSidebar);
  }

  if (overlay) {
    overlay.addEventListener("click", closeSidebar);
  }

  // ===== 트리 토글 =====
  document.querySelectorAll("[data-toggle]").forEach((node) => {
    node.addEventListener("click", (e) => {
      if (e.target.closest("input, textarea, a, button")) return;
      node.classList.toggle("open");
    });
  });

  // ===== 연락처 폼 =====
  const contactForm = document.getElementById("contactForm");
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const inputs = contactForm.querySelectorAll(".form-input");
      const name = inputs[0].value.trim();

      alert(`감사합니다, ${name}님! 메시지가 전송되었습니다.`);
      contactForm.reset();
    });
  }
});
