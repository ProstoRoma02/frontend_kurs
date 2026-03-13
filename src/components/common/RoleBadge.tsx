import clsx from 'clsx'

import type { UserRole } from '@/types/domain'

import styles from '@/components/common/RoleBadge.module.scss'

const roleTitle: Record<UserRole, string> = {
  guest: 'Гость',
  customer: 'Клиент',
  seller: 'Продавец',
  admin: 'Админ',
}

interface RoleBadgeProps {
  role: UserRole
}

export const RoleBadge = ({ role }: RoleBadgeProps) => (
  <span className={clsx(styles.badge, styles[role])}>{roleTitle[role]}</span>
)
