/**
 * Сводка «Доходы / Расходы / Баланс».
 * @param {{ summary: { income: number, expense: number, balance: number } }} props
 */
export default function SummaryBar({ summary }) {
  return (
    <section className="card summary">
      <span>
        Доходы: <b className="income">{summary.income}</b>
      </span>
      <span>
        Расходы: <b className="expense">{summary.expense}</b>
      </span>
      <span>
        Баланс: <b>{summary.balance}</b>
      </span>
    </section>
  );
}
