import type { Item } from '../types/order';
import { isMatchedItem } from '../types/matchedItem';
import { ItemCard } from './ItemCard';
import { PendingItem } from './PendingItem';

interface ItemsCardsProps {
  items: Item[];
}

export function ItemsCards({ items }: ItemsCardsProps) {
  const matchedItems = items.filter(isMatchedItem);
  const pendingItems = items.filter((item) => item.status === 'pending');

  return (
    <div className="grid gap-3 lg:hidden">
      {matchedItems.map((item) => <ItemCard key={item.id} item={item} />)}
      {pendingItems.map((item) => <PendingItem key={item.id} item={item} variant="card" />)}
    </div>
  );
}
