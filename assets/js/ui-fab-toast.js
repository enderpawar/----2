// FAB & Toast 공통 스크립트 (브라우저 전역 함수 버전)

let toastContainer;

function ensureToastContainer() {
  if (!toastContainer) {
    toastContainer = document.createElement("div");
    toastContainer.className = "toast-container";
    document.body.appendChild(toastContainer);
  }
}

function showToast(message) {
  ensureToastContainer();
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.innerHTML = `
    <div class="toast-dot"></div>
    <div>${message}</div>
  `;
  toastContainer.appendChild(toast);

  // 등장 애니메이션
  requestAnimationFrame(() => {
    toast.classList.add("is-active");
  });

  // 2.5초 후 사라짐
  setTimeout(() => {
    toast.classList.remove("is-active");
    setTimeout(() => {
      toast.remove();
    }, 220);
  }, 2500);
}

// 전역에서도 사용할 수 있게 브라우저 환경이면 window에 붙여준다.
if (typeof window !== "undefined") {
  window.showToast = showToast;
}

