import type { ReactNode } from 'react'

export type LayoutIconName =
  | 'store'
  | 'dashboard'
  | 'package'
  | 'inventory'
  | 'clock'
  | 'cart'
  | 'report'
  | 'menu'
  | 'collapse'
  | 'expand'
  | 'close'
  | 'chevron'
  | 'user'
  | 'home'

export interface NavigationItem {
  id: string
  label: string
  icon: LayoutIconName
}

export interface BreadcrumbItem {
  label: string
  onClick?: () => void
}

export interface LayoutContentProps {
  children: ReactNode
}
