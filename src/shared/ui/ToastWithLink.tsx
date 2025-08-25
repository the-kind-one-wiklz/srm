import { GappedFlex, LinkButton } from '@ecom-web/react-backoffice-ui'
import type { FC, ReactNode } from 'react'

interface ToastWithLinkPropsType {
  className?: string
  mainText: ReactNode
  linkText: ReactNode
  onLinkClick?(): void
}

export const ToastWithLink: FC<ToastWithLinkPropsType> = ({ className, mainText, linkText, onLinkClick }) => (
  <GappedFlex className={className}>
    {mainText}
    {onLinkClick && (
      <LinkButton size="large" onClick={onLinkClick}>
        {linkText}
      </LinkButton>
    )}
  </GappedFlex>
)
