'use client';

import { useTransition } from 'react';
import { deleteCard } from '@/app/cards/[id]/actions';

export function CardTileActions({ cardId }: { cardId: string }) {
  const [pending, start] = useTransition();
  return (
    <button
      type="button"
      className="card-tile-delete"
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        if (!confirm('Xóa thẻ bài này?')) return;
        start(async () => {
          await deleteCard(cardId);
        });
      }}
      disabled={pending}
    >
      {pending ? '…' : 'Xóa'}
    </button>
  );
}
