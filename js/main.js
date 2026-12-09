// data.js의 내용을 화면에 그려 주는 코드입니다. 내용만 바꿀 때는 이 파일을 고칠 필요가 없어요.

const $ = (id) => document.getElementById(id);

// 텍스트를 HTML에 넣기 전에 특수문자를 바꿔서, 내용에 < > 가 있어도 깨지지 않게 함
const esc = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

const icon = {
  github: '<svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><path fill="currentColor" d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8z"/></svg>',
  link: '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/></svg>',
  mail: '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M4 5h16a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zm0 1 8 7 8-7"/></svg>',
};

function links(p) {
  let html = "";
  if (p.repo) html += `<a class="link" href="${esc(p.repo)}" target="_blank" rel="noopener">${icon.github}코드</a>`;
  if (p.demo) html += `<a class="link" href="${esc(p.demo)}" target="_blank" rel="noopener">${icon.link}라이브 데모</a>`;
  return html;
}

const tags = (list) => `<ul class="tags">${list.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>`;

const meta = (p) =>
  `<p class="meta"><span class="status ${p.status === "완료" ? "done" : "wip"}">${esc(p.status)}</span>${esc(p.type)} · ${esc(p.period)}</p>`;

function render() {
  // 상단 / 히어로
  $("logo").textContent = PROFILE.name;
  $("heroRole").textContent = PROFILE.role;
  $("heroName").textContent = `안녕하세요, ${PROFILE.name}입니다.`;
  $("heroTagline").textContent = PROFILE.tagline;
  $("heroGithub").href = PROFILE.github;
  $("heroGithub").innerHTML = `${icon.github}GitHub`;

  // 소개
  $("aboutBody").innerHTML = PROFILE.about.map((p) => `<p>${esc(p)}</p>`).join("");

  // 기술
  $("skillsBody").innerHTML = SKILLS.map(
    (s) => `<div class="skill-card"><h3>${esc(s.group)}</h3>${tags(s.items)}</div>`
  ).join("");

  // 프로젝트 (highlights는 <b> 강조를 쓰려고 HTML 그대로 넣음 — data.js는 직접 작성하는 파일)
  const featured = PROJECTS.filter((p) => p.featured);
  const rest = PROJECTS.filter((p) => !p.featured);

  $("featuredBody").innerHTML = featured
    .map(
      (p) => `
      <article class="featured">
        <div class="featured-head">
          <p class="badge">대표 프로젝트</p>
          ${meta(p)}
          <h3>${esc(p.title)}</h3>
          <p class="summary">${esc(p.summary)}</p>
          ${tags(p.tech)}
          <div class="links">${links(p)}</div>
        </div>
        <ul class="highlights">${(p.highlights || []).map((h) => `<li>${h}</li>`).join("")}</ul>
      </article>`
    )
    .join("");

  $("projectsBody").innerHTML = rest
    .map(
      (p) => `
      <article class="card">
        ${meta(p)}
        <h3>${esc(p.title)}</h3>
        <p class="summary">${esc(p.summary)}</p>
        ${tags(p.tech)}
        <div class="links">${links(p)}</div>
      </article>`
    )
    .join("");

  // 이력
  $("timelineBody").innerHTML = TIMELINE.map(
    (t) => `
    <li>
      <p class="tl-period">${esc(t.period)}</p>
      <div>
        <p class="tl-title"><span class="tl-kind">${esc(t.kind)}</span>${esc(t.title)}</p>
        <p class="tl-desc">${esc(t.desc)}</p>
      </div>
    </li>`
  ).join("");

  // 연락
  $("contactEmail").href = `mailto:${PROFILE.email}`;
  $("contactEmail").innerHTML = `${icon.mail}${esc(PROFILE.email)}`;
  $("contactGithub").href = PROFILE.github;
  $("contactGithub").innerHTML = `${icon.github}GitHub`;
  $("footerText").textContent = `© ${new Date().getFullYear()} ${PROFILE.name}. Hosted on GitHub Pages.`;
}

// 다크 모드 버튼: 현재 보이는 테마의 반대로 바꾸고 기억해 둠
function setupTheme() {
  $("themeBtn").addEventListener("click", () => {
    const root = document.documentElement;
    const isDark =
      root.dataset.theme === "dark" ||
      (!root.dataset.theme && matchMedia("(prefers-color-scheme: dark)").matches);
    root.dataset.theme = isDark ? "light" : "dark";
    try { localStorage.setItem("theme", root.dataset.theme); } catch (e) {}
  });
}

render();
setupTheme();
