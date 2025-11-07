import React from 'react';
import './PageWrapper.css';

function News() {
  const news = [
    {
      title: "🌱 У Норвегії висадили мільйон дерев",
      date: "2025-11-01",
      text: "Громадські організації об'єднались для боротьби зі змінами клімату. І це лише початок.",
    },
    {
      title: "🐶 У Польщі відкрили 24/7 ветеринарну клініку для безпритульних тварин",
      date: "2025-10-25",
      text: "Завдяки волонтерам тепер кожна тваринка має шанс на допомогу.",
    },
    {
      title: "📚 1000 безкоштовних книжок — ініціатива бібліотеки в Україні",
      date: "2025-10-15",
      text: "Місцева бібліотека роздає книжки, щоб підтримати читання серед молоді.",
    },
  ];

  return (
    <div className="page-container">
      <h2>Добрі новини ☀️</h2>
      {news.map((item, idx) => (
        <div key={idx} style={{ marginBottom: '25px' }}>
          <h3>{item.title}</h3>
          <p><em>{item.date}</em></p>
          <p>{item.text}</p>
          <hr />
        </div>
      ))}
    </div>
  );
}

export default News;
