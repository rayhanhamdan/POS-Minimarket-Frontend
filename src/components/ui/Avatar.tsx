import { useState } from 'react'
import type { ComponentPropsWithRef } from 'react'
import { classNames } from './class-names'

export type AvatarSize = 'sm' | 'md' | 'lg'

export interface AvatarProps extends Omit<ComponentPropsWithRef<'span'>, 'children'> {
  name: string
  src?: string
  size?: AvatarSize
  decorative?: boolean
}

// Membentuk maksimal dua inisial dari nama
export function getAvatarInitials(name: string): string {
  return (
    name
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((part) => Array.from(part)[0]?.toUpperCase() ?? '')
      .join('') || '?'
  )
}

// Menampilkan avatar dan fallback jika gambar gagal
export function Avatar({
  name,
  src,
  size = 'md',
  decorative = false,
  className,
  ...props
}: AvatarProps) {
  const [failedSource, setFailedSource] = useState<string | null>(null)

  const showImage = Boolean(src && failedSource !== src)

  return (
    <span
      {...props}
      className={classNames('ds-avatar', `ds-avatar--${size}`, className)}
      role={decorative ? undefined : 'img'}
      aria-label={decorative ? undefined : name.trim() || 'Avatar'}
      aria-hidden={decorative || undefined}
    >
      {showImage ? (
        <img src={src} alt="" onError={() => setFailedSource(src ?? null)} />
      ) : (
        <span aria-hidden="true">{getAvatarInitials(name)}</span>
      )}
    </span>
  )
}
