# 김건희의 원본 커밋 이력

[작업별로 변경 줄 펼쳐 보기](https://gunheekim-0816.github.io/gudokjigi/code/)　/　[코드와 테스트](README.md)　/　[포트폴리오](https://gunheekim-0816.github.io/gudokjigi/)

팀 저장소의 병합 이력에서 추린 **원본 커밋 17건**입니다. 원래 작업 날짜는 한국 시간으로 표시했습니다. 개인 저장소의 Commits에는 이 자료를 공개한 날짜가 남습니다. PR 번호는 팀 저장소 기준입니다. 아래 증감 줄 수와 변경 내용은 공개한 파일에 한정합니다.

| 날짜 | 원본 커밋 | PR | 변경 내용 | 추가 / 삭제 |
| --- | --- | --- | --- | ---: |
| 2026-12-16 | [`fbbc25e2`](#commit-fbbc25e2) | 110 | [새 탭의 밝은 테마](https://gunheekim-0816.github.io/gudokjigi/code/#fbbc25e2) | +7 / −21 |
| 2026-12-16 | [`f84121e5`](#commit-f84121e5) | 109 | [일곱 메뉴의 기능별 연습](https://gunheekim-0816.github.io/gudokjigi/code/#f84121e5) | +240 / −0 |
| 2026-12-16 | [`6fec8c3c`](#commit-6fec8c3c) | 108 | [가계부와 결제 달력 연결](https://gunheekim-0816.github.io/gudokjigi/code/#6fec8c3c) | +244 / −0 |
| 2026-12-16 | [`51099053`](#commit-51099053) | 107 | [날짜별 결제 일기](https://gunheekim-0816.github.io/gudokjigi/code/#51099053) | +213 / −0 |
| 2026-12-14 | [`6446e40a`](#commit-6446e40a) | 101 | [가져오기 진행 상태 표시](https://gunheekim-0816.github.io/gudokjigi/code/#6446e40a) | +8 / −8 |
| 2026-12-14 | [`941d6f39`](#commit-941d6f39) | 89 | [Google 로그인 재시도](https://gunheekim-0816.github.io/gudokjigi/code/#941d6f39) | +58 / −0 |
| 2026-12-14 | [`202c0abb`](#commit-202c0abb) | 100 | [AWS 배포 설정 검사](https://gunheekim-0816.github.io/gudokjigi/code/#202c0abb) | +128 / −0 |
| 2026-12-14 | [`7b0b7d48`](#commit-7b0b7d48) | 99 | [공식 요금 수집과 가격 이력](https://gunheekim-0816.github.io/gudokjigi/code/#7b0b7d48) | +375 / −0 |
| 2026-12-14 | [`247da447`](#commit-247da447) | 98 | [화면 모드 전환](https://gunheekim-0816.github.io/gudokjigi/code/#247da447) | +46 / −0 |
| 2026-12-14 | [`0d3bfb09`](#commit-0d3bfb09) | 95 | [예시 구독 불러오기](https://gunheekim-0816.github.io/gudokjigi/code/#0d3bfb09) | +109 / −0 |
| 2026-12-14 | [`c9cc1cdc`](#commit-c9cc1cdc) | 93 | [메뉴 순서 복원](https://gunheekim-0816.github.io/gudokjigi/code/#c9cc1cdc) | +66 / −0 |
| 2026-12-14 | [`832b4e8e`](#commit-832b4e8e) | 92 | [미사용 구독과 예상 절감액](https://gunheekim-0816.github.io/gudokjigi/code/#832b4e8e) | +379 / −0 |
| 2026-12-14 | [`74f4487f`](#commit-74f4487f) | 91 | [명세서의 중복 거래와 취소 구분](https://gunheekim-0816.github.io/gudokjigi/code/#74f4487f) | +227 / −0 |
| 2026-11-29 | [`c88db402`](#commit-c88db402) | 26 | [주간 요약 설정 복원](https://gunheekim-0816.github.io/gudokjigi/code/#c88db402) | +41 / −0 |
| 2026-11-29 | [`94740fa6`](#commit-94740fa6) | 25 | [줄바꿈이 섞인 서비스명 처리](https://gunheekim-0816.github.io/gudokjigi/code/#94740fa6) | +35 / −9 |
| 2026-11-29 | [`5e3b9dd3`](#commit-5e3b9dd3) | 25 | [알림이 가리키는 결제일 유지](https://gunheekim-0816.github.io/gudokjigi/code/#5e3b9dd3) | +23 / −8 |
| 2026-11-29 | [`48e479d1`](#commit-48e479d1) | 25 | [결제 알림 중복 방지](https://gunheekim-0816.github.io/gudokjigi/code/#48e479d1) | +307 / −0 |

<a name="commit-fbbc25e2"></a>

### 새 탭의 밝은 테마

선택한 테마는 탭별로 저장하고, 기능별 연습의 설명도 새 동작에 맞췄습니다.

2026-12-16 12:14 KST　/　PR 110　/　[변경 줄 보기](https://gunheekim-0816.github.io/gudokjigi/code/#fbbc25e2)

`fbbc25e2d72a9e3acaf988c610fd874355cd68b4`

> 006-T004 새 탭 흰색 기본값과 테마별 글자 대비 개선 (#110)

- [tutorial-lessons.ts](tutorial-lessons.ts)　변경 +2 / −2　`web/src/app/(app)/tutorial-lessons.ts`
- [theme-toggle.tsx](theme-toggle.tsx)　변경 +5 / −19　`web/src/app/theme-toggle.tsx`

<details><summary>tutorial-lessons.ts 변경 줄</summary>

```diff
@@ -216,10 +216,10 @@ export function lessonsFor(demo: boolean): Lesson[] {
           rows: [["01", "대시보드"], ["02", "내 구독"]], action: "내 구독 위로 이동" },
         { title: "순서 확인하기", hint: "저장하면 이 브라우저의 내 계정에 적용돼요. ‘기본 순서로’를 누르면 원래 순서로 돌릴 수 있어요.",
           rows: [["01", "내 구독"], ["02", "대시보드"]], action: "저장" },
-        { title: "밝은 화면이 눈부시다면", hint: "달 모양을 누르면 어두운 화면으로 전환해요. 연습에서는 예시만 바뀌어요.",
+        { title: "밝은 화면이 눈부시다면", hint: "해 모양을 누르면 어두운 화면으로 바뀌어요. 연습에서는 예시만 바뀌어요.",
           rows: [["화면 모드", "라이트"]], action: "다크 모드로 전환" },
       ],
-      result: { title: "어두운 화면 미리 보기", hint: "다시 밝게 보려면 해 모양을 누르세요. 화면 모드는 사용하는 브라우저에 남아요.",
+      result: { title: "어두운 화면 미리 보기", hint: "다시 밝게 보려면 달 모양을 누르세요. 선택은 이 탭에서만 유지돼요.",
         visual: "dark", rows: [["01", "내 구독"], ["02", "대시보드"]] },
     },
   ];
```

</details>

<details><summary>theme-toggle.tsx 변경 줄</summary>

```diff
@@ -1,26 +1,12 @@
 "use client";
 
-import { useEffect } from "react";
-
-const key = "gudokjigi.theme";
-
 export function ThemeToggle() {
-  useEffect(() => {
-    function sync(event: StorageEvent) {
-      if (event.key === key || event.key === null) {
-        document.documentElement.dataset.theme = event.newValue === "dark" ? "dark" : "light";
-      }
-    }
-    window.addEventListener("storage", sync);
-    return () => window.removeEventListener("storage", sync);
-  }, []);
-
   function toggle() {
     const root = document.documentElement;
     const next = root.dataset.theme === "dark" ? "light" : "dark";
     root.dataset.theme = next;
     try {
-      localStorage.setItem(key, next);
+      sessionStorage.setItem("gudokjigi.tab-theme", next);
     } catch {
       // 저장을 차단한 브라우저에서도 현재 화면의 선택은 적용한다.
     }
@@ -28,18 +14,18 @@ export function ThemeToggle() {
 
   return (
     <button className="theme-toggle" type="button" onClick={toggle}>
-      <span className="theme-moon" title="다크 모드로 전환">
+      <span className="theme-moon" title="라이트 모드로 전환">
         <svg aria-hidden="true" viewBox="0 0 24 24">
           <path d="M20.5 14.4A9 9 0 0 1 9.6 3.5a9 9 0 1 0 10.9 10.9Z" />
         </svg>
-        <span className="sr">다크 모드로 전환</span>
+        <span className="sr">라이트 모드로 전환</span>
       </span>
-      <span className="theme-sun" title="라이트 모드로 전환">
+      <span className="theme-sun" title="다크 모드로 전환">
         <svg aria-hidden="true" viewBox="0 0 24 24">
           <circle cx="12" cy="12" r="4" />
           <path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5" />
         </svg>
-        <span className="sr">라이트 모드로 전환</span>
+        <span className="sr">다크 모드로 전환</span>
       </span>
     </button>
   );
```

</details>


<a name="commit-f84121e5"></a>

### 일곱 메뉴의 기능별 연습

시연 계정과 일반 계정에 맞춰 메뉴별로 연습할 내용과 예시 화면을 구성했습니다.

2026-12-16 12:07 KST　/　PR 109　/　[변경 줄 보기](https://gunheekim-0816.github.io/gudokjigi/code/#f84121e5)

`f84121e5cd97bc2bcbe53bb660fd50f576719c32`

> 006-T005 기존 1분 코스에 일곱 메뉴의 기능별 연습 추가 (#109)

- [tutorial-lessons.ts](tutorial-lessons.ts)　추가 +240 / −0　`web/src/app/(app)/tutorial-lessons.ts`

<details><summary>tutorial-lessons.ts 변경 줄</summary>

```diff
@@ -0,0 +1,240 @@
+// 006-T005. 버튼은 다음 예시로만 이어져요. 계정, 파일, 메일과 연결하지 않아요.
+export const menus = {
+  dash: "대시보드", list: "내 구독", usage: "이용 분석", cal: "결제 캘린더",
+  ledger: "가계부", sav: "아낀 돈", settings: "설정",
+} as const;
+export type Menu = keyof typeof menus;
+export const brands = {
+  netflix: "넷플릭스", spotify: "스포티파이", youtube: "유튜브 프리미엄",
+  chatgpt: "ChatGPT Plus", coupang: "쿠팡 와우", naver: "네이버 멤버십",
+} as const;
+type Row = [label: string, value: string, logo?: keyof typeof brands];
+export type Frame = {
+  title: string;
+  hint: string;
+  action?: string;
+  rows: Row[];
+  visual?: "week" | "date" | "sticker" | "switch" | "dark" | "receipt" | "import";
+};
+export type Lesson = {
+  id: string;
+  menu: Menu;
+  title: string;
+  steps: (Frame & { action: string })[];
+  result: Frame & { action?: never };
+};
+
+const sampleImport: Lesson = {
+  id: "demo", menu: "dash", title: "예시 구독 불러오기",
+  steps: [
+    { title: "등록한 구독 0개", hint: "예시 영수증에서 구독료와 결제일을 찾아보세요. 개인 메일은 열지 않아요.",
+      visual: "import", rows: [["월 구독료", "0원"]], action: "구독 정보 불러오기" },
+    { title: "영수증 6개를 확인했어요", hint: "불러온 목록을 열고 매달 내는 금액을 확인해 보세요.",
+      visual: "import", rows: [["넷플릭스", "13,500원", "netflix"], ["스포티파이", "6,600원", "spotify"]], action: "불러온 구독 6개 보기" },
+  ],
+  result: { title: "월 구독료 76,790원", hint: "연습이 끝나면 실제 대시보드에서 불러오세요. 시연 계정의 목록은 로그아웃하면 초기화돼요.",
+    rows: [["넷플릭스", "13,500원", "netflix"], ["쿠팡 와우", "7,890원", "coupang"], ["네이버 멤버십", "4,900원", "naver"],
+      ["스포티파이", "6,600원", "spotify"], ["ChatGPT Plus", "29,000원", "chatgpt"], ["유튜브 프리미엄", "14,900원", "youtube"]] },
+};
+
+const gmail: Lesson = {
+  id: "gmail", menu: "list", title: "Gmail에서 구독 찾기",
+  steps: [
+    { title: "결제 영수증 찾기", hint: "Google 시험 계정으로 로그인하면 대시보드와 구독 추가 화면에 버튼이 보여요. 여기서는 예시로 연습해요.",
+      rows: [["구독 추가", "메일로 찾기"]], action: "Gmail에서 구독 불러오기" },
+    { title: "조회 기간을 골라요", hint: "지난달 같은 시각부터 지금까지 찾아봐요. 특정 달만 보려면 월을 선택하세요.",
+      rows: [["조회할 메일", "결제 영수증"], ["월 선택", "특정 월"]], action: "최근 한 달" },
+    { title: "후보부터 확인해요", hint: "실제 조회는 메일 읽기에 별도로 동의해야 해요. 자동 추가를 끄고 후보부터 살펴봐요.",
+      rows: [["이번에 자동 추가", "꺼짐"], ["조회 기간", "최근 한 달"]], action: "Google에서 동의하고 찾기" },
+    { title: "등록 전 금액과 날짜 확인", hint: "영수증에서 찾은 구독의 결제 주기와 금액을 확인한 뒤 추가하세요.",
+      rows: [["넷플릭스", "13,500원", "netflix"], ["결제 주기", "매월"], ["결제일", "17일"]], action: "확인하고 추가" },
+  ],
+  result: { title: "구독 1개를 골랐어요", hint: "실제 메일 조회나 등록은 없었어요. 최근 한 달을 조회할 때만 조건이 분명한 새 구독의 자동 추가를 선택할 수 있어요.",
+    rows: [["넷플릭스", "매월 17일", "netflix"]] },
+};
+
+export function lessonsFor(demo: boolean): Lesson[] {
+  return [
+    ...(demo ? [sampleImport] : []),
+    {
+      id: "week", menu: "dash", title: "이번 주 결제 살펴보기",
+      steps: [
+        { title: "주별 결제액", hint: "세 번째 막대를 눌러 이번 주에 얼마가 나갈지 확인해 보세요. 월 합계에서는 결제 완료와 남은 결제도 나눠 볼 수 있어요.",
+          visual: "week", rows: [], action: "3주차" },
+        { title: "3주차에 나갈 돈", hint: "선택한 주에 결제할 구독만 모아 보세요.",
+          rows: [["결제 예정", "2건"], ["합계", "21,390원"]], action: "이 주의 구독 보기" },
+        { title: "이번 주 구독 2개", hint: "서비스 검색에서 이름으로도 찾을 수 있어요. 넷플릭스의 요금제를 열어 보세요.",
+          rows: [["넷플릭스", "17일", "netflix"], ["쿠팡 와우", "19일", "coupang"]], action: "자세히 보기" },
+      ],
+      result: { title: "다음 결제는 17일이에요", hint: "구독 상세에서 요금제와 결제 주기를 확인할 수 있어요.",
+        rows: [["넷플릭스", "스탠다드", "netflix"], ["월 구독료", "13,500원"]] },
+    },
+    gmail,
+    {
+      id: "manual", menu: "list", title: "직접 등록과 무료체험",
+      steps: [
+        { title: "목록에 없는 구독 추가", hint: "구독 추가 화면에서 서비스 이름을 검색해도 안 보이면 직접 입력할 수 있어요.",
+          rows: [["서비스 이름 검색", "독서 모임"], ["검색 결과", "0개"]], action: "직접 입력" },
+        { title: "체험 기간도 기록해요", hint: "체험이 끝나면 매월 5,000원이 나가는 모임이에요. 무료체험을 표시해 보세요.",
+          rows: [["서비스 이름", "독서 모임"], ["결제 금액", "5,000원"], ["주기", "매월"]], action: "무료체험 중이에요" },
+        { title: "첫 결제일을 확인해요", hint: "무료체험이 끝나는 날짜와 이후에 낼 금액을 확인하고 등록해 보세요.",
+          rows: [["첫 결제일", "7일 뒤"], ["체험 후", "월 5,000원"]], action: "직접 추가" },
+      ],
+      result: { title: "체험 종료 전 확인", hint: "무료체험이 끝나기 전에 구독을 계속할지 결정하세요.",
+        rows: [["독서 모임", "무료체험 중"], ["종료까지", "7일"]] },
+    },
+    {
+      id: "manage", menu: "list", title: "구독 찾기와 수정",
+      steps: [
+        { title: "원하는 구독 찾기", hint: "서비스 이름을 검색하거나 분류를 골라요. 이번에는 요금이 높은 순으로 정렬해 보세요.",
+          rows: [["스포티파이", "6,600원", "spotify"], ["넷플릭스", "13,500원", "netflix"]], action: "금액 높은순" },
+        { title: "상세 화면 열기", hint: "먼저 나오는 넷플릭스를 선택해 보세요.",
+          rows: [["넷플릭스", "13,500원", "netflix"], ["스포티파이", "6,600원", "spotify"]], action: "넷플릭스" },
+        { title: "결제일이 달라졌나요?", hint: "구독 상세에서 등록한 정보를 고쳐요. 지우기는 구독지기에서 기록만 지우는 기능이에요.",
+          rows: [["넷플릭스", "스탠다드", "netflix"], ["결제일", "매월 17일"]], action: "고치기" },
+        { title: "바꾼 날짜를 확인해요", hint: "결제일을 20일로 바꾼 예시예요. 변경한 내용을 저장해 보세요.",
+          rows: [["기존 결제일", "17일"], ["새 결제일", "20일"]], action: "저장하기" },
+      ],
+      result: { title: "다음 결제일이 바뀌었어요", hint: "구독지기에 기록한 일정만 바뀌어요. 실제 청구일은 서비스에서 확인하세요.",
+        rows: [["넷플릭스", "매월 20일", "netflix"]] },
+    },
+    ...(demo ? [screenTime] : []),
+    {
+      id: "csv", menu: "usage", title: "넷플릭스 시청 기록 분석",
+      steps: [
+        { title: "시청 기록 준비", hint: "넷플릭스 프로필에서 시청 기록 전체를 내려받아요. 여기서는 파일을 열지 않고 예시를 분석해요.",
+          rows: [["넷플릭스", "CSV", "netflix"], ["제목과 날짜", "5MB 이하"]], action: "CSV 파일 선택" },
+        { title: "최근 30일에 본 날이 없어요", hint: "다른 프로필과 기기에서도 정말 안 봤을 때만 확인해요. 기록이 없는 다른 서비스는 미사용으로 세지 않아요.",
+          rows: [["시청한 날", "0일"], ["마지막 시청일", "42일 전"]], action: "다른 프로필과 기기도 확인했어요" },
+      ],
+      result: { title: "해지하면 월 13,500원 절감 예상", hint: "등록한 넷플릭스 요금 기준이에요. CSV로는 시청한 날짜만 알 수 있고 실제 재생 시간은 알 수 없어요.",
+        rows: [["넷플릭스", "해지 검토", "netflix"]] },
+    },
+    {
+      id: "date", menu: "cal", title: "날짜별 결제와 지출",
+      steps: [
+        { title: "결제일을 눌러 보세요", hint: "17일에 나갈 구독료와 이미 쓴 생활비를 따로 확인해요.",
+          visual: "date", rows: [], action: "17일" },
+        { title: "17일에 쓴 돈은 얼마일까요?", hint: "구독 예정액은 오늘 쓴 돈에 더하지 않아요. 날짜 아래의 지출 내역을 열어 보세요.",
+          rows: [["넷플릭스", "예정 13,500원", "netflix"], ["가계부 지출", "2건"]], action: "가계부 지출 2건" },
+      ],
+      result: { title: "17일 지출 12,500원", hint: demo ? "연습을 위한 가상 지출이에요. 시연 달력의 12월 13일을 누르면 실제 시연용 거래 두 건을 볼 수 있어요." : "같은 브라우저에서 가계부 지출을 수정하거나 지우면 달력에도 반영돼요. 수입은 지출에 포함되지 않아요.",
+        visual: "receipt", rows: [["카페", "4,500원"], ["점심 식사", "8,000원"]] },
+    },
+    {
+      id: "journal", menu: "cal", title: "소비 일기와 꾸미기",
+      steps: [
+        { title: "일기를 쓸 날짜 고르기", hint: "달력에서 17일을 선택하세요. 테마를 누르면 달력 전체의 분위기도 바꿀 수 있어요.",
+          visual: "date", rows: [], action: "17일" },
+        { title: "오늘의 기분과 한 줄", hint: "기분을 고르고 일기를 쓰세요. 펜 색상과 속지도 고를 수 있어요.",
+          rows: [["기분 선택", "뿌듯해요"], ["일기 쓰기", "도시락을 챙긴 날"]], action: "꾸미기" },
+        { title: "달력에 스티커 붙이기", hint: "스티커를 고르고 붙일 날짜를 눌러요. 일기 안의 스티커는 끌거나 방향키로 옮길 수 있어요.",
+          visual: "sticker", rows: [], action: "17일" },
+        ...(demo ? [] : [{ title: "일기와 꾸미기 저장", hint: "달력에 남기려면 저장을 눌러 주세요. 이번 연습은 기기에 저장되지 않아요.",
+          rows: [["17일", "★ 도시락을 챙긴 날"]] as Row[], action: "저장" }]),
+      ],
+      result: { title: "17일에 남긴 일기", hint: demo ? "시연용 일기는 결제 캘린더를 떠나면 사라져요." : "일기와 꾸미기는 저장한 계정의 이 브라우저에서만 보여요.",
+        rows: [["★ 뿌듯해요", "도시락을 챙긴 날"]] },
+    },
+    {
+      id: "budget", menu: "ledger", title: "월 예산과 지출 입력",
+      steps: [
+        { title: "이번 달 예산 정하기", hint: "월을 고른 뒤 예산 카드의 연필을 눌러요. 예산을 이미 정했다면 남은 예산 옆에 있어요.",
+          rows: [["이번 달 지출", "0원"]], action: "월 예산 정하기 ✎" },
+        { title: "한 달 예산 30만 원", hint: "예산을 저장하면 지출할 때마다 얼마가 남았는지 보여요.",
+          rows: [["매월 사용할 예산", "300,000원"]], action: "예산 저장" },
+        { title: "카페에서 쓴 돈 기록하기", hint: "가계부에서 내역을 추가해 보세요. 수입을 적을 때는 거래 종류를 바꾸세요.",
+          rows: [["남은 예산", "300,000원"]], action: "＋ 내역 추가" },
+        { title: "지출 날짜와 분류 확인", hint: "17일에 마신 커피 한 잔을 지출로 저장해요.",
+          rows: [["날짜", "17일"], ["분류", "카페"], ["금액", "4,500원"]], action: "저장하기" },
+      ],
+      result: { title: "남은 예산 295,500원", hint: demo ? "시연 가계부의 수정은 임시예요. 달력에는 별도의 예시 거래가 보여요." : "직접 입력한 지출은 결제 캘린더의 17일에도 보여요. 거래 내역에서 항목을 눌러 수정하거나 삭제할 수 있어요.",
+        visual: "receipt", rows: [["월 예산", "300,000원"], ["카페 지출", "4,500원"]] },
+    },
+    {
+      id: "link", menu: demo ? "cal" : "ledger", title: demo ? "가계부 거래 연결" : "가계부에서 달력까지",
+      steps: demo ? [
+        { title: "12월 13일 구독 결제", hint: "달력에서 지난 결제일을 눌러요. 예시 거래와 일치하는 구독은 연결 버튼이 나타나요.",
+          rows: [["유튜브 프리미엄", "14,900원", "youtube"]], action: "가계부 내역 연결" },
+        { title: "같은 결제인지 확인", hint: "서비스와 금액을 비교하세요. 이미 기록된 거래를 구독 일정에 연결해요.",
+          rows: [["구독 일정", "14,900원"], ["가계부 예시", "14,900원"]], action: "이 거래와 연결" },
+      ] : [
+        { title: "거래 내역에서 지출 수정", hint: "앞서 입력한 커피값을 눌러 금액을 고쳐 보세요. 잘못 추가한 내역은 ‘이 내역 삭제’로 지울 수 있어요.",
+          rows: [["17일", "4,500원"]], action: "카페" },
+        { title: "금액을 4,000원으로 변경", hint: "수정한 지출을 저장해요. 사용처와 분류, 날짜도 함께 고칠 수 있어요.",
+          rows: [["기존 금액", "4,500원"], ["수정할 금액", "4,000원"]], action: "수정하기" },
+        { title: "17일로 바로 이동", hint: "저장 후 나타난 링크로 결제 캘린더를 열어 보세요.",
+          rows: [["17일 카페", "4,000원"]], action: "캘린더에서 보기" },
+      ],
+      result: demo
+        ? { title: "가계부 연결됨", hint: "같은 지출을 두 번 더하지 않아요. 잘못 연결했다면 ‘연결 해제’를 누르세요.",
+            rows: [["유튜브 프리미엄", "14,900원", "youtube"], ["추가 지출", "0원"]] }
+        : { title: "17일 지출도 4,000원", hint: "같은 브라우저에서 입력한 지출을 자동으로 보여 줘요. 가계부에서 삭제하면 달력에서도 사라져요.",
+            rows: [["카페", "4,000원"], ["지출 합계", "4,000원"]] },
+    },
+    {
+      id: "statement", menu: "ledger", title: "명세서에서 거래 고르기",
+      steps: [
+        { title: "예시 명세서 열기", hint: "가계부의 예시 체험을 사용해요. 실제 명세서 조회는 별도 허용과 메일 읽기 동의가 필요해요.",
+          rows: [["예시 명세서", "2통"]], action: "Gmail 명세서 체험" },
+        { title: "필요한 거래만 선택", hint: "연습에서는 두 건만 보여요. 스타벅스만 남기고 올리브영을 빼 보세요.",
+          rows: [["✓ 스타벅스", "5,200원"], ["✓ 올리브영", "23,800원"]], action: "올리브영 선택 해제" },
+        { title: "선택한 거래 확인", hint: "카드 이용일에 따라 해당 월에 반영돼요. 중복과 취소 건은 걸러내요.",
+          rows: [["✓ 스타벅스", "5,200원"]], action: "1건 5,200원 반영하기" },
+      ],
+      result: { title: "거래 1건을 골랐어요", hint: "거래 내역에서 카페나 구독을 골라 분류별로 확인해 보세요. 예시 체험은 새로고침하면 초기화돼요.",
+        visual: "receipt", rows: [["카페", "5,200원"]] },
+    },
+    {
+      id: "cancel", menu: "sav", title: "해지 안내와 아낀 돈",
+      steps: [
+        { title: "해지 방법 확인하기", hint: "내 구독에서 서비스를 열고 해지 안내를 찾으세요. 이용 확인에서 ‘거의 안 썼어요’를 골라도 안내로 갈 수 있어요.",
+          rows: [["스포티파이", "월 6,600원", "spotify"]], action: "해지하기" },
+        { title: "서비스에서 직접 해지한 뒤", hint: "가입한 곳에서 해지를 마쳤을 때만 기록해요. 이 버튼으로 실제 결제가 취소되지는 않아요.",
+          rows: [["스포티파이", "해지 완료 예시", "spotify"]], action: "해지했어요" },
+        { title: "해지 직후에는 0원", hint: "원래 결제일이 한 번 지났다고 가정하고 아낀 돈을 열어 보세요.",
+          rows: [["앞으로 한 달 절감 예상", "6,600원"], ["지금까지 아낀 돈", "0원"]], action: "아낀 돈" },
+      ],
+      result: { title: "첫 결제를 막아 6,600원 절약", hint: "해지한 구독의 원래 결제일이 지날 때마다 아낀 돈이 쌓여요. 이용 분석의 예상 절감액과 구분해요.",
+        visual: "receipt", rows: [["스포티파이", "1회", "spotify"], ["아낀 돈", "6,600원"]] },
+    },
+    {
+      id: "settings", menu: "settings", title: "이메일 알림 설정",
+      steps: [
+        { title: "매주 월요일 요약 메일", hint: "요약 메일을 켜면 한 주의 결제 예정 금액과 끝나는 무료체험을 알려 드려요. 꺼짐 버튼을 눌러 보세요.",
+          rows: [["이메일 알림", "매주 월요일"]], visual: "switch", action: "꺼짐" },
+      ],
+      result: { title: "주간 요약을 켰어요", hint: "주간 요약을 꺼도 결제 전과 무료체험 종료 알림은 계속 받아요. 연습 중에는 메일이 발송되지 않아요.",
+        rows: [["매주 월요일 요약 메일", "켜짐"]] },
+    },
+    {
+      id: "order", menu: "settings", title: "메뉴 순서와 화면 모드",
+      steps: [
+        { title: "자주 쓰는 메뉴 앞으로", hint: "메뉴 옆 편집 버튼에서 순서를 바꿔요.",
+          rows: [["01", "대시보드"], ["02", "내 구독"]], action: "메뉴 순서 편집" },
+        { title: "내 구독을 첫 번째로", hint: "화살표를 누르거나 손잡이를 끌어 원하는 위치로 옮기세요.",
+          rows: [["01", "대시보드"], ["02", "내 구독"]], action: "내 구독 위로 이동" },
+        { title: "순서 확인하기", hint: "저장하면 이 브라우저의 내 계정에 적용돼요. ‘기본 순서로’를 누르면 원래 순서로 돌릴 수 있어요.",
+          rows: [["01", "내 구독"], ["02", "대시보드"]], action: "저장" },
+        { title: "밝은 화면이 눈부시다면", hint: "달 모양을 누르면 어두운 화면으로 전환해요. 연습에서는 예시만 바뀌어요.",
+          rows: [["화면 모드", "라이트"]], action: "다크 모드로 전환" },
+      ],
+      result: { title: "어두운 화면 미리 보기", hint: "다시 밝게 보려면 해 모양을 누르세요. 화면 모드는 사용하는 브라우저에 남아요.",
+        visual: "dark", rows: [["01", "내 구독"], ["02", "대시보드"]] },
+    },
+  ];
+}
+
+const screenTime: Lesson = {
+  id: "time", menu: "usage", title: "미사용 구독과 예상 절감액",
+  steps: [
+    { title: "스크린타임 예시", hint: "대시보드에서 이용 분석을 열어 보세요. 지난 30일 동안 0분으로 기록된 두 서비스가 있어요.",
+      rows: [["넷플릭스", "0분", "netflix"], ["스포티파이", "0분", "spotify"]], action: "이용 분석 보기" },
+    { title: "월 20,100원 절감 예상", hint: "TV로 넷플릭스를 봤다면 추천에서 제외하세요. 기록이 없는 구독은 처음부터 계산에 넣지 않아요.",
+      rows: [["넷플릭스", "13,500원", "netflix"], ["스포티파이", "6,600원", "spotify"]], action: "다른 기기에서 사용했어요" },
+    { title: "월 6,600원으로 바뀌었어요", hint: "스포티파이만 남았어요. 일단 해지 방법을 확인해 보세요.",
+      rows: [["넷플릭스", "추천에서 제외", "netflix"], ["스포티파이", "0분", "spotify"]], action: "해지 방법 보기" },
+  ],
+  result: { title: "해지 여부는 직접 결정해요", hint: "안내를 열어도 결제는 유지돼요. 시연에 쓴 이용 시간은 실제 기기에서 읽어 온 기록이 아니에요.",
+    rows: [["스포티파이", "월 6,600원", "spotify"], ["연간 절감 예상", "79,200원"]] },
+};
```

</details>


<a name="commit-6fec8c3c"></a>

### 가계부와 결제 달력 연결

두 화면이 같은 브라우저의 계정별 지출을 읽습니다. 저장 직전에 변경 여부도 다시 확인합니다.

2026-12-16 11:31 KST　/　PR 108　/　[변경 줄 보기](https://gunheekim-0816.github.io/gudokjigi/code/#6fec8c3c)

`6fec8c3ca704b0c8c56727e59406791a61342bd1`

> 003-T006 직접 입력한 지출을 결제일별로 표시하고 006-T005 튜토리얼의 서비스 로고를 연결했어요

- [manual.ts](manual.ts)　추가 +91 / −0　`web/src/lib/ledger/manual.ts`
- [manual.test.ts](manual.test.ts)　추가 +89 / −0　`web/src/lib/ledger/manual.test.ts`
- [use-manual.ts](use-manual.ts)　추가 +64 / −0　`web/src/lib/ledger/use-manual.ts`


<a name="commit-51099053"></a>

### 날짜별 결제 일기

달력의 날짜별로 메모와 스티커를 저장하고 잘못된 좌표와 날짜는 걸러냅니다.

2026-12-16 11:11 KST　/　PR 107　/　[변경 줄 보기](https://gunheekim-0816.github.io/gudokjigi/code/#51099053)

`510990530e3432ed4ab19884696bc3294388e55a`

> 003-T005 결제일에 바로 일기를 쓰고 캘린더를 꾸밀 수 있게 했어요

- [diary.ts](diary.ts)　추가 +103 / −0　`web/src/lib/calendar/diary.ts`
- [diary.test.ts](diary.test.ts)　추가 +110 / −0　`web/src/lib/calendar/diary.test.ts`


<a name="commit-6446e40a"></a>

### 가져오기 진행 상태 표시

영수증 확인부터 대시보드 반영까지 단계를 나누고 진행 상태를 화면에 표시했습니다.

2026-12-14 05:30 KST　/　PR 101　/　[변경 줄 보기](https://gunheekim-0816.github.io/gudokjigi/code/#6446e40a)

`6446e40ab20a5a60cfdc1eee9646abc0966c7552`

> 006-T005 구독 관리 화면과 시연 튜토리얼을 새 디자인으로 통일해요

- [import-card.tsx](import-card.tsx)　변경 +8 / −8　`web/src/app/(app)/demo/import-card.tsx`

<details><summary>import-card.tsx 변경 줄</summary>

```diff
@@ -16,16 +16,16 @@ const messages = {
 function Envelope() {
   return (
     <svg className={s.mail} viewBox="0 0 96 88" aria-hidden="true" focusable="false">
-      <path fill="#6843c9" d="M12 39q0-3 4-6L43 15q5-3 10 0l27 18q4 3 4 6v34H12Z" />
+      <path fill="#096657" d="M12 39q0-3 4-6L43 15q5-3 10 0l27 18q4 3 4 6v34H12Z" />
       <g className={s.paper}>
-        <rect x="23" y="17" width="50" height="47" rx="6" fill="#fff" stroke="#d8ccff" />
-        <path stroke="#7752dc" strokeWidth="4" strokeLinecap="round" d="M32 27h12" />
-        <path stroke="#cbbcf6" strokeWidth="3" strokeLinecap="round" d="M32 36h24m6 0h2m-32 7h16m14 0h2" />
-        <path className={s.scan} d="M20 24h56" stroke="#734ce4" strokeWidth="2.5" strokeLinecap="round" />
+        <rect x="23" y="17" width="50" height="47" rx="6" fill="#fff" stroke="#a8ded0" />
+        <path stroke="#096657" strokeWidth="4" strokeLinecap="round" d="M32 27h12" />
+        <path stroke="#b2d7c4" strokeWidth="3" strokeLinecap="round" d="M32 36h24m6 0h2m-32 7h16m14 0h2" />
+        <path className={s.scan} d="M20 24h56" stroke="#096657" strokeWidth="2.5" strokeLinecap="round" />
       </g>
-      <path fill="#a990fa" d="m12 36 43 25-28 17h-7q-8 0-8-8Z" />
-      <path fill="#9371ed" d="M84 36 41 61l28 17h7q8 0 8-8Z" />
-      <path fill="#bba8ff" d="M13 74 43 55q5-3 10 0l30 19q-2 4-8 4H21q-6 0-8-4Z" />
+      <path fill="#55ba9c" d="m12 36 43 25-28 17h-7q-8 0-8-8Z" />
+      <path fill="#35a587" d="M84 36 41 61l28 17h7q8 0 8-8Z" />
+      <path fill="#85d5bc" d="M13 74 43 55q5-3 10 0l30 19q-2 4-8 4H21q-6 0-8-4Z" />
       <path className={s.star} fill="currentColor" d="M83 5q1 9 9 10-8 1-9 10-1-9-9-10 8-1 9-10Z" />
     </svg>
   );
```

</details>


<a name="commit-941d6f39"></a>

### Google 로그인 재시도

두 화면에서 시작한 요청은 하나로 합치고 이전 응답이 끝나면 새 인증값을 받습니다.

2026-12-14 03:03 KST　/　PR 89　/　[변경 줄 보기](https://gunheekim-0816.github.io/gudokjigi/code/#941d6f39)

`941d6f39c378564b5837b7effb7b084fa5a48586`

> T060 구글 로그인 실패 뒤 새 인증값을 받고 계정 주소 변경을 구분해요

- [google-attempts.ts](google-attempts.ts)　추가 +26 / −0　`web/src/app/login/google-attempts.ts`
- [google-attempts.test.ts](google-attempts.test.ts)　추가 +32 / −0　`web/src/app/login/google-attempts.test.ts`


<a name="commit-202c0abb"></a>

### AWS 배포 설정 검사

주소 이동 규칙, HTTPS 전환과 서버 연결 설정을 대조합니다. 공개본의 운영 주소는 예시로 바꿨습니다.

2026-12-14 02:37 KST　/　PR 100　/　[변경 줄 보기](https://gunheekim-0816.github.io/gudokjigi/code/#202c0abb)

`202c0abb72ee1b61458d4400df5d4e3f86055927`

> 008-T001 발표 주소와 EC2 연결을 문서화하고 배포 후 응답을 검사해요

- [check.py](check.py)　추가 +59 / −0　`deploy/presentation/check.py`　운영 값 치환
- [firebase.json](firebase.json)　추가 +14 / −0　`deploy/presentation/firebase.json`　운영 값 치환
- [cloudfront.example.json](cloudfront.example.json)　추가 +55 / −0　`deploy/presentation/cloudfront.example.json`


<a name="commit-7b0b7d48"></a>

### 공식 요금 수집과 가격 이력

공식 페이지에서 요금을 추출하고 조건을 통과한 상품만 갱신합니다. 개인 구독 금액은 바꾸지 않습니다.

2026-12-14 02:35 KST　/　PR 99　/　[변경 줄 보기](https://gunheekim-0816.github.io/gudokjigi/code/#7b0b7d48)

`7b0b7d48089a5879bbf199997d3a24ac38a6d432`

> 007-T001 오전 2시 요금 수집과 검증 이력을 발표 서버에 연결해요

- [apply.sql](apply.sql)　추가 +38 / −0　`deploy/ec2/catalog/apply.sql`
- [fetch.py](fetch.py)　추가 +185 / −0　`deploy/ec2/catalog/fetch.py`
- [spotify.py](spotify.py)　추가 +44 / −0　`deploy/ec2/catalog/spotify.py`
- [test_prices.py](test_prices.py)　추가 +99 / −0　`deploy/ec2/catalog/test_prices.py`
- [gudokjigi-catalog.timer](gudokjigi-catalog.timer)　추가 +8 / −0　`deploy/ec2/catalog/gudokjigi-catalog.timer`
- [scope.json](scope.json)　추가 +1 / −0　`deploy/ec2/catalog/scope.json`


<a name="commit-247da447"></a>

### 화면 모드 전환

사용자가 직접 화면 밝기를 선택할 수 있는 전환 버튼을 만들었습니다.

2026-12-14 02:33 KST　/　PR 98　/　[변경 줄 보기](https://gunheekim-0816.github.io/gudokjigi/code/#247da447)

`247da44732163b420ddf7de826a53306723dc394`

> 006-T004 화면 모드 기능을 발표 환경에 연결해요

- [theme-toggle.tsx](theme-toggle.tsx)　추가 +46 / −0　`web/src/app/theme-toggle.tsx`

<details><summary>theme-toggle.tsx 변경 줄</summary>

```diff
@@ -0,0 +1,46 @@
+"use client";
+
+import { useEffect } from "react";
+
+const key = "gudokjigi.theme";
+
+export function ThemeToggle() {
+  useEffect(() => {
+    function sync(event: StorageEvent) {
+      if (event.key === key || event.key === null) {
+        document.documentElement.dataset.theme = event.newValue === "dark" ? "dark" : "light";
+      }
+    }
+    window.addEventListener("storage", sync);
+    return () => window.removeEventListener("storage", sync);
+  }, []);
+
+  function toggle() {
+    const root = document.documentElement;
+    const next = root.dataset.theme === "dark" ? "light" : "dark";
+    root.dataset.theme = next;
+    try {
+      localStorage.setItem(key, next);
+    } catch {
+      // 저장을 차단한 브라우저에서도 현재 화면의 선택은 적용한다.
+    }
+  }
+
+  return (
+    <button className="theme-toggle" type="button" onClick={toggle}>
+      <span className="theme-moon" title="다크 모드로 전환">
+        <svg aria-hidden="true" viewBox="0 0 24 24">
+          <path d="M20.5 14.4A9 9 0 0 1 9.6 3.5a9 9 0 1 0 10.9 10.9Z" />
+        </svg>
+        <span className="sr">다크 모드로 전환</span>
+      </span>
+      <span className="theme-sun" title="라이트 모드로 전환">
+        <svg aria-hidden="true" viewBox="0 0 24 24">
+          <circle cx="12" cy="12" r="4" />
+          <path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5" />
+        </svg>
+        <span className="sr">라이트 모드로 전환</span>
+      </span>
+    </button>
+  );
+}
```

</details>


<a name="commit-0d3bfb09"></a>

### 예시 구독 불러오기

여러 번 누르더라도 중복 요청이 나가지 않게 하고 뒤로 돌아왔을 때 다시 시도할 수 있게 했습니다.

2026-12-14 02:32 KST　/　PR 95　/　[변경 줄 보기](https://gunheekim-0816.github.io/gudokjigi/code/#0d3bfb09)

`0d3bfb092b9ef7df7969e5d16da1f13f57acdbea`

> 006-T001 시연 계정 기능을 발표 환경에 연결해요

- [import-card.tsx](import-card.tsx)　추가 +109 / −0　`web/src/app/(app)/demo/import-card.tsx`

<details><summary>import-card.tsx 변경 줄</summary>

```diff
@@ -0,0 +1,109 @@
+"use client";
+
+import { unstable_rethrow } from "next/navigation";
+import { startTransition, useEffect, useRef, useState, type MouseEvent } from "react";
+import { importDemoReceipts } from "./actions";
+import s from "./import-card.module.css";
+
+const messages = {
+  idle: "예시 영수증에서 구독료와 결제일을 찾아요.",
+  open: "예시 영수증을 열고 있어요.",
+  read: "구독료와 결제일을 확인하고 있어요.",
+  apply: "대시보드에 반영하고 있어요.",
+  error: "불러오지 못했어요. 다시 시도해 주세요.",
+};
+
+function Envelope() {
+  return (
+    <svg className={s.mail} viewBox="0 0 96 88" aria-hidden="true" focusable="false">
+      <path fill="#6843c9" d="M12 39q0-3 4-6L43 15q5-3 10 0l27 18q4 3 4 6v34H12Z" />
+      <g className={s.paper}>
+        <rect x="23" y="17" width="50" height="47" rx="6" fill="#fff" stroke="#d8ccff" />
+        <path stroke="#7752dc" strokeWidth="4" strokeLinecap="round" d="M32 27h12" />
+        <path stroke="#cbbcf6" strokeWidth="3" strokeLinecap="round" d="M32 36h24m6 0h2m-32 7h16m14 0h2" />
+        <path className={s.scan} d="M20 24h56" stroke="#734ce4" strokeWidth="2.5" strokeLinecap="round" />
+      </g>
+      <path fill="#a990fa" d="m12 36 43 25-28 17h-7q-8 0-8-8Z" />
+      <path fill="#9371ed" d="M84 36 41 61l28 17h7q8 0 8-8Z" />
+      <path fill="#bba8ff" d="M13 74 43 55q5-3 10 0l30 19q-2 4-8 4H21q-6 0-8-4Z" />
+      <path className={s.star} fill="currentColor" d="M83 5q1 9 9 10-8 1-9 10-1-9-9-10 8-1 9-10Z" />
+    </svg>
+  );
+}
+
+export function ImportCard() {
+  const [phase, setPhase] = useState<keyof typeof messages>("idle");
+  const busy = phase !== "idle" && phase !== "error";
+  const job = useRef({ locked: false, read: 0, apply: 0 });
+  useEffect(() => {
+    const current = job.current;
+    // Next가 화면을 캐시해 뒀다가 뒤로 가기로 복원해도 다시 누를 수 있게 해요.
+    function reset() {
+      window.clearTimeout(current.read);
+      window.clearTimeout(current.apply);
+      current.locked = false;
+      setPhase("idle");
+    }
+    window.addEventListener("pagehide", reset);
+    return () => {
+      window.removeEventListener("pagehide", reset);
+      reset();
+    };
+  }, []);
+
+  function apply() {
+    setPhase("apply");
+    startTransition(async () => {
+      try {
+        // 성공하면 서버가 세션 쿠키를 갱신하고 같은 대시보드에서 이 카드를 교체해요.
+        if ((await importDemoReceipts()).ok) return;
+      } catch (error) {
+        unstable_rethrow(error);
+      }
+      job.current.locked = false;
+      setPhase("error");
+    });
+  }
+
+  function load(event: MouseEvent<HTMLButtonElement>) {
+    const current = job.current;
+    if (current.locked) return;
+    current.locked = true;
+    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return apply();
+    const button = event.currentTarget;
+    const path = window.location.pathname;
+    setPhase("open");
+    current.read = window.setTimeout(() => setPhase("read"), 700);
+    current.apply = window.setTimeout(() => {
+      if (!button.isConnected || window.location.pathname !== path) {
+        current.locked = false;
+        setPhase("idle");
+        return;
+      }
+      apply();
+    }, 1750);
+  }
+
+  return (
+    <section className={s.card} id="receipts" aria-labelledby="receipts-title" aria-busy={busy} data-loading={busy}>
+      <div className={s.body}>
+        <Envelope />
+        <div className={s.copy}>
+          <h2 id="receipts-title">등록한 구독 0개</h2>
+          <p role="status" aria-atomic="true" className={phase === "error" ? s.error : undefined}>
+            {messages[phase]}
+          </p>
+        </div>
+        <div className={s.action}>
+          <button type="button" disabled={busy} aria-busy={busy} onClick={load}>
+            {busy ? "불러오는 중" : phase === "error" ? "다시 시도" : "구독 정보 불러오기"}
+            {!busy && <svg width="18" height="18" viewBox="0 0 20 20" aria-hidden="true">
+              <path d="M3 10h13m-5-5 5 5-5 5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
+            </svg>}
+          </button>
+          <small>실제 메일은 읽지 않아요. 로그아웃하면 초기화돼요.</small>
+        </div>
+      </div>
+    </section>
+  );
+}
```

</details>


<a name="commit-c9cc1cdc"></a>

### 메뉴 순서 복원

저장된 메뉴와 지금 접근 가능한 메뉴를 대조하고, 새로 생긴 메뉴는 뒤에 붙입니다.

2026-12-14 02:30 KST　/　PR 93　/　[변경 줄 보기](https://gunheekim-0816.github.io/gudokjigi/code/#c9cc1cdc)

`c9cc1cdcc8e79f3865b36d55a9e90155e51f122e`

> 005-T001 사용자별로 메뉴 순서를 바꾸고 복원하게 해요

- [nav-order.ts](nav-order.ts)　추가 +27 / −0　`web/src/lib/nav-order.ts`
- [nav-order.test.ts](nav-order.test.ts)　추가 +39 / −0　`web/src/lib/nav-order.test.ts`


<a name="commit-832b4e8e"></a>

### 미사용 구독과 예상 절감액

이용 기록이 없는 경우와 30일 동안 0분인 경우를 구분합니다. 연간 결제액도 월 단위로 환산합니다.

2026-12-14 02:30 KST　/　PR 92　/　[변경 줄 보기](https://gunheekim-0816.github.io/gudokjigi/code/#832b4e8e)

`832b4e8ecf079eee3ea83a0498197139eb04a08f`

> 004-T001 CSV와 수업용 스크린타임으로 미사용 구독과 예상 절감액을 확인해요

- [netflix.ts](netflix.ts)　추가 +145 / −0　`web/src/lib/usage/netflix.ts`
- [netflix.test.ts](netflix.test.ts)　추가 +115 / −0　`web/src/lib/usage/netflix.test.ts`
- [review.ts](review.ts)　추가 +46 / −0　`web/src/lib/usage/review.ts`
- [review.test.ts](review.test.ts)　추가 +73 / −0　`web/src/lib/usage/review.test.ts`


<a name="commit-74f4487f"></a>

### 명세서의 중복 거래와 취소 구분

거래일, 사용처와 금액을 비교해 같은 거래를 한 번만 세고 취소된 원승인은 제외합니다.

2026-12-14 02:30 KST　/　PR 91　/　[변경 줄 보기](https://gunheekim-0816.github.io/gudokjigi/code/#74f4487f)

`74f4487f92caceb7aa5e7a9a3ea4926c2278b0ab`

> 003-T001 합성 명세서 가계부와 본인 확인 후 조회, 사용 안내를 추가해요

- [statement.ts](statement.ts)　추가 +124 / −0　`web/src/lib/ledger/statement.ts`
- [statement.test.ts](statement.test.ts)　추가 +103 / −0　`web/src/lib/ledger/statement.test.ts`


<a name="commit-c88db402"></a>

### 주간 요약 설정 복원

저장 후 버튼에 포커스를 돌리고, 뒤로 가기에서 저장 안내가 다시 뜨지 않도록 했습니다.

2026-11-29 19:22 KST　/　PR 26　/　[변경 줄 보기](https://gunheekim-0816.github.io/gudokjigi/code/#c88db402)

`c88db40225a901493535e45e3f69549440e8832d`

> T037 설정 저장 후 포커스 복원과 안내 재표시 방지

- [weekly-toggle.tsx](weekly-toggle.tsx)　추가 +41 / −0　`web/src/app/(app)/settings/weekly-toggle.tsx`


<a name="commit-94740fa6"></a>

### 줄바꿈이 섞인 서비스명 처리

메일 제목에 유니코드 줄 구분 문자가 들어가면 공백으로 바꾸고 회귀 테스트를 추가했습니다.

2026-11-29 19:21 KST　/　PR 25　/　[변경 줄 보기](https://gunheekim-0816.github.io/gudokjigi/code/#94740fa6)

`94740fa6573995f7d664cdb154c1ff0c7adec547`

> T026 유니코드 줄 구분 문자의 알림 누락 수정 및 제목 맞춤

- [notify.ts](notify.ts)　변경 +13 / −8　`web/src/lib/notify.ts`
- [notify.test.ts](notify.test.ts)　변경 +22 / −1　`web/src/lib/notify.test.ts`

<details><summary>notify.ts 변경 줄</summary>

```diff
@@ -61,7 +61,7 @@ function assertNotice(notice: SubscriptionNotice): void {
   }
   for (const character of notice.serviceName) {
     const code = character.charCodeAt(0);
-    if (code < 32 || (code >= 127 && code <= 159) || code === 0x2028 || code === 0x2029) {
+    if (code < 32 || (code >= 127 && code <= 159)) {
       throw new RangeError("서비스 이름에 줄바꿈이나 제어 문자를 쓸 수 없어요.");
     }
   }
@@ -93,11 +93,16 @@ function won(amount: number): string {
   return `${amount.toLocaleString("ko-KR")}원`;
 }
 
-/** 조사한 이름에 관계없이 읽을 수 있는 문장으로 만들어요. */
+/** 등록할 수 있는 유니코드 줄 구분 문자는 알림 문구에서 공백으로 표시해요. */
+export function noticeServiceName(name: string): string {
+  return name.replace(/[\u2028\u2029]/gu, " ");
+}
+
 function subject(notice: SubscriptionNotice): string {
+  const name = noticeServiceName(notice.serviceName);
   return notice.kind === "payment_due"
-    ? `${notice.serviceName} ${won(notice.priceKrw)}`
-    : `${notice.serviceName} 무료체험`;
+    ? `${name} ${won(notice.priceKrw)}`
+    : `${name} 무료체험`;
 }
 
 /** 설정한 앱의 주소에서만 링크를 만들어요. 환경 변수는 부르는 서버 코드에서 읽어요. */
@@ -135,11 +140,11 @@ export function buildSubscriptionMail(
   const checkin = `${detail}/checkin?billing=${notice.dueOn}`;
   const price = won(notice.priceKrw);
   const title = notice.kind === "payment_due"
-    ? `${subject(notice)} 결제가 ${when} 예정돼 있어요.`
-    : `${subject(notice)}이 ${when} 끝나요.`;
+    ? `${subject(notice)}이 ${when} 결제돼요`
+    : `${subject(notice)}이 ${when} 끝나요`;
   const body = notice.kind === "payment_due"
     ? [
-        `서비스: ${notice.serviceName}`,
+        `서비스: ${noticeServiceName(notice.serviceName)}`,
         `결제 금액: ${price}`,
         `결제일: ${date}`,
         `남은 날: ${days === 0 ? "오늘" : `${days}일`}`,
@@ -148,7 +153,7 @@ export function buildSubscriptionMail(
         `구독 상세: ${detail}`,
       ].join("\n")
     : [
-        `서비스: ${notice.serviceName}`,
+        `서비스: ${noticeServiceName(notice.serviceName)}`,
         `무료체험 종료일: ${date}`,
         `남은 날: ${days === 0 ? "오늘" : `${days}일`}`,
         `체험 뒤 결제 금액: ${price}`,
```

</details>

<details><summary>notify.test.ts 변경 줄</summary>

```diff
@@ -111,7 +111,7 @@ test("금액 범위를 확인해요", () => {
   }
 });
 test("메일 제목에 줄바꿈과 제어 문자가 들어가지 않아요", () => {
-  for (const serviceName of ["", "  ", "서비스\r\nBcc: test@example.test", "서비스\0", "서비스\u2028줄"]) {
+  for (const serviceName of ["", "  ", "서비스\r\nBcc: test@example.test", "서비스\0"]) {
     assert.throws(() => buildSubscriptionMail({ ...payment, serviceName }, payment.dueOn, app), RangeError);
   }
 });
@@ -140,3 +140,24 @@ test("앱 주소 설정 전에는 저장용 상대 링크를 만들어요", () =
   assert.ok(mail.body.includes("/subscriptions/42/checkin?billing=2026-12-01"));
   assert.doesNotMatch(mail.body, /https?:\/\//);
 });
+
+test("등록 가능한 유니코드 줄 구분 문자는 알림을 막지 않고 공백으로 표시해요", () => {
+  for (const kind of ["payment_due", "trial_end"] as const) {
+    for (const separator of ["\u2028", "\u2029"]) {
+      const notice = { ...payment, kind, serviceName: "서비스" + separator + "이름" };
+      for (const content of [
+        buildSubscriptionMail(notice, "2026-11-28", app),
+        buildSubscriptionInAppNotice(notice, false),
+        buildSubscriptionInAppNotice(notice, true),
+      ]) {
+        assert.match(content.title, /서비스 이름/);
+        assert.match(content.body, /서비스 이름/);
+        assert.doesNotMatch(content.title + content.body, /[\u2028\u2029]/u);
+      }
+    }
+  }
+});
+test("메일 제목을 설계 5.5의 예시와 맞춰요", () => {
+  assert.equal(buildSubscriptionMail(payment, "2026-11-28", app).title, "예시 서비스 13,500원이 3일 뒤(12월 1일) 결제돼요");
+  assert.equal(buildSubscriptionMail(trial, "2026-11-28", app).title, "예시 서비스 무료체험이 3일 뒤(12월 1일) 끝나요");
+});
```

</details>


<a name="commit-5e3b9dd3"></a>

### 알림이 가리키는 결제일 유지

다음 결제일이 바뀌어도 알림에서 원래 날짜를 확인하도록 링크에 날짜를 넣었습니다.

2026-11-29 18:05 KST　/　PR 25　/　[변경 줄 보기](https://gunheekim-0816.github.io/gudokjigi/code/#5e3b9dd3)

`5e3b9dd3a4cd8c8a79eb23bf2a038c6b9b25e03b`

> T026 이용 확인 링크에 알림 결제일 추가, 앱 주소 설정 전 저장 문구 보완

- [notify.ts](notify.ts)　변경 +6 / −4　`web/src/lib/notify.ts`
- [notify.test.ts](notify.test.ts)　변경 +17 / −4　`web/src/lib/notify.test.ts`

<details><summary>notify.ts 변경 줄</summary>

```diff
@@ -101,7 +101,9 @@ function subject(notice: SubscriptionNotice): string {
 }
 
 /** 설정한 앱의 주소에서만 링크를 만들어요. 환경 변수는 부르는 서버 코드에서 읽어요. */
-function appOrigin(appUrl: string): string {
+function appOrigin(appUrl: string | null): string {
+  // 앱 주소 설정 전에는 저장용 문구에 상대 경로만 남겨요. 실제 발송은 유효한 앱 주소가 있을 때만 해요.
+  if (appUrl === null) return "";
   let url: URL;
   try {
     url = new URL(appUrl);
@@ -119,7 +121,7 @@ function appOrigin(appUrl: string): string {
 export function buildSubscriptionMail(
   notice: SubscriptionNotice,
   today: string,
-  appUrl: string,
+  appUrl: string | null,
 ): NoticeContent {
   assertNotice(notice);
   const days = Math.round((dateTime(notice.dueOn) - dateTime(today)) / DAY_MS);
@@ -129,8 +131,8 @@ export function buildSubscriptionMail(
   const when = days === 0 ? `오늘(${date})` : `${days}일 뒤(${date})`;
   const origin = appOrigin(appUrl);
   const detail = `${origin}/subscriptions/${notice.subscriptionId}`;
-  // 이용 확인의 결제일을 URL에 넣는 제안은 T031과 합의한 뒤 함께 바꿔요.
-  const checkin = `${detail}/checkin`;
+  // T031과 정한 결제일을 전달해 예전 알림에서 현재 결제로 이동했을 때 안내할 수 있게 해요.
+  const checkin = `${detail}/checkin?billing=${notice.dueOn}`;
   const price = won(notice.priceKrw);
   const title = notice.kind === "payment_due"
     ? `${subject(notice)} 결제가 ${when} 예정돼 있어요.`
```

</details>

<details><summary>notify.test.ts 변경 줄</summary>

```diff
@@ -38,7 +38,7 @@ test("결제 3일 전에는 남은 날, 금액, 날짜, 링크가 들어가요",
   assert.match(title, /13,500원.*3일 뒤\(12월 1일\)/);
   assert.match(body, /결제일: 12월 1일/);
   assert.match(body, /남은 날: 3일/);
-  assert.ok(body.includes(`${app}/subscriptions/42/checkin`));
+  assert.ok(body.includes(`${app}/subscriptions/42/checkin?billing=2026-12-01`));
   assert.ok(body.includes(`구독 상세: ${app}/subscriptions/42`));
 });
 test("재시도할 때 오늘 기준으로 제목과 본문을 다시 만들어요", () => {
@@ -66,7 +66,7 @@ test("무료체험 알림에는 이후 금액, 이용 확인 링크, 해지 방
   const { title, body } = buildSubscriptionMail(trial, "2026-11-28", app);
   assert.match(title, /무료체험이 3일 뒤/);
   assert.match(body, /체험 뒤 결제 금액: 13,500원/);
-  assert.ok(body.includes(`${app}/subscriptions/42/checkin`));
+  assert.ok(body.includes(`${app}/subscriptions/42/checkin?billing=2026-12-01`));
   assert.ok(body.includes(`${app}/subscriptions/42/cancel`));
 });
 test("무료체험 재시도에서도 남은 날을 바꿔요", () => {
@@ -119,11 +119,24 @@ test("앱 주소는 http 또는 https의 사이트 주소로만 받아요", () =
   for (const url of ["javascript:alert(1)", "https://test.example/path", "https://test.example/?next=other", "https://test.example/#hash", "https://user:pass@test.example", "invalid"]) {
     assert.throws(() => buildSubscriptionMail(payment, payment.dueOn, url), RangeError);
   }
-  assert.ok(buildSubscriptionMail(payment, payment.dueOn, "http://localhost:3000/").body.includes("http://localhost:3000/subscriptions/42/checkin"));
-  assert.ok(buildSubscriptionMail(payment, payment.dueOn, `${app}/`).body.includes(`${app}/subscriptions/42/checkin`));
+  assert.ok(buildSubscriptionMail(payment, payment.dueOn, "http://localhost:3000/").body.includes("http://localhost:3000/subscriptions/42/checkin?billing=2026-12-01"));
+  assert.ok(buildSubscriptionMail(payment, payment.dueOn, `${app}/`).body.includes(`${app}/subscriptions/42/checkin?billing=2026-12-01`));
 });
 
 test("잘못된 알림 종류와 경로는 거절해요", () => {
   assert.throws(() => notificationKey({ ...payment, kind: "other" as SubscriptionNotice["kind"] }), RangeError);
   assert.throws(() => notificationKey(payment, "other" as "email"), RangeError);
 });
+
+
+test("결제일이 바뀌어도 알림 링크에는 알림이 가리키는 날짜를 붙여요", () => {
+  for (const kind of ["payment_due", "trial_end"] as const) {
+    const mail = buildSubscriptionMail({ ...payment, kind, dueOn: "2027-01-01" }, "2026-12-31", app);
+    assert.ok(mail.body.includes(`${app}/subscriptions/42/checkin?billing=2027-01-01`));
+  }
+});
+test("앱 주소 설정 전에는 저장용 상대 링크를 만들어요", () => {
+  const mail = buildSubscriptionMail(payment, payment.dueOn, null);
+  assert.ok(mail.body.includes("/subscriptions/42/checkin?billing=2026-12-01"));
+  assert.doesNotMatch(mail.body, /https?:\/\//);
+});
```

</details>


<a name="commit-48e479d1"></a>

### 결제 알림 중복 방지

구독 번호와 알림 종류, 결제일, 발송 경로를 묶어 재시도해도 같은 키를 만듭니다.

2026-11-29 17:22 KST　/　PR 25　/　[변경 줄 보기](https://gunheekim-0816.github.io/gudokjigi/code/#48e479d1)

`48e479d13d16d0b9bf7bdb456ef8eb9c63c16f72`

> T026 알림 중복 키와 메일 문구 추가: 발송 시점의 날짜로 내용 생성

- [notify.ts](notify.ts)　추가 +178 / −0　`web/src/lib/notify.ts`
- [notify.test.ts](notify.test.ts)　추가 +129 / −0　`web/src/lib/notify.test.ts`

<details><summary>notify.ts 변경 줄</summary>

```diff
@@ -0,0 +1,178 @@
+// T026: 결제 전 알림과 무료체험 종료 알림의 중복 키, 메일, 앱 안 알림 문구.
+// 대상 선택과 발송은 T027, 주간 요약 메일은 T038에서 맡아요.
+// 모든 날짜는 KST의 YYYY-MM-DD 문자열이에요. 오늘은 billing.ts의 kstDateOf로 구해 넘겨요.
+// DB, 환경 변수, 네트워크, 현재 시각을 직접 읽지 않아요.
+
+export type SubscriptionNoticeKind = "payment_due" | "trial_end";
+export type NoticeChannel = "email" | "in_app";
+
+export type SubscriptionNoticeKey = {
+  kind: SubscriptionNoticeKind;
+  /** DB의 bigint id를 문자열 그대로 넘겨요. */
+  subscriptionId: string;
+  /** 결제일 또는 체험 종료일(KST). */
+  dueOn: string;
+};
+
+export type SubscriptionNotice = SubscriptionNoticeKey & {
+  serviceName: string;
+  /** 사용자가 실제로 내는 금액. 연 구독이면 연 금액이에요. */
+  priceKrw: number;
+};
+
+export type NoticeContent = {
+  title: string;
+  body: string;
+};
+
+const DAY_MS = 86_400_000;
+const MAX_BIGINT_ID = "9223372036854775807";
+const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;
+
+/** KST 날짜 사이의 일수만 구할 수 있도록 날짜를 UTC 자정으로 놓아요. 실제 시각을 변환하는 것이 아니에요. */
+function dateTime(date: string): number {
+  if (typeof date !== "string" || !DATE_PATTERN.test(date) || date.startsWith("0000")) {
+    throw new RangeError("날짜는 YYYY-MM-DD 형식이어야 해요.");
+  }
+  const value = Date.parse(`${date}T00:00:00.000Z`);
+  if (!Number.isFinite(value) || new Date(value).toISOString().slice(0, 10) !== date) {
+    throw new RangeError("실제로 있는 날짜를 넣어 주세요.");
+  }
+  return value;
+}
+
+function assertKey(notice: SubscriptionNoticeKey): void {
+  if (notice.kind !== "payment_due" && notice.kind !== "trial_end") {
+    throw new RangeError("알림 종류가 올바르지 않아요.");
+  }
+  const id = notice.subscriptionId;
+  if (typeof id !== "string" || !/^[1-9]/.test(id) || /\D/.test(id) || id.length > 19 ||
+      (id.length === 19 && id > MAX_BIGINT_ID)) {
+    throw new RangeError("구독 id가 올바르지 않아요.");
+  }
+  dateTime(notice.dueOn);
+}
+
+/** 이름은 DB에서 읽은 값이지만 메일 제목에도 쓰므로 제어 문자는 받지 않아요. */
+function assertNotice(notice: SubscriptionNotice): void {
+  assertKey(notice);
+  if (typeof notice.serviceName !== "string" || !notice.serviceName.trim()) {
+    throw new RangeError("서비스 이름을 넣어 주세요.");
+  }
+  for (const character of notice.serviceName) {
+    const code = character.charCodeAt(0);
+    if (code < 32 || (code >= 127 && code <= 159) || code === 0x2028 || code === 0x2029) {
+      throw new RangeError("서비스 이름에 줄바꿈이나 제어 문자를 쓸 수 없어요.");
+    }
+  }
+  if (!Number.isSafeInteger(notice.priceKrw) || notice.priceKrw < 0 || notice.priceKrw > 9_999_999) {
+    throw new RangeError("금액은 0~9,999,999원의 정수여야 해요.");
+  }
+}
+
+/** 설계 8.3: 알림 종류, 구독, 알리는 날짜, 경로마다 키가 하나예요. */
+export function notificationKey(
+  notice: SubscriptionNoticeKey,
+  channel: NoticeChannel = "email",
+): string {
+  assertKey(notice);
+  if (channel !== "email" && channel !== "in_app") {
+    throw new RangeError("알림 경로가 올바르지 않아요.");
+  }
+  return `${notice.kind}:${notice.subscriptionId}:${notice.dueOn}:${channel}`;
+}
+
+/** 날짜를 고정해 적어요. 앱 안 알림은 나중에 읽어도 날짜가 달라 보이지 않아야 해요. */
+function dateLabel(date: string, includeYear = true): string {
+  dateTime(date);
+  const [year, month, day] = date.split("-").map(Number);
+  return `${includeYear ? `${year}년 ` : ""}${month}월 ${day}일`;
+}
+
+function won(amount: number): string {
+  return `${amount.toLocaleString("ko-KR")}원`;
+}
+
+/** 조사한 이름에 관계없이 읽을 수 있는 문장으로 만들어요. */
+function subject(notice: SubscriptionNotice): string {
+  return notice.kind === "payment_due"
+    ? `${notice.serviceName} ${won(notice.priceKrw)}`
+    : `${notice.serviceName} 무료체험`;
+}
+
+/** 설정한 앱의 주소에서만 링크를 만들어요. 환경 변수는 부르는 서버 코드에서 읽어요. */
+function appOrigin(appUrl: string): string {
+  let url: URL;
+  try {
+    url = new URL(appUrl);
+  } catch {
+    throw new RangeError("APP_URL에 앱 주소를 넣어 주세요.");
+  }
+  if ((url.protocol !== "https:" && url.protocol !== "http:") || url.username || url.password ||
+      url.pathname !== "/" || url.search || url.hash) {
+    throw new RangeError("APP_URL은 경로가 없는 http 또는 https 앱 주소여야 해요.");
+  }
+  return url.origin;
+}
+
+/** 설계 5.5: 메일을 보낼 때마다 보내는 날의 날짜로 제목과 본문을 다시 만들어요. */
+export function buildSubscriptionMail(
+  notice: SubscriptionNotice,
+  today: string,
+  appUrl: string,
+): NoticeContent {
+  assertNotice(notice);
+  const days = Math.round((dateTime(notice.dueOn) - dateTime(today)) / DAY_MS);
+  // 지난 알림은 메일로 보내지 않는 것이 8.3의 규칙이에요. 대상 선택은 T027이 맡아요.
+  if (days < 0) throw new RangeError("지난 날짜의 알림은 메일로 만들지 않아요.");
+  const date = dateLabel(notice.dueOn, notice.dueOn.slice(0, 4) !== today.slice(0, 4));
+  const when = days === 0 ? `오늘(${date})` : `${days}일 뒤(${date})`;
+  const origin = appOrigin(appUrl);
+  const detail = `${origin}/subscriptions/${notice.subscriptionId}`;
+  // 이용 확인의 결제일을 URL에 넣는 제안은 T031과 합의한 뒤 함께 바꿔요.
+  const checkin = `${detail}/checkin`;
+  const price = won(notice.priceKrw);
+  const title = notice.kind === "payment_due"
+    ? `${subject(notice)} 결제가 ${when} 예정돼 있어요.`
+    : `${subject(notice)}이 ${when} 끝나요.`;
+  const body = notice.kind === "payment_due"
+    ? [
+        `서비스: ${notice.serviceName}`,
+        `결제 금액: ${price}`,
+        `결제일: ${date}`,
+        `남은 날: ${days === 0 ? "오늘" : `${days}일`}`,
+        "",
+        `이번 달 얼마나 썼나요? ${checkin}`,
+        `구독 상세: ${detail}`,
+      ].join("\n")
+    : [
+        `서비스: ${notice.serviceName}`,
+        `무료체험 종료일: ${date}`,
+        `남은 날: ${days === 0 ? "오늘" : `${days}일`}`,
+        `체험 뒤 결제 금액: ${price}`,
+        "",
+        `이번 달 얼마나 썼나요? ${checkin}`,
+        `해지 방법 확인: ${detail}/cancel`,
+      ].join("\n");
+  return { title, body };
+}
+
+/** 설계 8.3: 날짜가 지난 뒤에도 읽을 수 있는 앱 안 알림. maybeSent는 발송 이력에서 T027이 정해요. */
+export function buildSubscriptionInAppNotice(
+  notice: SubscriptionNotice,
+  maybeSent: boolean,
+): NoticeContent {
+  assertNotice(notice);
+  if (typeof maybeSent !== "boolean") throw new RangeError("메일 발송 여부가 올바르지 않아요.");
+  const date = dateLabel(notice.dueOn);
+  const title = notice.kind === "payment_due"
+    ? `${subject(notice)} 결제일: ${date}`
+    : `${subject(notice)} 종료일: ${date}`;
+  const detail = notice.kind === "payment_due"
+    ? `${subject(notice)} 결제일은 ${date}이에요.`
+    : `${subject(notice)} 종료일은 ${date}이에요. 체험 뒤 결제 금액은 ${won(notice.priceKrw)}이에요.`;
+  const reason = maybeSent
+    ? "알림 메일이 갔는지 확인하지 못해 여기에도 알려요."
+    : "알림 메일을 보내지 못해 여기에 알려요.";
+  return { title, body: `${detail} ${reason}` };
+}
```

</details>

<details><summary>notify.test.ts 변경 줄</summary>

```diff
@@ -0,0 +1,129 @@
+import assert from "node:assert/strict";
+import { test } from "vitest";
+import { buildSubscriptionInAppNotice, buildSubscriptionMail, notificationKey } from "./notify";
+import type { SubscriptionNotice } from "./notify";
+
+const payment: SubscriptionNotice = {
+  kind: "payment_due",
+  subscriptionId: "42",
+  dueOn: "2026-12-01",
+  serviceName: "예시 서비스",
+  priceKrw: 13_500,
+};
+const trial: SubscriptionNotice = { ...payment, kind: "trial_end" };
+const app = "https://app.example.test";
+
+test("같은 알림은 같은 중복 키를 만들어요", () => {
+  assert.equal(notificationKey(payment), "payment_due:42:2026-12-01:email");
+  assert.equal(notificationKey(payment), notificationKey({ ...payment }));
+});
+test("종류, 날짜, 구독, 경로가 다르면 키도 달라요", () => {
+  assert.equal(new Set([
+    notificationKey(payment), notificationKey(trial), notificationKey(payment, "in_app"),
+    notificationKey({ ...payment, subscriptionId: "43" }),
+    notificationKey({ ...payment, dueOn: "2026-12-02" }),
+  ]).size, 5);
+});
+test("bigint 구독 ID는 숫자로 바꾸지 않아요", () => {
+  assert.equal(notificationKey({ ...payment, subscriptionId: "9223372036854775807" }),
+    "payment_due:9223372036854775807:2026-12-01:email");
+});
+test("올바르지 않은 구독 ID는 거절해요", () => {
+  for (const subscriptionId of ["0", "01", "-1", "42:email", "42\n", "9223372036854775808"]) {
+    assert.throws(() => notificationKey({ ...payment, subscriptionId }), RangeError);
+  }
+});
+test("결제 3일 전에는 남은 날, 금액, 날짜, 링크가 들어가요", () => {
+  const { title, body } = buildSubscriptionMail(payment, "2026-11-28", app);
+  assert.match(title, /13,500원.*3일 뒤\(12월 1일\)/);
+  assert.match(body, /결제일: 12월 1일/);
+  assert.match(body, /남은 날: 3일/);
+  assert.ok(body.includes(`${app}/subscriptions/42/checkin`));
+  assert.ok(body.includes(`구독 상세: ${app}/subscriptions/42`));
+});
+test("재시도할 때 오늘 기준으로 제목과 본문을 다시 만들어요", () => {
+  for (const [today, expected] of [["2026-11-29", "2일"], ["2026-11-30", "1일"], ["2026-12-01", "오늘"]]) {
+    const { title, body } = buildSubscriptionMail(payment, today, app);
+    assert.ok(title.includes(expected));
+    assert.ok(body.includes(`남은 날: ${expected}`));
+    assert.ok(!title.includes("3일 뒤"));
+    assert.equal(notificationKey(payment), "payment_due:42:2026-12-01:email");
+  }
+});
+test("결제 당일은 오늘로 표시해요", () => {
+  const mail = buildSubscriptionMail(payment, payment.dueOn, app);
+  assert.match(mail.title, /오늘\(12월 1일\)/);
+  assert.doesNotMatch(mail.title, /0일 뒤/);
+});
+test("12월에서 다음 해 1월로 넘어가는 날짜를 계산해요", () => {
+  const { title } = buildSubscriptionMail({ ...payment, dueOn: "2027-01-01" }, "2026-12-31", app);
+  assert.match(title, /1일 뒤\(2027년 1월 1일\)/);
+});
+test("윤년의 2월 29일도 계산해요", () => {
+  assert.match(buildSubscriptionMail({ ...payment, dueOn: "2028-03-01" }, "2028-02-28", app).title, /2일 뒤/);
+});
+test("무료체험 알림에는 이후 금액, 이용 확인 링크, 해지 방법 링크가 있어요", () => {
+  const { title, body } = buildSubscriptionMail(trial, "2026-11-28", app);
+  assert.match(title, /무료체험이 3일 뒤/);
+  assert.match(body, /체험 뒤 결제 금액: 13,500원/);
+  assert.ok(body.includes(`${app}/subscriptions/42/checkin`));
+  assert.ok(body.includes(`${app}/subscriptions/42/cancel`));
+});
+test("무료체험 재시도에서도 남은 날을 바꿔요", () => {
+  const mail = buildSubscriptionMail(trial, "2026-11-30", app);
+  assert.match(mail.title, /1일 뒤/);
+  assert.match(mail.body, /남은 날: 1일/);
+});
+test("메일이 가지 않은 앱 안 알림과 결과 모름을 구분해요", () => {
+  for (const notice of [payment, trial]) {
+    const failed = buildSubscriptionInAppNotice(notice, false);
+    const unknown = buildSubscriptionInAppNotice(notice, true);
+    assert.match(failed.body, /보내지 못해 여기에 알려요/);
+    assert.match(unknown.body, /갔는지 확인하지 못해 여기에도 알려요/);
+    assert.equal(failed.title, unknown.title);
+  }
+});
+test("앱 안 알림에는 상대 날짜가 없고 연월일이 남아요", () => {
+  for (const notice of [payment, trial]) {
+    const { title, body } = buildSubscriptionInAppNotice(notice, true);
+    assert.match(title, /2026년 12월 1일/);
+    assert.match(body, /2026년 12월 1일/);
+    assert.doesNotMatch(`${title} ${body}`, /오늘|내일|\d일 뒤/);
+  }
+});
+test("결제일이 지난 알림은 메일로 만들지 않되 앱 안 알림은 만들 수 있어요", () => {
+  assert.throws(() => buildSubscriptionMail(payment, "2026-12-02", app), RangeError);
+  assert.match(buildSubscriptionInAppNotice(payment, false).body, /2026년 12월 1일/);
+});
+test("원화 0원과 연 금액도 그대로 표시해요", () => {
+  assert.match(buildSubscriptionMail({ ...payment, priceKrw: 0 }, payment.dueOn, app).title, /0원/);
+  assert.match(buildSubscriptionMail({ ...payment, priceKrw: 129_000 }, payment.dueOn, app).title, /129,000원/);
+});
+test("존재하지 않는 날짜와 잘못된 모양은 거절해요", () => {
+  for (const dueOn of ["2026-02-29", "2026-04-31", "2026-12-32", "2026-1-01", "0000-01-01", "2026-00-01"]) {
+    assert.throws(() => notificationKey({ ...payment, dueOn }), RangeError);
+  }
+  assert.throws(() => buildSubscriptionMail(payment, "2026-11-31", app), RangeError);
+});
+test("금액 범위를 확인해요", () => {
+  for (const priceKrw of [-1, 1.5, 10_000_000, Infinity, NaN]) {
+    assert.throws(() => buildSubscriptionMail({ ...payment, priceKrw }, payment.dueOn, app), RangeError);
+  }
+});
+test("메일 제목에 줄바꿈과 제어 문자가 들어가지 않아요", () => {
+  for (const serviceName of ["", "  ", "서비스\r\nBcc: test@example.test", "서비스\0", "서비스\u2028줄"]) {
+    assert.throws(() => buildSubscriptionMail({ ...payment, serviceName }, payment.dueOn, app), RangeError);
+  }
+});
+test("앱 주소는 http 또는 https의 사이트 주소로만 받아요", () => {
+  for (const url of ["javascript:alert(1)", "https://test.example/path", "https://test.example/?next=other", "https://test.example/#hash", "https://user:pass@test.example", "invalid"]) {
+    assert.throws(() => buildSubscriptionMail(payment, payment.dueOn, url), RangeError);
+  }
+  assert.ok(buildSubscriptionMail(payment, payment.dueOn, "http://localhost:3000/").body.includes("http://localhost:3000/subscriptions/42/checkin"));
+  assert.ok(buildSubscriptionMail(payment, payment.dueOn, `${app}/`).body.includes(`${app}/subscriptions/42/checkin`));
+});
+
+test("잘못된 알림 종류와 경로는 거절해요", () => {
+  assert.throws(() => notificationKey({ ...payment, kind: "other" as SubscriptionNotice["kind"] }), RangeError);
+  assert.throws(() => notificationKey(payment, "other" as "email"), RangeError);
+});
```

</details>

처음 추가된 뒤 바뀌지 않은 파일은 파일명 링크에서 당시 코드 전체를 확인할 수 있습니다. [모든 변경 줄](https://gunheekim-0816.github.io/gudokjigi/code/)에는 최초 추가와 후속 수정을 모두 담았습니다.
