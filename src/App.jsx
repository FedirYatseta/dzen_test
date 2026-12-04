import { useDispatch, useSelector } from 'react-redux'
import { decrement, increment, reset } from './features/counter/counterSlice.js'
import './App.css'

function App() {
  const count = useSelector((state) => state.counter)
  const dispatch = useDispatch()

  return (
    <div className="app">
      <header className="app__header">
        <a className="app__brand" href="/" aria-label="Dzen — головна">
          dzen<span className="app__brand-mark">.</span>
        </a>
        <span className="app__status">
          <span className="app__status-dot" />
          Проєкт готовий до роботи
        </span>
      </header>

      <main className="app__main container">
        <section className="app__intro" aria-labelledby="welcome-title">
          <p className="app__eyebrow">React · Redux · Bootstrap</p>
          <h1 className="app__title" id="welcome-title">
            Вітаємо у вашому <span className="app__title-accent">проєкті.</span>
          </h1>
          <p className="app__description">
            Базове середовище налаштовано. Тут можна почати створювати ваш
            додаток.
          </p>
        </section>

        <section className="app__panel" aria-labelledby="counter-title">
          <div className="app__panel-copy">
            <p className="app__panel-label">Redux Toolkit</p>
            <h2 className="app__panel-title" id="counter-title">
              Лічильник стану
            </h2>
            <p className="app__panel-description">
              Приклад спільного стану, доступного через Redux.
            </p>
          </div>
          <div className="app__counter-controls">
            <button
              className="app__button app__button--secondary"
              type="button"
              aria-label="Зменшити"
              onClick={() => dispatch(decrement())}
            >
              −
            </button>
            <output className="app__counter" aria-live="polite">
              {count}
            </output>
            <button
              className="app__button app__button--primary"
              type="button"
              aria-label="Збільшити"
              onClick={() => dispatch(increment())}
            >
              +
            </button>
            <button
              className="app__reset"
              type="button"
              onClick={() => dispatch(reset())}
            >
              Скинути
            </button>
          </div>
        </section>
      </main>

      <footer className="app__footer">
        <p>Побудовано на React та Redux Toolkit</p>
      </footer>
    </div>
  )
}

export default App
