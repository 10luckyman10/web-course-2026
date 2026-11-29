'use client';
// Страница «/add»: форма добавления операции и форма новой категории.
import { useRouter } from 'next/navigation';
import { useCategories } from '../../hooks/useCategories.js';
import * as api from '../../lib/client/api.js';
import ErrorMessage from '../../components/ErrorMessage.js';
import TransactionForm from '../../components/TransactionForm.js';
import CategoryForm from '../../components/CategoryForm.js';

export default function AddPage() {
  const router = useRouter();
  const { categories, error, addCategory } = useCategories();

  async function handleSubmit(payload) {
    await api.addTransaction(payload);
    router.push('/');
  }

  return (
    <>
      <h2>Новая операция</h2>
      <ErrorMessage text={error} />
      <TransactionForm categories={categories} submitLabel="Добавить" onSubmit={handleSubmit} />
      <CategoryForm onSubmit={addCategory} />
    </>
  );
}
