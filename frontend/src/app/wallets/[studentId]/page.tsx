'use client';

import { use, useEffect, useState } from 'react';
import { Shell } from '@/components/Shell';
import { Card, PageHeader } from '@/components/Ui';
import { api, money } from '@/lib/api';
import { LedgerEvent, Student } from '@/lib/types';

type WalletPayload = {
  id: string;
  balanceRwf: number;
  student: Student;
  history: LedgerEvent[];
};

export default function WalletPage({ params }: { params: Promise<{ studentId: string }> }) {
  const { studentId } = use(params);
  const [wallet, setWallet] = useState<WalletPayload | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function load() {
    const data = await api<WalletPayload>(`/wallets/student/${studentId}`);
    setWallet(data);
  }

  useEffect(() => {
    load().catch((err) => setError(err.message));
  }, [studentId]);

  if (!wallet) {
    return (
      <Shell>
        <p>{error ?? 'Loading wallet…'}</p>
      </Shell>
    );
  }

  return (
    <Shell>
      <PageHeader
        title={`Wallet · ${wallet.student.firstName} ${wallet.student.lastName}`}
        subtitle={`${wallet.student.studentCode} · ${money(wallet.balanceRwf)}`}
      />
      <Card>
        <h3 className="mb-3 font-medium">History</h3>
        <ul className="divide-y text-sm">
          {wallet.history.map((event) => (
            <li key={event.id} className="flex justify-between py-2">
              <span>
                {event.type} · {event.status}
              </span>
              <span>{money(event.amountRwf)}</span>
            </li>
          ))}
        </ul>
      </Card>
    </Shell>
  );
}
