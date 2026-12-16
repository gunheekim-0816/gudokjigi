# 구독지기 구현 코드

[커밋별 변경 보기](https://gunheekim-0816.github.io/gudokjigi/code/)　/　[GitHub에서 이력 읽기](HISTORY.md)　/　[실제 화면과 시연](https://gunheekim-0816.github.io/gudokjigi/)

두 사람이 만든 구독 관리 서비스에서 **김건희가 담당한 코드**를 모았습니다. 원본 PR 15개의 작성자와 병합 여부를 확인하고, 처음 추가할 때부터 김건희 명의로만 변경된 파일 30개를 골랐습니다. 기능과 검증 기준은 제가 정했고, 구현과 테스트에 Codex를 사용했습니다.

## 코드에서 바로 확인하기

| 확인할 내용 | 구현 | 검사와 근거 |
| --- | --- | --- |
| 잘못된 배포 설정을 어떻게 찾았나 | [HTTPS, 서버 연결, 캐시 정책](check.py#L21) | [CloudFront 예시](cloudfront.example.json), [이동 규칙](firebase.json) |
| 요금이 바뀌면 기존 구독액도 변하나 | [상품과 가격 이력만 갱신](apply.sql#L31) | [검증 조건](apply.sql#L21) |
| 요금 표가 깨지면 어떻게 처리하나 | [스포티파이](spotify.py), [디즈니+](fetch.py), [오전 2시 예약](gudokjigi-catalog.timer) | [공식 요금 판독 테스트](test_prices.py) |
| 기록이 없으면 미사용으로 보나 | [확인된 30일과 0분만 인정](review.ts#L19) | [월 20,100원에서 6,600원으로](review.test.ts#L33) |
| CSV 속 쉼표와 날짜는 어떻게 읽나 | [넷플릭스 시청 기록](netflix.ts) | [CSV 테스트](netflix.test.ts) |
| 같은 알림을 반복해서 보낼 수 있나 | [중복 방지 키](notify.ts#L74)와 [메일 본문](notify.ts#L126) | [결제일과 체험 종료](notify.test.ts), [주간 수신 설정](weekly-toggle.tsx) |
| Google 로그인에 실패하면 어떻게 되나 | [요청 공유와 재시도](google-attempts.ts) | [동시 요청과 실패](google-attempts.test.ts) |
| 취소된 지출도 합산되나 | [명세서 해석](statement.ts) | [취소와 중복](statement.test.ts) |
| 날짜별 지출은 두 화면에서 어떻게 맞추나 | [수입 제외와 날짜별 분류](manual.ts#L49), [변경 통지](use-manual.ts) | [추가, 수정, 삭제](manual.test.ts) |
| 일기와 메뉴 설정은 어떻게 남기나 | [결제 일기](diary.ts), [메뉴 순서](nav-order.ts) | [일기](diary.test.ts), [메뉴 복원](nav-order.test.ts) |
| 첫 방문 경험을 어떻게 바꿨나 | [예시 불러오기](import-card.tsx), [기능별 연습](tutorial-lessons.ts), [테마](theme-toggle.tsx) | [시연 영상](https://gunheekim-0816.github.io/gudokjigi/#demo) |

## 공개본에서 다시 돌린 검사

2026년 12월 17일, Node.js 24와 Python 3.10 환경에서 공개한 파일만 별도 폴더에 복사해 확인했습니다. 저장소를 내려받은 뒤 `code`에서 실행합니다.

```sh
npm ci --ignore-scripts
npm test
python -B -m unittest discover -s . -p test_prices.py -v
python -B check.py
python -B verify.py
```

- **Vitest 99건** — 넷플릭스 CSV 38, 알림 24, 메뉴 10, 결제 일기 7, 가계부 직접 입력 6, 명세서 6, 예상 절감액 6, Google 로그인 재시도 2건이 통과했습니다.
- **Python 10건** — 디즈니+ 7건, 스포티파이 3건이 통과했습니다. 발표 당시의 요금 예시와 모의 응답을 사용합니다.
- **배포 설정** — `check.py`로 예시 주소와 정책의 연결을 확인했습니다. 실제 AWS 접속, 요금 사이트 조회, 메일 발송과 DB 쓰기는 이 검사에 포함하지 않았습니다.
- **원본 대조** — [파일별 출처](sources.json)에 기록한 공개본 SHA-256과 Git 파일 해시를 [verify.py](verify.py)로 대조할 수 있습니다. 줄바꿈이 바뀌면 결과가 달라지므로 GitHub의 Download ZIP으로 받은 파일을 권장합니다.

## 공개 범위

원래 디렉터리와 전체 커밋 번호는 [원본 변경 이력](HISTORY.md)에 표시했습니다. 28개 파일은 Git에 저장된 바이트를 그대로 두었습니다. `check.py`와 `firebase.json`에서는 배포 주소와 사이트 식별자만 예시 값으로 바꿨습니다. 해시는 비교용이며 비공개 저장소의 저자나 소유권을 독립적으로 증명하지는 않습니다.

이 폴더는 앱에서 발췌한 코드입니다. 파일을 한 폴더에 모았고, 팀 공통 타입과 서버 모듈, 디자인 파일은 포함하지 않았습니다. Vitest는 타입 전용 참조를 제거해 위 단위 테스트를 실행합니다. 전체 Next.js 빌드와 타입 검사, React 화면, 예약 실행, SQL 적용에는 원래 앱과 별도 인프라가 필요합니다. 실행용 패키지 설정, 검증 도구, 이력 문서는 공개본에 추가했습니다.
