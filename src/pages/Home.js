import React from 'react';
import './PageWrapper.css';

function Home() {
  return (
    <div className="page-container">
      <h2>Ласкаво просимо до SimpleSpace 🌿</h2>
      <p>
        Це невеличкий простір, де ви можете:
      </p>
      <ul>
        <li>📖 Читати останні добрі новини з усього світу</li>
        <li>🧑‍💻 Переглядати ваш профіль після авторизації</li>
        <li>🔐 Відчути як працює базова система логіну в React</li>
      </ul>
      <p>
        Зайдіть у профіль, спробуйте систему входу — все просто, легко й затишно.
      </p>
    </div>
  );
}

export default Home;
