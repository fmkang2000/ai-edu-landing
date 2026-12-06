/* =============================================================
   배움과 나눔 안전연구소 사이트 설정 — 이 파일 하나만 고치면 전 페이지에 적용됩니다.
   2026-12 개편: 문의 접수는 구글 폼으로 통일했습니다.
   ============================================================= */
window.HABO_CONFIG = {

  /* 1) 구글 폼 접수처 (실제 응답을 받는 주소) */
  GOOGLE_FORM: 'https://docs.google.com/forms/d/e/1FAIpQLSeyxc5DHLbOPSHhRo36W7r3ZTS9leDV_QQgD7AMJHJYt3v3OQ/viewform',

  /* 2) Formspree 등 외부 폼 주소 (선택)
        formspree.io 에서 폼을 만들면 나오는 주소를 그대로 붙여넣으세요.
        비워 두면 해보세이프 페이지의 문의는 메일 앱(mailto)으로 접수됩니다. */
  FORM_ID: '',
  FORM_ENDPOINT: '',

  /* 3) 구글 애널리틱스 측정 ID (선택)
        analytics.google.com 에서 받은 G- 로 시작하는 값입니다. */
  GA_ID: '',

  /* 4) 전송 실패 시 안내할 이메일 */
  EMAIL: 'fmkang2000@hanmail.net'
};
