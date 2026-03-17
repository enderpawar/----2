## 1. 목표

- **대상**: 웹을 처음 접하는 신입생, HTML/CSS/JS 완전 입문자
- **목표**: 슬라이드 1, 슬라이드 2… 와 1:1로 대응되는 데모 웹사이트를 만들어,  
  - 각 슬라이드의 개념을 **즉시 눈으로 확인**할 수 있게 하고  
  - F12(DevTools)로 **실제 에러와 콘솔 로그**를 직접 보게 하며  
  - FAB, Toast 같은 **실무 느낌의 컴포넌트**를 멋지게 시연한다.

> PDF 슬라이드의 세부 제목/내용은 IDE에서 슬라이드를 보며 **수동으로 매핑**한다.  
> 이 Plan.md 는 “구조/패턴”을 먼저 설계하고, 이후 슬라이드별로 세부 내용을 채워 넣는 용도이다.

---

## 2. 전체 구조 설계

- **폴더 구조**
  - `index.html` : 메인 페이지, 슬라이드 리스트 & 현재 슬라이드 미리보기
  - `slides/`
    - `slide-01-intro.html`
    - `slide-02-how-web-works.html`
    - `slide-03-html-structure.html`
    - `slide-04-text-tags.html`
    - `slide-05-links-images.html`
    - `slide-06-layout-basic.html`
    - `slide-07-css-selectors.html`
    - `slide-08-box-model.html`
    - `slide-09-position-flex.html`
    - `slide-10-responsive.html`
    - `slide-11-js-intro.html`
    - `slide-12-variables-operators.html`
    - `slide-13-conditions-loops.html`
    - `slide-14-dom-basic.html`
    - `slide-15-events.html`
    - `slide-16-error-console.html`      ← **에러 페이지 (F12 콘솔 체험)**
    - `slide-17-fab-toast.html`          ← **FAB / Toast 컴포넌트 데모**
    - `slide-18-mini-project.html`       ← 종합 미니 프로젝트
    - `slide-19-review.html`             ← 정리 & 복습
  - `assets/`
    - `css/`
      - `base.css`        : 리셋, 공통 타이포, 컬러 토큰
      - `layout.css`      : 공통 레이아웃(헤더/사이드바/메인)
      - `components.css`  : 카드, 버튼, 코드 박스, 토스트, FAB 등
    - `js/`
      - `common.js`       : 공통 유틸, 슬라이드 네비게이션, 코드 토글
      - `error-demo.js`   : 의도적 에러 유발/복구 코드
      - `ui-fab-toast.js` : FAB, Toast 동작 스크립트

- **공통 레이아웃**
  - 상단: 현재 슬라이드 제목, “이전/다음 슬라이드” 버튼
  - 좌측 사이드바: 슬라이드 목록(번호 + 간단 제목)
  - 메인:
    - 상단: 개념 설명 카드 (간단 요약 문장)
    - 중간: **라이브 데모 영역**
    - 하단: **코드 보기 영역(HTML/CSS/JS 탭)**  
      - “코드 보기” 버튼 클릭 시 `<pre><code>` 토글 표시

---

## 3. 메인 페이지(index.html) 기획

- **기능**
  - 슬라이드 타이틀 리스트를 카드 형태로 나열.
  - 각 카드를 클릭하면 해당 `slides/slide-xx-*.html` 로 이동.
  - 상단에 “강의 팁” 박스를 두어 F12 여는 법, Live Server/브라우저 새로고침 안내 표기.

- **디자인**
  - 심플한 다크 모드 느낌:
    - 배경: `#0f172a`
    - 카드: `#1f2937`
    - 포인트 컬러: 파란색 계열 `#3b82f6`
  - 카드 안에:
    - 슬라이드 번호 배지 (예: `01`, `02`)
    - 간단 제목 (예: “HTML이 뭔가요?”)
    - 한 줄 요약 (예: “브라우저가 문서를 읽는 법을 설명합니다.”)

---

## 4. 슬라이드별 공통 패턴

각 `slide-xx-*.html` 은 아래 패턴을 공통으로 사용한다.

- **헤더**
  - 제목: PDF 슬라이드 제목과 최대한 비슷하게 작성.
  - 부제: “이 슬라이드에서 알게 될 것 1~3개”를 bullet 로 표기.

- **개념 요약 섹션**
  - `div.concept` 안에 짧은 이론 요약:
    - 예: “HTML은 **구조**, CSS는 **디자인**, JS는 **동작**을 담당합니다.”

- **데모 섹션**
  - 슬라이드 핵심 개념을 보여주는 최소 예시:
    - HTML 강의 슬라이드: 실제 태그가 적용된 화면
    - CSS 강의 슬라이드: 색상, 여백, 박스모델 시각화
    - JS 강의 슬라이드: 버튼 클릭 시 텍스트 변경, 카운터 증가 등

- **코드 보기 섹션**
  - HTML / CSS / JS 탭:
    - 탭 버튼 3개 (`HTML`, `CSS`, `JS`)
    - `data-lang="html|css|js"` 로 구분된 `<pre><code>` 블록
  - `common.js` 에서 탭 클릭 시 `active` 클래스 토글.

- **다음으로 넘어가는 질문**
  - 마지막 부분에 1개의 질문:
    - 예: “다음 슬라이드에서는 이 구조에 색을 입혀 볼까요?”

---

## 5. 슬라이드 그룹별 구체 기획

### 5.1 웹/HTML 기초 (1~5번 슬라이드)

- **slide-01-intro.html**
  - 목표: 웹 강의 전체 구조 소개, 앞으로 만들 “최종 미니 프로젝트” 간단 스크린샷/모형 보여주기.
  - 데모: 최종 미니 프로젝트의 축소 버전(간단한 ToDo or 메모 앱 화면) 이미지/마크업.

- **slide-02-how-web-works.html**
  - 목표: 클라이언트-서버, URL, HTTP 요청/응답 개념.
  - 데모:
    - 주소창 모형 + “요청 → 응답” 애니메이션 (CSS transition, keyframe 없이 간단 translate).
    - 단순한 텍스트/화살표로 데이터 흐름 시각화.

- **slide-03-html-structure.html**
  - 목표: `<!DOCTYPE html>`, `<html>`, `<head>`, `<body>` 구조 이해.
  - 데모:
    - 좌측: 실제 HTML 구조 예시 렌더링.
    - 하단 코드 보기: 최소한의 HTML 문서 구조 예제.

- **slide-04-text-tags.html**
  - 목표: `<h1>~<h6>`, `<p>`, `<strong>`, `<em>` 등 텍스트 태그.
  - 데모:
    - 서로 다른 헤딩 크기 비교.
    - 강조/기울임 텍스트 비교.

- **slide-05-links-images.html**
  - 목표: `<a>`, `<img>`, 상대/절대 경로, `alt` 속성.
  - 데모:
    - 이미지 썸네일 클릭 → 새 탭으로 열리는 링크.
    - `alt` 속성이 없을 때/있을 때 차이 설명 텍스트.

### 5.2 CSS 기본 (6~10번 슬라이드)

- **slide-06-layout-basic.html**
  - 목표: 블록/인라인, 기본 레이아웃 감각.
  - 데모:
    - 여러 `div`, `span` 박스를 색상 다르게 표시하고 한 줄/여러 줄 배치 비교.

- **slide-07-css-selectors.html**
  - 목표: 태그/클래스/아이디 셀렉터, 조합 셀렉터.
  - 데모:
    - 같은 HTML 구조에 서로 다른 CSS 셀렉터를 적용해 스타일이 바뀌는 예시.

- **slide-08-box-model.html**
  - 목표: margin, border, padding, content 박스 이해.
  - 데모:
    - 하나의 박스를 크게 보여주고, 버튼으로 margin/padding 값을 증가시키며 시각적으로 변화를 보여줌.

- **slide-09-position-flex.html**
  - 목표: `display: flex` 기본, `justify-content`, `align-items`.
  - 데모:
    - 3개 박스를 flex 컨테이너 안에 넣고 버튼으로 정렬 옵션 변경.

- **slide-10-responsive.html**
  - 목표: 미디어 쿼리, 반응형 레이아웃 개념.
  - 데모:
    - 브라우저 폭을 줄이면 3열 → 1열로 변하는 카드 레이아웃.

### 5.3 JS 기초 (11~15번 슬라이드)

- **slide-11-js-intro.html**
  - 목표: JS가 하는 역할, HTML/CSS와의 관계.
  - 데모:
    - 버튼 클릭 시 텍스트가 바뀌거나 색상이 변경되는 간단 상호작용.

- **slide-12-variables-operators.html**
  - 목표: 변수 선언(`let`, `const`), 간단 연산.
  - 데모:
    - 입력창 2개에 숫자를 넣고 “더하기” 버튼 클릭 → 결과 표시.
    - 콘솔에 연산 과정 `console.log` 출력 (DevTools에서 확인).

- **slide-13-conditions-loops.html**
  - 목표: `if`, `for` 기본 패턴.
  - 데모:
    - 점수 입력 후 “합격/불합격” 표시.
    - 배열의 요소를 `for` 문으로 돌며 리스트 렌더링.

- **slide-14-dom-basic.html**
  - 목표: `document.querySelector`, `innerText`, `innerHTML`.
  - 데모:
    - 버튼 클릭 시 특정 요소의 텍스트를 변경.
    - DOM 선택 실패 시 에러 메시지 소개 (다음 슬라이드의 에러 페이지와 연결).

- **slide-15-events.html**
  - 목표: `addEventListener`, 주요 이벤트 타입(click, input 등).
  - 데모:
    - 입력창에 타이핑할 때마다 실시간으로 미리보기 영역에 반영.

---

## 6. 에러 페이지 & 콘솔 체험 (slide-16-error-console.html)

- **목표**
  - F12(DevTools) 열어서 **실제 에러 메시지**를 보는 경험 제공.
  - 에러를 유발한 **문제 코드**와, 이를 수정한 **정상 코드**를 나란히 비교.

- **구성**
  - 상단 안내:
    - “1) F12 키를 눌러 개발자 도구를 여세요.”
    - “2) `Console` 탭을 선택하세요.”
    - “3) 아래 버튼을 눌러 에러를 발생시켜 보세요.”
  - 버튼 2개:
    - `에러 발생!` 버튼
      - `error-demo.js` 안에 존재하지 않는 함수 호출 예:
        - `nonExistentFunction(); // ReferenceError 유발`
      - 클릭 시 콘솔에서 ReferenceError가 나는 것을 보여줌.
    - `정상 코드 실행` 버튼
      - 정상 함수 `sayHello()` 를 실행하여 콘솔에 “Hello, world!” 출력.
  - 코드 보기:
    - 에러 버전 JS 코드
    - 수정된 JS 코드
    - 에러 메시지 예시 텍스트 설명:
      - “ReferenceError: nonExistentFunction is not defined”

- **설명 포인트**
  - 에러 메시지에서 **어떤 파일 몇 번째 줄**인지 확인하는 법.
  - 빨간 줄/아이콘이 콘솔에 표시되는 모습.

---

## 7. FAB & Toast 컴포넌트 (slide-17-fab-toast.html)

- **목표**
  - 실무에서 자주 보는 FAB(Floating Action Button)과 Toast 알림을 예시로,
    - CSS로 **모던한 UI**를 만들고
    - JS로 **상호작용(클릭 → 토스트 표시)** 을 구현한다.

- **FAB 디자인**
  - 화면 오른쪽 하단에 원형 버튼:
    - 크기: 56x56px
    - 배경색: 그라디언트 or 포인트 컬러 (`linear-gradient(135deg, #3b82f6, #6366f1)`)
    - 아이콘: `+` 또는 간단한 아이콘 문자
    - 박스 쉐도우로 살짝 떠 있는 느낌.

- **Toast 디자인**
  - 화면 하단 중앙/우측에 잠깐 나타나는 알림 박스:
    - 배경: 반투명 다크 (`rgba(15, 23, 42, 0.95)`)
    - 텍스트: 흰색
    - 모서리 둥글게, 그림자 적용
    - CSS 애니메이션:
      - 위로 슬라이드 인 → 몇 초 후 서서히 투명해지며 사라짐.

- **동작 시나리오**
  - FAB 클릭 → `showToast("할 일을 추가해볼까요?")` 호출.
  - `ui-fab-toast.js`:
    - `showToast(message)` 함수:
      - 토스트 DOM을 생성/또는 숨겨진 토스트를 재사용.
      - 메시지 설정 후 `active` 클래스 추가 → CSS 트랜지션으로 등장.
      - `setTimeout` 으로 2~3초 후 `active` 제거.
  - 코드 보기 섹션에서:
    - FAB HTML 구조
    - FAB/Toast 관련 CSS
    - `showToast` JS 함수 코드.

- **설명 포인트**
  - “디자인은 CSS, 동작은 JS” 라는 역할 분리가 이 예시만으로도 자연스럽게 드러나게 구성.

---

## 8. 미니 프로젝트 (slide-18-mini-project.html)

- **목표**
  - 지금까지 배운 HTML/CSS/JS를 모두 써서 **아주 작은 1페이지 앱**을 완성.
  - 예: “할 일 목록 ToDo” 또는 “간단 메모 앱”

- **기능**
  - 입력창 + “추가” 버튼으로 아이템 추가.
  - 리스트에서 아이템 클릭 시 완료 표시(취소선/색상 변경).
  - FAB 클릭 시 ToDo 추가 입력창으로 스크롤 또는 포커스 이동.
  - 작업 완료 시 Toast 로 “추가되었습니다” 등의 메시지 표시.

- **학습 연결**
  - HTML: 폼, 리스트 구조.
  - CSS: 레이아웃, 박스모델, 버튼 스타일.
  - JS: DOM 선택, 이벤트, 조건/반복, 간단한 배열 조작.

---

## 9. 정리 슬라이드 (slide-19-review.html)

- **내용**
  - “오늘 만든 것” 리스트:
    - HTML 구조 이해
    - CSS로 스타일 적용
    - JS로 동작 추가
    - 에러 콘솔 확인
    - FAB & Toast 컴포넌트
    - 미니 프로젝트
  - “다음에 할 수 있는 것” 리스트:
    - 더 많은 컴포넌트 만들기
    - 로컬스토리지 사용해 데이터 저장해보기
    - 간단한 SPA 구조로 확장해보기 등.

---

## 10. 구현 순서 제안

1. **공통 스타일/레이아웃 먼저**
   - `base.css`, `layout.css`, `components.css` 와 `common.js` 작성.
   - 슬라이드 템플릿 HTML 하나를 만든 뒤 다른 슬라이드로 복제.
2. **메인 페이지(index.html) 구성**
   - 카드 리스트에서 각 슬라이드로 이동 가능하게 링크 연결.
3. **HTML/CSS 기초 슬라이드(1~10) 구현**
   - 시각적으로 눈에 잘 들어오는 예시 위주로.
4. **JS 기초 슬라이드(11~15) 구현**
   - 콘솔 출력, DOM 조작, 이벤트 중심으로 구성.
5. **에러 페이지, FAB/Toast, 미니 프로젝트(16~18) 구현**
   - `error-demo.js`, `ui-fab-toast.js` 완성.
6. **정리 슬라이드(19) 및 마무리 다듬기**
   - 디자인/텍스트 미세 조정, 슬라이드 네비게이션 확인.

---

## 11. 강의 운영 팁 (발표자용 메모)

- **에러 페이지에서 할 것**
  - 일부러 `nonExistentFunction()` 에서 ReferenceError를 발생시키고,
  - 학생들에게 “에러 메시지를 읽으면서 어디서 문제가 나는지 추적”하는 법을 보여준다.
- **FAB & Toast 슬라이드에서 할 것**
  - FAB/Toast 가 실제 앱에서 어떻게 쓰이는지(예: 모바일 메일 앱, 메모 앱)를 짧게 언급.
  - CSS/JS 코드 일부를 실시간으로 수정해 색상/위치/메시지를 바꾸며 “코드를 고치면 즉시 화면이 바뀐다”는 경험을 강조.
- **미니 프로젝트에서 할 것**
  - 실시간 코딩으로 하나의 기능(예: ToDo 추가)만 직접 구현해 보이기.
  - 나머지는 과제로 주거나, 완성본을 제공하여 학생들이 직접 뜯어보도록 유도.

