'use client';
import Link from 'next/link';

/**
 * Подробности одной операции.
 * @param {{ transaction: object, onDelete: () => void }} props
 */
export default function TransactionDetails({ transaction, onDelete }) {
  const isIncome = transaction.type === 'income';

  return (
    <section className="card">
      <h2>Операция №{transaction.id}</h2>
      <dl className="details">
        <dt>Тип</dt>
        <dd className={isIncome ? 'income' : 'expense'}>{isIncome ? 'Доход' : 'Расход'}</dd>
        <dt>Сумма</dt>
        <dd>{transaction.amount}</dd>
        <dt>Категория</dt>
        <dd>{transaction.category_name}</dd>
        <dt>Дата</dt>
        <dd>{transaction.date}</dd>
        <dt>Комментарий</dt>
        <dd>{transaction.comment || '—'}</dd>
      </dl>

      <Link href={`/edit/${transaction.id}`}>Изменить</Link>{' '}
      <button type="button" onClick={onDelete}>
        Удалить
      </button>
    </section>
  );
}
