# CI/CD 연습 프로젝트

GitHub에 push하면 GitHub Actions가 자동으로 빌드하고 GitHub Pages에 배포합니다.

## 진행 순서

1. 압축을 풀고 폴더를 VS Code로 엽니다.
2. 로컬 확인: `npm install` 후 `npm run dev`
3. GitHub에서 저장소를 만듭니다. 이름은 `cicd-practice` (다르게 하면 `vite.config.js`의 `base`도 같이 바꾸세요).
4. 저장소 Settings > Pages > Source를 **GitHub Actions**로 변경합니다.
5. 아래 명령으로 push합니다.

```bash
git init
git add .
git commit -m "first commit"
git branch -M main
git remote add origin https://github.com/내아이디/cicd-practice.git
git push -u origin main
```

6. 저장소의 Actions 탭에서 초록 체크가 뜨면 `https://내아이디.github.io/cicd-practice/` 에서 확인합니다.
7. `src/App.jsx`의 `VERSION_MESSAGE`를 바꾸고 `add → commit → push` 하면 자동으로 다시 배포됩니다.
