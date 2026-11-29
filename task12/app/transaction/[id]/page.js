'use client';
// Динамический роут «/transaction/:id»: id берётся из адреса, данные — GET /api/transactions/:id.
import { useState } from 'react';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import { useTransaction } from '../../../hooks/useTransaction.js';
import * as api from '../../../lib/client/api.js';
import ErrorMessage from '../../../components/ErrorMessage.js';
import TransactionDetails from '../../../components/TransactionDetails.js';

export default function TransactionPage() {
  const { id } = useParams();
  const router = useRouter();
  const { transaction, error } = useTransaction(id);
  const [actionError, setActionError] = useState('');

  async function handleDelete() {
    try {
      await api.deleteTransaction(id);
      router.push('/');
    } catch (e) {
      setActionError(e.message);
    }
  }

  return (
    <>
      <p>
        <Link href="/">← К списку операций</Link>
      </p>
      <ErrorMessage text={error || actionError} />
      {transaction && <TransactionDetails transaction={transaction} onDelete={handleDelete} />}
    </>
  );
}
