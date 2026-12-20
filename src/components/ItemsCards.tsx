import type { Item } from '../types/order';
import { isMatchedItem } from '../types/matchedItem';
import { ItemCard } from './ItemCard';
import { PendingItem } from './PendingItem';

interface ItemsCardsProps {
  items: Item[];
  revealedIds?: number[];
  onPendingClick?: () => void;
}

export function ItemsCards({ items, revealedIds, onPendingClick }: ItemsCardsProps) {
  const matchedItems = items.filter(isMatchedItem);
  const pendingItems = items.filter((item) => item.status === 'pending');

  return (
    <div className="grid gap-3 lg:hidden">
      {matchedItems.map((item) => <ItemCard key={item.id} item={item} revealed={revealedIds ? revealedIds.includes(item.id) : true} />)}
      {pendingItems.map((item) => <PendingItem key={item.id} item={item} variant="card" onClick={onPendingClick} />)}
    </div>
  );
}
