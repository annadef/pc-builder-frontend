/**
 * Provider React che espone conferme modali globali tramite AlertDialog.
 * Consente di chiedere conferma prima di azioni irreversibili in tutta l'app.
 */
import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react'

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogPopup,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog'

type ConfirmOptions = {
  title: string
  description: string
  confirmLabel?: string
  cancelLabel?: string
}

type ConfirmRequest = ConfirmOptions & {
  resolve: (confirmed: boolean) => void
}

type ConfirmContextValue = {
  requestConfirmation: (options: ConfirmOptions) => Promise<boolean>
}

const ConfirmContext = createContext<ConfirmContextValue | null>(null)

export function ConfirmDialogProvider({ children }: { children: ReactNode }) {
  const [request, setRequest] = useState<ConfirmRequest | null>(null)
  const confirmedRef = useRef(false)

  const requestConfirmation = useCallback((options: ConfirmOptions) => {
    return new Promise<boolean>((resolve) => {
      confirmedRef.current = false
      setRequest({ ...options, resolve })
    })
  }, [])

  const handleOpenChange = useCallback((open: boolean) => {
    if (open || !request) return

    request.resolve(confirmedRef.current)
    confirmedRef.current = false
    setRequest(null)
  }, [request])

  const contextValue = useMemo(() => ({ requestConfirmation }), [requestConfirmation])

  return (
    <ConfirmContext.Provider value={contextValue}>
      {children}
      <AlertDialog open={request !== null} onOpenChange={handleOpenChange}>
        {request ? (
          <AlertDialogPopup>
            <AlertDialogHeader>
              <AlertDialogTitle>{request.title}</AlertDialogTitle>
              <AlertDialogDescription>{request.description}</AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>{request.cancelLabel ?? 'Annulla'}</AlertDialogCancel>
              <AlertDialogAction onClick={() => (confirmedRef.current = true)}>
                {request.confirmLabel ?? 'Conferma'}
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogPopup>
        ) : null}
      </AlertDialog>
    </ConfirmContext.Provider>
  )
}

export function useConfirm() {
  const context = useContext(ConfirmContext)

  if (!context) {
    throw new Error('useConfirm must be used within ConfirmDialogProvider')
  }

  return context
}
