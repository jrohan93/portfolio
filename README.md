# 장혁수 포트폴리오

**사이트: https://jrohan93.github.io/portfolio/**

빌드 과정 없는 순수 HTML/CSS/JS 정적 사이트이며 GitHub Pages로 배포합니다.

## 내용 고치기

글, 프로젝트, 기술, 이력은 모두 [`js/data.js`](js/data.js) 한 파일에 있습니다.

- `PROFILE`: 이름, 직무, 소개, 이메일, GitHub
- `SKILLS`: 기술 스택 묶음
- `PROJECTS`: 프로젝트 목록 (`featured: true`면 대표 프로젝트로 크게 표시, `demo`를 넣으면 라이브 데모 링크가 생김)
- `TIMELINE`: 경력과 학력

## 구조

| 파일 | 역할 |
|---|---|
| `index.html` | 페이지 뼈대 |
| `css/style.css` | 디자인 (색은 `:root` 변수, 다크 모드 지원) |
| `js/data.js` | 내용 |
| `js/main.js` | `data.js`를 화면에 그리는 코드 |

## 로컬에서 보기

```powershell
python -m http.server 8000
```

브라우저에서 http://localhost:8000 을 엽니다.

## 배포

`main` 브랜치에 push하면 GitHub Pages가 1~2분 뒤 자동으로 반영합니다.
