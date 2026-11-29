import { Component, type ReactNode } from 'react'
import { AlertTriangle, Inbox, Lock, RefreshCw, SearchX, WifiOff } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { ApiError } from '@/services/api'
import { cn } from '@/lib/utils'

/**
 * États partagés des écrans : vide et erreur.
 * Le chargement reste géré par des `Skeleton` adaptés à chaque écran.
 */

type StateIcon = typeof Inbox

function describeError(error: unknown): { title: string; description: string; icon: StateIcon; canRetry: boolean } {
  if (error instanceof ApiError) {
    if (error.status === 401) {
      return {
        title: 'Session expirée',
        description: 'Reconnectez-vous pour afficher cette page.',
        icon: Lock,
        canRetry: false,
      }
    }
    if (error.status === 403) {
      return {
        title: 'Accès refusé',
        description: 'Votre rôle ne permet pas d’afficher ce contenu.',
        icon: Lock,
        canRetry: false,
      }
    }
    if (error.status === 404) {
      return {
        title: 'Contenu introuvable',
        description: 'Ce contenu n’existe pas ou a été retiré.',
        icon: SearchX,
        canRetry: false,
      }
    }
    if (error.status === 501) {
      return {
        title: 'Bientôt disponible',
        description: error.message || 'Cette fonctionnalité n’est pas encore servie par l’API.',
        icon: Inbox,
        canRetry: false,
      }
    }
    if (error.status >= 500) {
      return {
        title: 'Le serveur ne répond pas correctement',
        description: 'Une erreur est survenue côté serveur. Réessayez dans un instant.',
        icon: AlertTriangle,
        canRetry: true,
      }
    }
    return { title: 'Chargement impossible', description: error.message, icon: AlertTriangle, canRetry: true }
  }
  // `fetch` lève un TypeError quand l'API est injoignable (réseau coupé, serveur arrêté).
  if (error instanceof TypeError) {
    return {
      title: 'API injoignable',
      description: 'Vérifiez votre connexion ou que le serveur est bien démarré.',
      icon: WifiOff,
      canRetry: true,
    }
  }
  return {
    title: 'Chargement impossible',
    description: error instanceof Error && error.message ? error.message : 'Une erreur inattendue est survenue.',
    icon: AlertTriangle,
    canRetry: true,
  }
}

export function ErrorState({
  error,
  onRetry,
  title,
  action,
  compact = false,
  className,
}: {
  error: unknown
  onRetry?: () => unknown
  /** Remplace le titre déduit de l'erreur, par ex. « Impossible de charger les quêtes ». */
  title?: string
  action?: ReactNode
  compact?: boolean
  className?: string
}) {
  const info = describeError(error)
  const Icon = info.icon
  return (
    <div
      role="alert"
      className={cn(
        'panel flex flex-col items-center gap-3 text-center',
        compact ? 'px-4 py-8' : 'px-6 py-14',
        className,
      )}
    >
      <span className="grid h-12 w-12 place-items-center rounded-2xl bg-danger-soft text-danger">
        <Icon className="h-5 w-5" />
      </span>
      <div>
        <p className="font-display text-[16px] font-bold text-fg">{title ?? info.title}</p>
        <p className="mx-auto mt-1 max-w-md text-[13px] text-fg-muted">{info.description}</p>
      </div>
      {(onRetry && info.canRetry) || action ? (
        <div className="mt-1 flex flex-wrap justify-center gap-2">
          {onRetry && info.canRetry && (
            <Button variant="outline" size="sm" onClick={() => onRetry()} className="gap-2">
              <RefreshCw className="h-3.5 w-3.5" /> Réessayer
            </Button>
          )}
          {action}
        </div>
      ) : null}
    </div>
  )
}

export function EmptyState({
  title,
  description,
  icon: Icon = Inbox,
  action,
  compact = false,
  className,
}: {
  title: string
  description?: ReactNode
  icon?: StateIcon
  action?: ReactNode
  compact?: boolean
  className?: string
}) {
  return (
    <div
      className={cn(
        'panel flex flex-col items-center gap-3 text-center',
        compact ? 'px-4 py-8' : 'px-6 py-14',
        className,
      )}
    >
      <span className="grid h-12 w-12 place-items-center rounded-2xl bg-surface-3 text-fg-subtle">
        <Icon className="h-5 w-5" />
      </span>
      <div>
        <p className="font-display text-[16px] font-bold text-fg">{title}</p>
        {description && <p className="mx-auto mt-1 max-w-md text-[13px] text-fg-muted">{description}</p>}
      </div>
      {action && <div className="mt-1 flex flex-wrap justify-center gap-2">{action}</div>}
    </div>
  )
}

/**
 * Filet de sécurité : si un écran plante au rendu (contrat d'API inattendu,
 * donnée manquante), on affiche une erreur lisible au lieu d'une page blanche.
 * `resetKey` (le chemin courant) réarme la limite à chaque navigation.
 */
export class ScreenErrorBoundary extends Component<{ children: ReactNode; resetKey?: string }, { error: unknown }> {
  state = { error: null as unknown }

  static getDerivedStateFromError(error: unknown) {
    return { error }
  }

  componentDidUpdate(prev: { resetKey?: string }) {
    if (prev.resetKey !== this.props.resetKey && this.state.error) this.setState({ error: null })
  }

  componentDidCatch(error: unknown) {
    console.error('[ScreenErrorBoundary]', error)
  }

  render() {
    if (this.state.error) {
      return (
        <ErrorState
          error={this.state.error}
          title="Cet écran n’a pas pu s’afficher"
          onRetry={() => this.setState({ error: null })}
        />
      )
    }
    return this.props.children
  }
}
