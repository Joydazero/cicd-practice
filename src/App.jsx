import { useState } from "react";

// 이 문구를 바꿔서 push하면 자동 배포가 되는지 확인해 보세요.
const VERSION_MESSAGE = "첫 번째 배포입니다";

export default function App() {
  const [count, setCount] = useState(0);

  return (
    <main className="page">
      <h1>CI/CD 연습 페이지</h1>
      <h2>workflow 실습</h2>
      <p className="message">{VERSION_MESSAGE}</p>
      <button type="button" onClick={() => setCount(count + 1)}>
        클릭 {count}회
      </button>
      <p className="hint">
        GitHub에 push하면 GitHub Actions가 자동으로 빌드하고 배포합니다.
      </p>
    </main>
  );
}
