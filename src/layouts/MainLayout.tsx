import type { PropsWithChildren, ReactNode } from 'react'

type MainLayoutProps = PropsWithChildren<{
  title: string
  subTitle?: string
  actions?: ReactNode
}>

export function MainLayout({ title, subTitle, actions, children }: MainLayoutProps) {
  return (
    <div className="layout">
      <header className="layout__header">
        <div>
          {subTitle ? <p className="layout__eyebrow">{subTitle}</p> : null}
          <h1 className="layout__title">{title}</h1>
        </div>
        {actions ? <div className="layout__actions">{actions}</div> : null}
      </header>
      <div className="layout__content">{children}</div>
    </div>
  )
}
