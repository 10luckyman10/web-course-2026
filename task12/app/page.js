'use client';
// Страница «/»: сводка, фильтры и список операций.
import { useCategories } from '../hooks/useCategories.js';
import { useFilter } from '../hooks/useFilter.js';
import { useTransactions } from '../hooks/useTransactions.js';
import { calcSummary } from '../lib/client/summary.js';
import ErrorMessage from '../components/ErrorMessage.js';
import SummaryBar from '../components/SummaryBar.js';
import FiltersPanel from '../components/FiltersPanel.js';
import TransactionTable from '../components/TransactionTable.js';

export default function HomePage() {
  const { categories, error: categoriesError } = useCategories();
  const { filter, ready, updateFilter, resetFilter } = useFilter();
  const { transactions, error, loading, remove } = useTransactions(filter, ready);

  return (
    <>
      <ErrorMessage text={error || categoriesError} />
      <SummaryBar summary={calcSummary(transactions)} />
      <FiltersPanel
        filter={filter}
        categories={categories}
        onChange={updateFilter}
        onReset={resetFilter}
      />
      <TransactionTable transactions={transactions} loading={loading} onDelete={remove} />
    </>
  );
}
