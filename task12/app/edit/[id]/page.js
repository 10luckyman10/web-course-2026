'use client';
// Страница «/edit/:id»: та же форма в режиме редактирования (PUT /api/transactions/:id).
import { useParams, useRouter } from 'next/navigation';
import { useCategories } from '../../../hooks/useCategories.js';
import { useTransaction } from '../../../hooks/useTransaction.js';
import * as api from '../../../lib/client/api.js';
import ErrorMessage from '../../../components/ErrorMessage.js';
import TransactionForm from '../../../components/TransactionForm.js';

export default function EditPage() {
  const { id } = useParams();
  const router = useRouter();
  const { categories, error: categoriesError } = useCategories();
  const { transaction, error } = useTransaction(id);

  async function handleSubmit(payload) {
    await api.updateTransaction(id, payload);
    router.push('/');
  }

  return (
    <>
      <h2>Редактирование операции</h2>
      <ErrorMessage text={error || categoriesError} />
      {transaction && (
        <TransactionForm
          categories={categories}
          initial={transaction}
          submitLabel="Сохранить"
          onSubmit={handleSubmit}
        />
      )}
    </>
  );
}
