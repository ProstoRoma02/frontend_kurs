import type { CartItem } from '@/types/domain'
import { formatCurrency } from '@/utils/format'

import styles from '@/components/cart/CartItemRow.module.scss'

interface CartItemRowProps {
  item: CartItem
  onChangeQty: (itemId: string, quantity: number) => void
  onDelete: (itemId: string) => void
}

export const CartItemRow = ({ item, onChangeQty, onDelete }: CartItemRowProps) => (
  <article className={styles.row}>
    <img src={item.imageUrl || 'https://placehold.co/90x90?text=Item'} alt={item.title} />
    <div className={styles.info}>
      <h3>{item.title}</h3>
      <p>{formatCurrency(item.price)}</p>
    </div>

    <label className={styles.qty}>
      <span className="sr-only">Количество</span>
      <input
        type="number"
        min={1}
        value={item.quantity}
        onChange={(event) => onChangeQty(item.id, Number(event.target.value))}
      />
    </label>

    <button type="button" className={styles.remove} onClick={() => onDelete(item.id)}>
      Удалить
    </button>
  </article>
)
