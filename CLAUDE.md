# CLAUDE.md

정세영의 개발 포트폴리오 정적 사이트(https://ar2723.github.io). 빌드 없이 HTML·CSS만 쓴다. 공통 지침은 전역 `~/.claude/CLAUDE.md`, 개인 맥락(경력, 진행 중인 일)은 이 프로젝트의 메모리에 있다.

## 지켜야 할 것

- **public 저장소이고 `main` push가 곧 공개다.** push 전에 사용자에게 확인하고, push 후 `gh run list -R ar2723/ar2723.github.io --limit 1`로 Pages 배포 성공을 본다.
- **가림 기준**: 회사명은 공개해도 된다. 고객사 코드, 회원번호·CI 같은 개인 식별값, 사람 실명·닉네임, 회사 내부 주소(Canvas·레드마인 등), 사용자 ID·이메일, 서버 IP·포트·계정 이름은 넣지 않는다. 아직 고치지 않은 보안 취약점은 절대 쓰지 않는다.
- **재직 중인 회사(메트라이프)**: 사내 코드·고객 데이터·내부 시스템 이름은 다루지 않는다. 사용자가 직접 요약한 업무 설명만 쓴다.
- **문구**: 쉬운 말로 쓴다. 장애 사례는 원인 → 대응 → 남긴 것 순서, 수치 박스는 최소화. 남 탓으로 읽히지 않게 "그래서 무엇을 바꿨는지"를 함께 쓴다.

## 구조

| 파일 | 내용 |
|---|---|
| `index.html` | 머리말(약력), 경력 타임라인, "발자취"(분류 `div.topic#t-...`를 구분선으로 나눔: 실무(회사별 `div.group#g-...`) → 개인 프로젝트 → AI 활용 → 개발자 전향(`#g-mildang`)), 목차(1100px 이상은 왼쪽 고정 사이드바, 좁으면 상단 메뉴) |
| `cases/<slug>.html` | 사례 상세. `article.case` 안에 `case-meta`, `h1`(페이지 제목), `p.key`(본문에 있는 숫자로 쓴 요약 한 줄, 숫자가 없으면 생략), `p.lead`, `dl.steps`(dt/dd) |
| `404.html` | GitHub Pages가 없는 주소마다 보여 주는 페이지. 경로는 `/`로 시작하는 절대 경로로 쓰고, `styles.css?v=`도 같이 올린다 |
| `favicon.svg` | 파비콘(강조색 `#1d5c8c` 바탕에 "정"). 모든 HTML이 `/favicon.svg`로 연결 |
| `styles.css` | 공통 스타일. 휴대폰(~600px)·태블릿(~1024px)·데스크톱 대응, 다크 모드 |
| `images/` | 흐름도·화면 캡처 |

## 수정 규칙

- **사례를 추가·삭제하거나 제목을 바꾸면 세 곳을 함께 고친다**: `cases/<slug>.html`, `index.html`의 카드(해당 분류 `div.topic#t-...` 안, 실무는 회사별 `div.group#g-...` 안), 사이드바 `div.side-cases`의 링크(실무는 `p.side-cat` 아래 회사 이름 `p.side-co`와 `ul`로 펼쳐 두고, 나머지 분류는 분류 이름이 `summary`인 `details`).
- **실무는 최신순**: 회사 순서(경력 타임라인과 같게)와 회사 안 사례 순서 모두 최신이 위. 본문 카드와 사이드바 순서를 같게 둔다. 기간만 있고 월이 없는 사례는 사용자에게 월을 확인한다.
- **사례 페이지 `<head>`에는 Open Graph 메타를 둔다**: `og:title`은 `<title>`과 같게, `og:description`은 `index.html` 카드의 요약 문장과 같게, `og:url`·`canonical`은 `https://ar2723.github.io/cases/<slug>.html`. 제목·요약을 바꾸면 여기도 같이 고친다. 미리보기 이미지는 모든 페이지 공통 `images/og.png`(원본 `images/og-card.html`을 1200×630으로 캡처)이고 `twitter:card`는 `summary_large_image`.
- **새 HTML 페이지 `</head>` 바로 앞에는 미리 불러오기 스크립트를 넣는다**: 기존 페이지의 `<script type="speculationrules">` 블록(주석 포함)을 그대로 복사한다. 페이지 전환 효과는 `styles.css`의 `@view-transition`이 맡으므로 페이지마다 따로 넣을 것은 없다.
- **`styles.css`를 고치면 모든 HTML의 `styles.css?v=` 값을 올린다**(브라우저 캐시 때문에 안 바뀌어 보임).
- 한국어 줄바꿈은 `word-break: keep-all`이 전역에 걸려 있다. 긴 코드는 `.code` 블록(가로 스크롤)에 넣는다.
- **코드 블록 두 종류**: 실제 코드(XML 등)는 `<pre class="code" tabindex="0" role="region" aria-label="… 예시, 가로로 스크롤">`(키보드로 밀어 보기). 번호 매긴 단계 설명은 `<pre class="code wrap">`에 줄마다 `<span class="ln">`(좁은 화면에서 줄을 접고 번호 폭만큼 들여 씀).
- **간결하게 쓰기**: 단계(`dd`)마다 처음 보이는 내용은 핵심 2~3줄로 두고, 원인·대응 같은 세부는 그 아래 `<details class="more"><summary>자세히</summary><ul>…</ul></details>`에 넣는다. 같은 작업을 여러 사례에 반복하지 않고 한 곳에 쓴 뒤 링크한다.
- **새 탭 링크**: `target="_blank"` 링크에는 `<span class="sr-only">(새 탭)</span>`을 붙이고, 캡션의 "누르면 크게 보기"는 `<span class="hint">`로 감싼다(인쇄 시 숨김).
- 화면 확인: `jwebserver`(JDK 포함)로 로컬에 띄우고 Chrome에서 iframe 폭(390/820px)을 바꿔 본다. 창 크기 조절은 최대화 상태라 안 먹을 수 있다.

## 원본 자료 위치

- Google Drive: Obsidian 업무 일지(2024.03~11), 검진정산 흐름도 PDF, 라이너스 SSO Confluence PDF, 이력서·경력기술서
- Notion: "개발자 이직 대비 생각 정리", "개발자 재활 일지"
- Coda(Superhuman Docs) 워크스페이스: 로그인 필요, Chrome 연결(`/chrome`)로 접근
- Velog: https://velog.io/@ar2723/posts (KCP 서명 글만 사용)

## 보류 중인 것

- 숨겨 둔 "운영 원칙" 섹션(`index.html`의 `section[hidden]`): 사용자가 보류 결정.
- 메트라이프 개발·유지보수 건, 보안 취약점 조치: 사용자가 먼저 리스트로 정리한 뒤 사례로 추가한다. `cases/metlife-jsp-exposure.html`은 보안 점검 지적 두 건(JSP 소스 노출, 보고서 요청 제한)을 합친 사례다(2026-11-30, 옛 `metlife-report-access.html`은 삭제). 보고서 건은 검증계에만 적용되고 운영계는 인프라 팀·솔루션 업체로 넘어가 더 결과를 받기 어려워, 작업 경험으로만 남긴다. 운영계에서 뚫린 경로는 쓰지 않는다. `metlife-java21-boot4.html`(마이데이터 API Java 21·Boot 4 전환, 개발계·연계 테스트 남음)과 `metlife-ping-sso.html`(VOC Ping OIDC SSO 전환, 2026-12-09 LDAP 병행 운영 반영 → 12월 말 운영 검증 후 완전 전환 예정)은 진행 중인 작업이라 초안이다. 원본은 Google Drive의 Claude 대화 정리 md 파일이고, 사용자가 이후 세션에서 내용을 채우고 고친다. 미확인 보안 점검 항목(state·id_token 검증, 세션 고정 등)은 쓰지 않았다.
- 북메이트 서버 보안 재점검(2026-11-30)은 `cases/bookmate-security-review.html`에 있고, `minipc-game-server.html` 보안 조치 목록에서 링크한다. 남은 보안 작업은 고친 뒤에만 추가한다(목록은 이 저장소가 아니라 북메이트 프로젝트 메모리에 있다).
