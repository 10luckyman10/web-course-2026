'use client';
import Link from 'next/link';

/**
 * Таблица операций: доходы — зелёным, расходы — красным.
 * @param {{
 *   transactions: Array<object>,
 *   loading: boolean,
 *   onDelete: (id: number) => void
 * }} props
 */
export default function TransactionTable({ transactions, loading, onDelete }) {
  return (
    <section className="card">
      <h2>Операции {loading && <small>(загрузка...)</small>}</h2>
      <table>
        <thead>
          <tr>
            <th>Дата</th>
            <th>Категория</th>
            <th>Сумма</th>
            <th>Комментарий</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {transactions.length === 0 && (
            <tr>
              <td colSpan={5}>Операций нет</td>
            </tr>
          )}
          {transactions.map((t) => {
            const isIncome = t.type === 'income';
            return (
              <tr key={t.id}>
                <td>
                  <Link href={`/transaction/${t.id}`}>{t.date}</Link>
                </td>
                <td>{t.category_name}</td>
                <td className={isIncome ? 'income' : 'expense'}>
                  {isIncome ? '+' : '−'}
                  {t.amount}
                </td>
                <td>{t.comment}</td>
                <td>
                  <Link href={`/edit/${t.id}`}>Изменить</Link>{' '}
                  <button type="button" onClick={() => onDelete(t.id)}>
                    Удалить
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </section>
  );
}
