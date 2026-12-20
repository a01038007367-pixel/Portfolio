  // 화면 전환: 선택한 화면만 보이고, 바로 그 위치로 이동 (중간 스크롤 없음)
  function showScreen(id) {
    document.body.classList.add('nav-on');
    document.querySelectorAll('.gated').forEach((s) => s.classList.remove('open'));
    document.getElementById('top').style.display = 'none';
    document.getElementById('coach').classList.remove('on');
    const target = document.getElementById(id);
    target.classList.add('open', 'show');
    target.scrollIntoView({ behavior: 'instant', block: 'start' });
  }
  document.getElementById('home').addEventListener('click', (e) => {
    e.preventDefault();
    document.querySelectorAll('.gated').forEach((s) => s.classList.remove('open'));
    document.getElementById('top').style.display = '';
    window.scrollTo({ top: 0, behavior: 'instant' });
  });
  document.querySelectorAll('.nav a').forEach((a) => {
    a.addEventListener('click', (e) => {
      e.preventDefault();
      showScreen(a.getAttribute('href').slice(1));
    });
  });

  // 첫 화면: 빵 글자가 다 올라온 뒤 안내 표시 (아무 곳이나 누르면 닫힘)
  const coach = document.getElementById('coach');
  setTimeout(() => { if (document.getElementById('top').style.display !== 'none') { coach.classList.add('on'); document.body.classList.add('nav-on'); } }, 2600);
  coach.addEventListener('click', () => coach.classList.remove('on'));

  // 0) PC에서 화면 크기에 맞게 확대/축소 (16:9 비율이라 꽉 채워짐)
  function fitFrames() {
    // 화면 전체를 빈틈없이 채움 (가로·세로 비율을 각각 맞춤, 흰 여백 없음)
    document.documentElement.style.setProperty('--sx', window.innerWidth / 1000);
    document.documentElement.style.setProperty('--sy', window.innerHeight / 562);
  }
  fitFrames();
  window.addEventListener('resize', fitFrames);

  // 1) 글자 튀어오름이 끝나면 살짝 흔들리는 상태로 전환
  // 레버를 누르면 토스트기 동작을 다시 실행
  const lever = document.getElementById('lever');
  lever.addEventListener('click', () => {
    lever.classList.remove('pull');
    document.querySelectorAll('.ltr').forEach((el) => { el.style.animation = 'none'; });
    void lever.offsetWidth;
    document.querySelectorAll('.ltr').forEach((el) => { el.style.animation = ''; });
    lever.classList.add('pull');
  });

  // 폴더 01 클릭 → 기획 및 연출 상세 화면
  document.getElementById('fold-1').addEventListener('click', () => showScreen('project'));
  document.getElementById('fold-2').addEventListener('click', () => showScreen('sh1'));
  document.getElementById('fold-3').addEventListener('click', () => showScreen('docs'));
  document.getElementById('fold-4').addEventListener('click', () => showScreen('etc'));
  // 문서 작업 상세: STAR 카드 채우기, 이전/다음
  const DOCS = [{"i": "천안 시립미술관", "m": "2026.01 ~ 2026.02 · 국가근로", "d": "수장고 방문 관리 대장 · 소장품 엑셀", "S": "수장고 방문 기록과 소장품 정보를 정리해야 하는 상황이었습니다.", "T": "방문 관리 대장과 명부를 정리하고, 소장품 목록을 체계적으로 관리하는 것이 과제였습니다.", "A": "수장고 방문 관리 대장과 명부를 작성·관리하고, 소장품 정보를 엑셀로 정리했습니다.", "R": "수장고 방문 기록과 소장품 목록을 한곳에 정리해 체계적으로 관리할 수 있게 했습니다."}, {"i": "주차별 수업 PPT", "m": "2025.03 ~ 2025.06 · 상명튜터링 · 팀 5인 · 튜터", "d": "상명튜터링 주차별 학습 PPT", "S": "어도비와 스케치업의 툴 사용법을 익힐 수 있는 학습 과정이 필요했습니다.", "T": "단축키를 중심으로 한 툴 사용법을 주차별 학습 계획으로 운영하는 것이 과제였습니다.", "A": "주차별 PPT를 만들고, 활동보고서를 작성했습니다.", "R": "자격증으로 이어질 수 있도록 추가 정리 자료를 공유하며 지식을 나누었습니다."}, {"i": "상생플러스 활동보고서", "m": "2025.03 ~ 2025.06 · 상생플러스 · 팀 4인 · 팀장", "d": "상생플러스 프로그램 활동보고서", "S": "조명의 고보와 색채 이론에 관심이 커져 동기들과 스터디를 시작했습니다.", "T": "조명의 이론적 배경과 작동 원리를 함께 익히는 프로그램을 기획하는 것이 과제였습니다.", "A": "주차별 PPT를 만들고, 활동보고서를 작성했습니다.", "R": "조명 이론 스터디 내용을 주차별 PPT와 활동보고서로 정리해 팀원들과 공유했습니다."}, {"i": "AI 프롬프팅 자료", "m": "2026.09 ~ · A.I.A 프로그램 · 팀 4인 · 멘토", "d": "A.I.A 프로그램 회의 PPT · 프롬프팅 자료", "S": "AI를 충분히 다루어 보지 못한 아이들이 어려움을 겪고 있었습니다.", "T": "AI를 활용한 예술 작업을 효과적으로 사용하는 방법을 제시하는 것이 과제였습니다.", "A": "회의별 PPT를 만들고, AI별 프롬프팅 자료를 만들었습니다.", "R": "AI별 프롬프팅 자료를 만들어 AI 도구를 직접 써 볼 수 있는 기반을 마련했습니다."}, {"i": "졸업전시 기획 자료", "m": "2026.05 ~ · 졸업전시준비위원회 · 팀 13인 · 부위원장", "d": "회의별 PPT · 홍보 웹사이트 제작", "S": "졸업전시 기획과 운영 전반을 위한 프로세스가 필요했습니다.", "T": "기존과 다른 홍보 방식을 제안하고, 홍보 웹사이트 제작을 맡는 것이 과제였습니다.", "A": "회의별 PPT를 만들고 의견을 조율하며 업체를 찾았습니다. 애니메이션이 들어간 홍보 웹사이트 제작을 제안했습니다.", "R": "제안이 승인되어 홍보 웹사이트 제작을 담당했습니다."}, {"i": "캡스톤 결제 정산", "m": "2026.09 ~ · 2026 소프트웨어학과 캡스톤디자인 · 최종정산 담당", "d": "결제 및 청구서 관리 · 최종 정산", "S": "다수의 예산이 어떻게 쓰이고 마무리되는지 함께 확인할 필요가 있었습니다.", "T": "학생들이 결제부터 청구까지 전 과정을 경험할 수 있도록 정산을 맡는 것이 과제였습니다.", "A": "전 팀의 결제 및 청구서를 관리했습니다.", "R": "전 팀의 결제와 청구서를 빠짐없이 정리해 최종 정산까지 마무리했습니다."}, {"i": "결제 서류 관리", "m": "2026.03 ~ 2026.06 · 교내근로 · 디자인교학팀", "d": "결제 서류 도장 확인 · 우편 업무", "S": "결제 서류의 도장 확인과 우편 발송이 필요했습니다.", "T": "결제 서류의 도장을 확인하고 우편 업무를 정확히 처리하는 것이 과제였습니다.", "A": "결제 서류 도장 확인 및 우편 업무를 수행했습니다.", "R": "결제 서류 도장 확인과 우편 업무를 누락 없이 처리했습니다."}, {"i": "리터러시 소모임 보고서", "m": "2025.09 ~ 2025.12 · 리터러시소모임 · 팀 4인 · 팀장", "d": "독서·토론 소모임 활동보고서", "S": "희곡 시나리오를 읽을 때마다 해석이 달라지는 점이 흥미로웠습니다.", "T": "시나리오를 다양한 관점에서 이야기해 보는 독서·토론 소모임을 이끄는 것이 과제였습니다.", "A": "회차별 시나리오 선정과 토론 진행을 맡고, 활동보고서를 작성했습니다.", "R": "같은 시나리오를 여러 관점에서 해석한 토론 내용을 활동보고서로 남기며, 해석이 다양해지는 과정을 팀원들과 나눴습니다."}];
  let docIdx = 0;
  function renderDoc() {
    const d = DOCS[docIdx];
    document.getElementById('docd-title').textContent = d.i;
    document.getElementById('docd-meta').textContent = d.m;
    document.getElementById('star-S').textContent = d.S;
    document.getElementById('star-T').textContent = d.T;
    document.getElementById('star-A').textContent = d.A;
    document.getElementById('star-R').textContent = d.R;
    document.getElementById('docd-count').textContent = (docIdx + 1) + ' / ' + DOCS.length;
  }
  function openDoc(i) {
    docIdx = i; renderDoc();
    document.getElementById('docdetail').classList.add('open', 'doc-modal');
  }
  function closeDoc() {
    document.getElementById('docdetail').classList.remove('open', 'doc-modal');
  }
  document.getElementById('docdetail').addEventListener('click', (e) => { if (e.target === e.currentTarget) closeDoc(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeDoc(); });
  function docStep(n) { docIdx += n; renderDoc(); }

  // 2) 살펴보기 → 01. 소개 화면 바로 표시
  document.getElementById('explore').addEventListener('click', () => showScreen('profile'));

  // 3) 스크롤 등장: 화면이 보이면 나타나고, 역량 화면은 막대가 채워짐
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add('show');
      if (e.target.id === 'skills') {
        e.target.querySelectorAll('.bt i').forEach((bar, i) => {
          setTimeout(() => bar.parentElement.parentElement && bar.closest('.frame').classList.add('bars-on'), 200);
        });
      }
      io.unobserve(e.target);
    });
  }, { threshold: 0.3 });
  document.querySelectorAll('.reveal').forEach((el) => io.observe(el));
