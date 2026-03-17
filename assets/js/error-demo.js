// 에러 페이지 전용 스크립트

function nonExistentFunction() {
  // 이 함수 정의를 고의로 주석 처리해서 ReferenceError를 유발할 수도 있지만,
  // 강의용으로는 함수 이름만 잘못 부르는 예시를 보여주는 편이 이해하기 좋다.
}

function sayHello() {
  console.log("Hello, world! (정상 코드 실행)");
}

function triggerError() {
  // 존재하지 않는 함수 호출로 ReferenceError 유발
  // 강의에서 이 줄을 콘솔 에러 메시지와 함께 짚어 준다.
  // eslint-disable-next-line no-undef
  nonExistentFunctionNotDefined();
}

function triggerSuccess() {
  sayHello();
}

document.addEventListener("DOMContentLoaded", () => {
  const errorBtn = document.querySelector("[data-error-button]");
  const okBtn = document.querySelector("[data-ok-button]");

  if (errorBtn) {
    errorBtn.addEventListener("click", () => {
      triggerError();
    });
  }

  if (okBtn) {
    okBtn.addEventListener("click", () => {
      triggerSuccess();
    });
  }
});

