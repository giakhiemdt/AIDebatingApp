type CounterCardProps = {
  count: number
  onIncrement: () => void
  onDecrement: () => void
  onReset: () => void
}

export function CounterCard({ count, onIncrement, onDecrement, onReset }: CounterCardProps) {
  return (
    <div className="panel">
      <div className="panel__header">
        <div>
          <p className="eyebrow">Demo hook</p>
          <h3 className="panel__title">useCounter</h3>
        </div>
        <span className="badge">Hook</span>
      </div>

      <p className="panel__value">{count}</p>

      <div className="panel__actions">
        <button className="button button--ghost" onClick={onDecrement} disabled={count === 0}>
          -1
        </button>
        <button className="button button--primary" onClick={onIncrement}>
          +1
        </button>
        <button className="button button--text" onClick={onReset}>
          Reset
        </button>
      </div>
    </div>
  )
}
