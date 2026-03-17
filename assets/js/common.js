// 슬라이드 목록 정의 (index.html과 슬라이드 페이지 공통 사용)
const SLIDES = [
  { num: "01", file: "slide-01-intro.html", title: "인트로 & 오늘 할 것" },
  { num: "02", file: "slide-02-how-web-works.html", title: "웹이 동작하는 원리" },
  { num: "03", file: "slide-03-html-structure.html", title: "HTML 문서 구조" },
  { num: "04", file: "slide-04-text-tags.html", title: "텍스트 태그" },
  { num: "05", file: "slide-05-links-images.html", title: "링크 & 이미지" },
  { num: "06", file: "slide-06-layout-basic.html", title: "레이아웃 기초" },
  { num: "07", file: "slide-07-css-selectors.html", title: "CSS 셀렉터" },
  { num: "08", file: "slide-08-box-model.html", title: "박스 모델" },
  { num: "09", file: "slide-09-position-flex.html", title: "Flex 레이아웃" },
  { num: "10", file: "slide-10-responsive.html", title: "반응형 레이아웃" },
  { num: "11", file: "slide-11-js-intro.html", title: "자바스크립트 소개" },
  { num: "12", file: "slide-12-variables-operators.html", title: "변수 & 연산" },
  { num: "13", file: "slide-13-conditions-loops.html", title: "조건문 & 반복문" },
  { num: "14", file: "slide-14-dom-basic.html", title: "DOM 조작 기초" },
  { num: "15", file: "slide-15-events.html", title: "이벤트 처리" },
  { num: "16", file: "slide-16-error-console.html", title: "에러 & 콘솔 체험" },
  { num: "17", file: "slide-17-fab-toast.html", title: "FAB & Toast UI" },
  { num: "18", file: "slide-18-mini-project.html", title: "미니 프로젝트" },
  { num: "19", file: "slide-19-review.html", title: "오늘 내용 정리" }
];

function applyStoredTheme() {
  try {
    const stored = window.localStorage.getItem("week1-theme");
    if (stored === "light") {
      document.body.setAttribute("data-theme", "light");
    }
  } catch (e) {
    // 로컬스토리지 사용 불가 시 무시
  }
}

function buildSidebar(currentFile) {
  const container = document.querySelector("[data-role='slide-sidebar']");
  if (!container) return;

  const list = document.createElement("ul");
  list.className = "slide-list";

  SLIDES.forEach((slide) => {
    const li = document.createElement("li");
    const a = document.createElement("a");
    a.href = `../slides/${slide.file}`;

    if (currentFile === slide.file) {
      a.classList.add("current");
    }

    const left = document.createElement("div");
    left.className = "left";

    const num = document.createElement("span");
    num.className = "num";
    num.textContent = slide.num;

    const label = document.createElement("span");
    label.className = "label";
    label.textContent = slide.title;

    left.appendChild(num);
    left.appendChild(label);

    const arrow = document.createElement("span");
    arrow.textContent = "›";
    arrow.style.fontSize = "11px";
    arrow.style.opacity = "0.6";

    a.appendChild(left);
    a.appendChild(arrow);
    li.appendChild(a);
    list.appendChild(li);
  });

  container.appendChild(list);
}

function setupCodeTabs() {
  const panels = document.querySelectorAll("[data-code-panel]");
  panels.forEach((panel) => {
    const tabs = panel.querySelectorAll("[data-code-tab]");
    const blocks = panel.querySelectorAll("[data-lang]");

    tabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        const lang = tab.dataset.codeTab;
        tabs.forEach((t) => t.classList.toggle("is-active", t === tab));
        blocks.forEach((block) => {
          block.classList.toggle("is-active", block.dataset.lang === lang);
        });
      });
    });
  });
}

function setupPrevNext(currentFile) {
  const prevBtn = document.querySelector("[data-nav='prev']");
  const nextBtn = document.querySelector("[data-nav='next']");
  if (!prevBtn && !nextBtn) return;

  const index = SLIDES.findIndex((s) => s.file === currentFile);
  if (index === -1) return;

  if (prevBtn) {
    if (index === 0) {
      prevBtn.disabled = true;
      prevBtn.classList.add("btn-ghost");
    } else {
      prevBtn.addEventListener("click", () => {
        location.href = `../slides/${SLIDES[index - 1].file}`;
      });
    }
  }

  if (nextBtn) {
    if (index === SLIDES.length - 1) {
      nextBtn.disabled = true;
      nextBtn.classList.add("btn-ghost");
    } else {
      nextBtn.addEventListener("click", () => {
        location.href = `../slides/${SLIDES[index + 1].file}`;
      });
    }
  }
}

document.addEventListener("DOMContentLoaded", () => {
  applyStoredTheme();
  setupCodeTabs();
});

