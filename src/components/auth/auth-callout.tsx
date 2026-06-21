/**
 * Invito al login o registrazione per sbloccare funzionalità riservate in StackPC.
 * Mostra link contestuali verso auth, eventualmente con redirect all'editor.
 */
import { Link } from 'react-router'
import { KeyRoundIcon, LockIcon, UserPlusIcon } from 'lucide-react'

import { PanelCallout } from '@/components/layout/panel-callout'
import { Button } from '@/components/ui/button'
import { buildEditorLoginState } from '@/lib/build-editor-routes'

type AuthCalloutProps = {
  title: string
  description?: string
  showRegister?: boolean
  loginState?: ReturnType<typeof buildEditorLoginState>
  className?: string
}

export function AuthCallout({
  title,
  description,
  showRegister = true,
  loginState,
  className,
}: AuthCalloutProps) {
  return (
    <PanelCallout
      icon={LockIcon}
      title={title}
      description={description}
      className={className}
    >
      <Button
        render={<Link to="/login" state={loginState} />}
        nativeButton={false}
        variant="brick"
      >
        <KeyRoundIcon />
        Accedi
      </Button>
      {showRegister ? (
        <Button render={<Link to="/register" />} nativeButton={false} variant="brick-outline">
          <UserPlusIcon />
          Crea account
        </Button>
      ) : null}
    </PanelCallout>
  )
}
