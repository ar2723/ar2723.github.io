# CLAUDE.md

정세영의 개발 포트폴리오(https://ar2723.github.io). Astro로 빌드하는 정적 사이트이고, 사례는 MDX로 쓴다. 공통 지침은 전역 `~/.claude/CLAUDE.md`, 개인 맥락(경력, 진행 중인 일)은 이 프로젝트의 메모리에 있다.

## 지켜야 할 것

- **public 저장소이고 `main` push가 곧 공개다.** push 전에 사용자에게 확인하고, push하면 GitHub Actions(`.github/workflows/deploy.yml`)가 빌드·배포하므로, push 전에 `npm run build`가 성공하는지 보고, push 후 `gh run list -R ar2723/ar2723.github.io --limit 1`로 배포 성공을 본다.
- **가림 기준**: 회사명은 공개해도 된다. 고객사 코드, 회원번호·CI 같은 개인 식별값, 사람 실명·닉네임, 회사 내부 주소(Canvas·레드마인 등), 사용자 ID·이메일, 서버 IP·포트·계정 이름은 넣지 않는다. 아직 고치지 않은 보안 취약점은 절대 쓰지 않는다.
- **재직 중인 회사(메트라이프)**: 사내 코드·고객 데이터·내부 시스템 이름은 다루지 않는다. 사용자가 직접 요약한 업무 설명만 쓴다.
- **AI 관여는 사실대로 표시한다**: `ai: "lead"`(AI가 구현, 사용자는 요구사항·방향·검증: 개인 프로젝트·AI 활용), `ai: "assist"`(사용자가 작업, AI는 조사·검토 보조: 메트라이프 Java 21·Ping SSO(Claude), 메트라이프 JSP 보안 점검(Gemini), KCP·라이너스(ChatGPT)), 없음(위엔 장애·건강검진, 밀당). 카드·대표 사례·사례 페이지에 표시와 설명 한 줄이 자동으로 붙는다. 사용자가 직접 한 부분이 섞이면 `ai: "partial"`("일부 AI 구현")로 두고 `aiNote`에 나눠 쓴다(미니PC: SSH 접속·도메인 발급·공유기 DHCP·포트포워딩·처음 배포 흐름·nginx 인증서·서비스 구동은 사용자가 직접). lead 사례 본문에 "직접 만들었다"처럼 사용자가 구현한 것으로 읽히는 표현을 쓰지 않는다.
- **문구**: 쉬운 말로 쓴다. 장애 사례는 원인 → 대응 → 남긴 것 순서, 수치 박스는 최소화. 남 탓으로 읽히지 않게 "그래서 무엇을 바꿨는지"를 함께 쓴다.

## 구조

| 위치 | 내용 |
|---|---|
| `src/content/cases/<slug>.mdx` | 사례 하나. 파일 이름이 주소(`/cases/<slug>.html`). frontmatter: `title`(h1·탭 제목·og:title), `summary`(카드 요약 = og:description), `description`, `tag`, `period`, `meta`, `key`(본문 숫자로 쓴 요약 한 줄, 없으면 생략), `group`, `sortDate`, `sidebarLabel`, `featured`(대표 사례), `ai`·`aiTool`(AI 관여 표시), `draft` |
| `src/content/cases/_template.mdx` | 새 사례 템플릿(쓰는 법 주석 포함). `_`로 시작하면 사이트에 안 올라간다 |
| `src/content/cases/code/` | 사례에 넣는 실제 코드(`.xml`·`.java`·`.conf`). MDX에서 `?raw`로 불러온다 |
| `src/components/case/` | 사례 본문 컴포넌트: `Lead`, `Steps`/`Step`, `More`("자세히"), `NewTab`, `Shot`(그림)·`Flows`, `Code`, `CodeSteps`, `Part`(한 사례에 여러 건을 묶을 때 건별 소제목) |
| `src/data/sections.ts` | 사례 목록 분류(실무 → 개인 프로젝트 → AI 활용 → 개발자 전향)와 회사 묶음(소제목·기간·사이드바 이름) |
| `src/pages/index.astro` | 머리말(약력), 경력 타임라인, 사례 목록·사이드바(`components/home/`이 데이터로 생성) |
| `src/pages/404.astro` | GitHub Pages가 없는 주소마다 보여 주는 페이지. 경로는 `/`로 시작하는 절대 경로 |
| `src/layouts/CaseLayout.astro`, `src/components/BaseHead.astro` | 사례 페이지 틀, 모든 페이지 공통 `<head>`(메타·OG·폰트·미리 불러오기 스크립트·CSS) |
| `src/styles/styles.css` | 공통 스타일. 휴대폰(~600px)·태블릿(~1024px)·데스크톱, 다크 모드, 페이지 전환(`@view-transition`), 인쇄 |
| `public/` | 그대로 복사되는 파일: `favicon.svg`(강조색 `#1d5c8c` 바탕에 "정"), `images/`(흐름도·화면 캡처, `og.png`) |

## 수정 규칙

- **사례 추가·수정은 MDX 파일 하나만 고친다**: 새 사례는 `_template.mdx`를 복사한다. 카드·사이드바·OG 메타·정렬, 사례 페이지 아래 이전·다음 사례(메인 순서), 돌아가기(보던 카드 `#card-<slug>`)는 frontmatter에서 자동으로 만들어진다. `featured: true`인 사례(3개 안팎)는 약력 "사례"와 사례 목록 맨 위 "대표 사례"에 나온다. 쓰는 중에는 `draft: true`로 두면 사이트에 안 올라간다.
- **본문 쓰는 법**: `<Step title="…">`를 한 줄로 쓰면 문장 그대로, 줄을 바꿔 `- `로 쓰면 목록이 된다. 단계마다 처음 보이는 내용은 핵심 2~3줄로 두고, 세부는 `<More>` 안에 넣는다. 같은 작업을 여러 사례에 반복하지 않고 한 곳에 쓴 뒤 링크한다. 따옴표·`~`·주소는 그대로 나온다(smartypants·gfm 꺼 둠).
- **그림·코드는 관련 단계 바로 뒤에 둔다**: `</Steps>`로 단계 목록을 닫고 그림을 넣은 뒤 `<Steps>`로 다시 연다(사례 맨 끝에 모으지 않는다).
- **코드**: 실제 코드(XML 등)는 `code/` 폴더 파일로 두고 `<Code label="… 예시" code={…} />`(가로 스크롤, `[[가릴 부분]]`은 가림 표시, 주석은 흐리게). MDX 안에 직접 쓰면 줄 앞 공백이 2칸씩 사라진다. 번호 매긴 단계 설명은 `<CodeSteps code={`…`} />`(줄마다 한 단계, `//` 줄은 흐리게).
- **표**: gfm을 꺼 두어 마크다운 표는 안 된다. `<figure class="table"><div class="scroll" tabindex="0" role="region" aria-label="…">`<table>…`</div><figcaption>`로 쓴다(`metlife-java21-boot4` 참고, 2·3열은 고정폭 글꼴).
- **링크·그림**: 새 탭 링크는 `<NewTab href>`, 그림은 `<Shot src alt width height>`(캡션 뒤 "(누르면 크게 보기)" 자동). 화면 낭독기용 안내와 인쇄 시 숨김이 컴포넌트에 들어 있다.
- **실무는 최신순**: `sortDate`(YYYY-MM)로 회사 안 사례가 자동 정렬된다. 회사 순서는 `sections.ts`에 최신 회사부터 적는다(경력 타임라인과 같게). 기간만 있고 월이 없는 사례는 사용자에게 월을 확인한다. 나머지 분류는 오래된 것부터.
- **Open Graph**: `og:title` = `<title>`, `og:description` = `summary`, `og:url`·`canonical` = `https://ar2723.github.io/cases/<slug>.html`(자동). 미리보기 이미지는 모든 페이지 공통 `images/og.png`(원본 `public/images/og-card.html`을 1200×630으로 캡처).
- **`<script>`는 `is:inline`으로 쓴다**: 없으면 Astro가 스크립트를 묶어 바꾼다. 404의 `<style>`도 `is:inline`.
- **CSS는 압축하지 않는다**(`cssMinify: false`): 압축하면 미디어 쿼리가 `width>=…` 문법으로 바뀌어 옛 Safari에서 깨질 수 있다. 캐시는 파일 이름 해시로 처리되므로 `?v=`는 필요 없다.
- **꼬리표(`tag`)는 정해진 7가지 중 하나**: 장애 대응·연동·보안·전환·개발·운영·계기(스키마 `z.enum`이 막는다). 새 성격이 필요하면 목록을 먼저 고친다.
- **페이지 전환 효과는 데스크톱에서만**: 터치 기기(`pointer: coarse`)에서는 `@view-transition`을 끈다(주소창이 다시 나타나며 위쪽이 흔들려 보임).
- 한국어 줄바꿈은 `word-break: keep-all`이 전역에 걸려 있다. 문단 마지막 줄에 한 단어만 남지 않게 `text-wrap: pretty`도 걸려 있다.
- **화면 확인**: `npm run dev`(고치면 바로 반영) 또는 `npm run build` 후 `npx astro preview`로 띄우고 Chrome에서 iframe 폭(390/820px)을 바꿔 본다. 창 크기 조절은 최대화 상태라 안 먹을 수 있다. 처음이면 `npm install`(Node 22.23.4 이상).

## 원본 자료 위치

- Google Drive: Obsidian 업무 일지(2024.03~11), 검진정산 흐름도 PDF, 라이너스 SSO Confluence PDF, 이력서·경력기술서
- Notion: "개발자 이직 대비 생각 정리", "개발자 재활 일지"
- Coda(Superhuman Docs) 워크스페이스: 로그인 필요, Chrome 연결(`/chrome`)로 접근
- Velog: https://velog.io/@ar2723/posts (KCP 서명 글만 사용)

## 보류 중인 것

- 숨겨 둔 "운영 원칙" 섹션(`src/pages/index.astro`의 `section[hidden]`): 사용자가 보류 결정.
- 메트라이프 개발·유지보수 건, 보안 취약점 조치: 사용자가 먼저 리스트로 정리한 뒤 사례로 추가한다. `metlife-jsp-exposure`은 보안 점검 지적 두 건(JSP 소스 노출, 보고서 요청 제한)을 합친 사례다(2026-11-30, 옛 `metlife-report-access.html`은 삭제). 보고서 건은 검증계에만 적용되고 운영계는 인프라 팀·솔루션 업체로 넘어가 더 결과를 받기 어려워, 작업 경험으로만 남긴다. 운영계에서 뚫린 경로는 쓰지 않는다. `metlife-java21-boot4`(마이데이터 API Java 21·Boot 4 전환)는 2026-12 운영 반영까지 끝난 사례다(반영 후 이상 없음). `metlife-ping-sso`(VOC Ping OIDC SSO 전환)는 운영 반영 1차(2026-12-16)·2차(12-23) 실패 후 3차(12-29)에 성공한 사례다(현재까지 이상 없음). 두 사례의 원본은 Google Drive의 Claude 대화 정리 md 파일이고, 사용자가 이후 세션에서 내용을 채우고 고친다. 미확인 보안 점검 항목(state·id_token 검증, 세션 고정 등)은 쓰지 않았다.
- 미니PC 게임 서버(마인크래프트·팰월드 등)는 취미 영역이라 포트폴리오에 넣지 않는다(사용자 결정, 2026-12-30). `minipc-server`(2026-12-30 옛 `minipc-game-server`에서 주소 변경)는 서버 보안 관리 사례다.
- 북메이트 서버 보안 재점검(2026-11-30)은 `bookmate-security-review`에 있고, `minipc-server` 보안 조치 목록에서 링크한다. 남은 보안 작업은 고친 뒤에만 추가한다(목록은 이 저장소가 아니라 북메이트 프로젝트 메모리에 있다).
