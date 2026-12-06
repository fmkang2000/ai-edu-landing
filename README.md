# 배움과 나눔 안전연구소 — 공식 웹사이트

**edunanumlab.com** · 유치원·학교·산업현장을 찾아가는 안전교육과 기관 안전진단

39년 산업현장 안전 경력을 바탕으로 활동하는 **배움과 나눔 안전연구소**(대표 강정석, 산업현장교수)의 공식 웹사이트 소스입니다. 프레임워크 없이 HTML·CSS·JavaScript만으로 만든 정적 사이트이며, 문의 접수는 Google Forms로 받습니다.

- **기관 안전진단** — 방문 점검 → 20분 안전동화 수업 → 사진 3장으로 끝나는 보고서
- **「해보의 안전약속」** — 어린이 안전동화 5권 + 교사·학부모 가이드북
- **강의·특강** — 유치원·초·중·고 안전교육, CPR·응급처치 실습, 특성화고·대학생 진로 특강, 산업설비·현장 안전강의

---

## 페이지 구성

| 경로 | 파일 | 내용 |
|---|---|---|
| `/` | `index.html` | 연구소 메인 — 안전진단 3단계, 동화 5권, 현장 활동, 문의 |
| `/professor` | `professor/index.html` | 강정석 교수 소개 — 경력·자격·강의 분야·문의 폼 |
| `/haebo` | `haebo.html` | 「해보의 안전약속」 동화 랜딩 |
| `/haebo-school` | `haebo-school.html` | 해보세이프 — 유치원·학교용 안전교육 안내 |
| `/haebo-worksite` | `haebo-worksite.html` | 해보세이프 — 산업현장용 안전교육 안내 |

## 기술 스택

- **HTML5 / CSS3 / Vanilla JavaScript** — 빌드 도구·프레임워크·패키지 의존성 없음
- 자체 디자인 시스템 (CSS 변수 기반 컬러·타이포·간격 토큰)
- **Pretendard** 가변 폰트 (jsDelivr CDN)
- **문의 접수**: Google Forms (`config.js` 한 곳에서 주소 관리)
- **SEO/공유**: `sitemap.xml`, `robots.txt`, Open Graph, JSON-LD(`Person`) 구조화 데이터
- **배포**: Vercel (GitHub 저장소 연동, 정적 배포)

## 폴더 구조

```
.
├── index.html               메인 페이지
├── professor/               교수 소개 페이지
│   ├── index.html
│   ├── style.css
│   └── assets/              프로필·수상·현장 사진
├── haebo.html               동화 랜딩
├── haebo-school.html        유치원·학교용 안내
├── haebo-worksite.html      산업현장용 안내
├── config.js                사이트 공통 설정 (폼 주소·안내 메일)
├── assets/                  캐릭터·동화 표지·현장 사진
├── sitemap.xml
└── robots.txt
```

## 로컬에서 실행

```bash
git clone https://github.com/fmkang2000/ai-edu-landing.git
cd ai-edu-landing
python3 -m http.server 8000
# http://localhost:8000/
```

## 설정

`config.js` 한 파일만 고치면 전 페이지에 반영됩니다.

```js
window.HABO_CONFIG = {
  GOOGLE_FORM: 'https://docs.google.com/forms/d/e/.../viewform', // 문의 접수처
  FORM_ID: '',          // (선택) Formspree 등 외부 폼
  FORM_ENDPOINT: '',
  GA_ID: '',            // (선택) Google Analytics 측정 ID
  EMAIL: 'fmkang2000@hanmail.net'  // 전송 실패 시 안내 메일
};
```

## 이 저장소에 대해

- 운영 사이트(**edunanumlab.com**)의 **공개 소스 스냅샷**입니다. 실제 배포는 Vercel에서 운영 저장소로 이루어집니다.
- 어린이 수업 사진은 초상권 보호를 위해 얼굴이 보이지 않게 크롭하거나 모자이크 처리했습니다.
- 코드·글·이미지 저작권은 배움과 나눔 안전연구소에 있습니다. 교육 목적의 인용은 환영하지만, 무단 복제·재배포는 삼가 주세요.

---

## English

**Official website of Baeumgwa Nanum Safety Institute (edunanumlab.com)** — a one-person safety education studio in Jeonbuk, Korea, run by Kang Jeongseok, an industrial safety professional with 39 years of field experience.

The site is a hand-written static website (no framework, no build step): HTML5, CSS3 with custom design tokens, vanilla JavaScript, Pretendard web font, Google Forms for inquiry intake, structured data (JSON-LD) and Open Graph metadata, deployed on Vercel.

It presents three services — on-site safety audits for childcare centers, a 20-minute safety storytelling class, and a photo-based audit report — along with a five-book children's safety story series, **"Haebo's Safety Promise"**, illustrated and produced with AI assistance, plus a `/professor` page for lecture and training inquiries.

Everything here — illustrations, manuscripts, page copy, and code — is designed and built by the author working with large language models as a one-person team.

**Contact** · fmkang2000@hanmail.net · +82-10-4650-4549
