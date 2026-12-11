
import { useEffect, useState } from 'react'

export default function App() {
  const [api, setApi] = useState('Перевірка...')

  useEffect(() => {
    fetch(`${import.meta.env.VITE_API_URL ?? 'http://localhost:8000'}/health`)
      .then(response => {
        if (!response.ok) throw new Error()
        setApi('Підключено')
      })
      .catch(() => setApi('Не підключено'))
  }, [])

  return (
    <main className="wrap">
      <nav>
        <a className="logo" href="#home">
          <span>AUTO</span>MARKET <b>USA</b>
        </a>
        <div>
          <a href="#market">Автомобілі</a>
          <a href="#usa">Авто зі США</a>
          <a href="#ai">Оцінка ремонту</a>
        </div>
        <button onClick={() => alert('Функція входу буде доступна найближчим часом.')}>
          Увійти
        </button>
      </nav>

      <section className="hero" id="home">
        <small>АВТОМОБІЛЬНА ПЛАТФОРМА</small>
        <h1>
          Знайди свій автомобіль.<br />
          <em>Розрахуй усе заздалегідь.</em>
        </h1>
        <p>
          Купівля та продаж авто в Україні, пошук автомобілів зі США
          та попередня оцінка вартості ремонту на одній платформі.
        </p>
        <a className="cta" href="#market">
          Переглянути можливості
        </a>
      </section>

      <section className="cards">
        <article id="market">
          <small>01 / MARKETPLACE</small>
          <h2>Автомобілі в Україні</h2>
          <p>Пошук, фільтри, оголошення продавців та обрані автомобілі.</p>
          <button onClick={() => alert('Каталог автомобілів незабаром буде доступний.')}>
            Переглянути каталог →
          </button>
        </article>

        <article id="usa">
          <small>02 / USA IMPORT</small>
          <h2>Автомобілі зі США</h2>
          <p>Пошук на аукціонах та попередній розрахунок доставки й оформлення.</p>
          <button onClick={() => alert('Розділ аукціонів наразі розробляється.')}>
            Переглянути аукціони →
          </button>
        </article>

        <article id="ai">
          <small>03 / AI DAMAGE</small>
          <h2>Оцінка пошкоджень</h2>
          <p>Аналіз фотографій, підбір запчастин та окремий розрахунок робіт.</p>
          <button onClick={() => alert('AI-оцінка буде доступна на наступному етапі.')}>
            Дізнатися більше →
          </button>
        </article>
      </section>

      <footer>
        <span>© 2026 AutoMarket USA · Дипломний проєкт</span>
        <span>Backend API: {api}</span>
      </footer>
    </main>
  )
}
