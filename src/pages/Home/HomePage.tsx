import { CounterCard } from '../../components/CounterCard'
import { useCounter } from '../../hooks/useCounter'

function HomePage() {
  const { count, increment, decrement, reset } = useCounter(1)

  return (
    <section className="page">
      <div className="page__grid">
        <div className="page__lead">
          <span className="pill">Frontend scaffold</span>
          <h2>Welcome to the AI Debating App</h2>
          <p>
            Cấu trúc mới đã sẵn sàng: tách biệt pages, components, hooks và api để bắt đầu
            phát triển tính năng. Hook demo bên phải giữ lại ví dụ Vite để bạn kiểm tra nhanh.
          </p>
          <div className="actions">
            <button className="button button--primary" onClick={increment}>
              Tăng điểm
            </button>
            <button className="button button--ghost" onClick={reset}>
              Đặt lại
            </button>
          </div>
        </div>

        <CounterCard
          count={count}
          onIncrement={increment}
          onDecrement={decrement}
          onReset={reset}
        />
      </div>
    </section>
  )
}

export default HomePage
