import { useState } from 'react'
import { Link } from 'react-router-dom'
import { AlertTriangle, CheckCircle2, ExternalLink, Flag, Loader2, Lock, MessageSquare, ShieldCheck, ShieldX, UserX, XCircle } from 'lucide-react'
import { useModerationReports, useResolveReport } from '@/hooks/use-api'
import { PageHeader } from '@/components/shared/page-header'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Label, Textarea } from '@/components/ui/input'
import { useToast } from '@/components/ui/toast'
import { cn, formatRelative } from '@/lib/utils'
import type { ModerationAction, ModerationReport, ModerationReportStatus } from '@/types'

type Decision = { decision: 'resolue' | 'rejetee'; action: ModerationAction }

const DECISIONS: Record<string, Decision & { done: string }> = {
  rejeter: { decision: 'rejetee', action: 'aucune', done: 'Signalement rejeté' },
  clore: { decision: 'resolue', action: 'aucune', done: 'Signalement clos sans action' },
  masquer: { decision: 'resolue', action: 'masquer', done: 'Fil masqué' },
  verrouiller: { decision: 'resolue', action: 'verrouiller', done: 'Fil verrouillé' },
}

const TABS: { value: ModerationReportStatus; label: string }[] = [
  { value: 'ouverte', label: 'À traiter' },
  { value: 'resolue', label: 'Résolus' },
  { value: 'rejetee', label: 'Rejetés' },
]

/**
 * File de modération de la Forge, branchée sur
 * GET /admin/moderation/reports et POST /admin/moderation/reports/{id}/resolve.
 * Chaque décision est journalisée côté serveur (admin.report_resolved).
 */
export function AdminModerationPage() {
  const [status, setStatus] = useState<ModerationReportStatus>('ouverte')
  const { data: reports, isLoading, isError, error, refetch } = useModerationReports(status)

  return (
    <div>
      <PageHeader
        kicker="Communauté"
        title="File de modération"
        description="Les signalements de la Forge sont traités ici. Chaque décision est enregistrée dans le journal d’audit."
        actions={status === 'ouverte' && reports ? <Badge variant={reports.length ? 'danger' : 'success'}>{reports.length} à traiter</Badge> : undefined}
      />

      <div className="grid gap-5 lg:grid-cols-12">
        <div className="space-y-3 lg:col-span-8">
          <div role="tablist" aria-label="Statut des signalements" className="flex gap-1.5">
            {TABS.map((tab) => (
              <button
                key={tab.value}
                role="tab"
                aria-selected={status === tab.value}
                onClick={() => setStatus(tab.value)}
                className={cn(
                  'rounded-lg px-3 py-1.5 text-[12.5px] font-semibold transition',
                  status === tab.value ? 'bg-primary text-white' : 'text-fg-muted hover:bg-surface-2',
                )}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {isLoading && (
            <div className="panel flex items-center justify-center gap-2 px-6 py-14 text-[13px] text-fg-muted">
              <Loader2 className="h-4 w-4 animate-spin" /> Chargement des signalements…
            </div>
          )}

          {isError && (
            <div className="panel px-6 py-12 text-center">
              <AlertTriangle className="mx-auto h-8 w-8 text-danger" />
              <p className="mt-3 font-display text-[17px] font-bold text-fg">Impossible de charger la file</p>
              <p className="mt-1 text-[13px] text-fg-muted">{error instanceof Error ? error.message : 'Erreur inconnue'}</p>
              <Button className="mt-4" size="sm" variant="outline" onClick={() => void refetch()}>Réessayer</Button>
            </div>
          )}

          {reports && reports.length === 0 && (
            <div className="panel px-6 py-14 text-center">
              <CheckCircle2 className="mx-auto h-8 w-8 text-success" />
              <p className="mt-3 font-display text-[17px] font-bold text-fg">{status === 'ouverte' ? 'File vide' : 'Aucun signalement'}</p>
              <p className="mt-1 text-[13px] text-fg-muted">
                {status === 'ouverte' ? 'Aucun signalement en attente de traitement.' : 'Rien dans cette catégorie pour le moment.'}
              </p>
            </div>
          )}

          {reports?.map((report) => <ReportCard key={report.id} report={report} />)}
        </div>

        <aside className="space-y-4 lg:col-span-4">
          <section className="panel p-5">
            <p className="kicker">Décisions possibles</p>
            <ul className="mt-3 space-y-2 text-[12.5px] leading-relaxed text-fg-muted">
              <li><strong className="text-fg">Rejeter</strong> : le signalement n’est pas fondé, le contenu reste en ligne.</li>
              <li><strong className="text-fg">Clore</strong> : le signalement est fondé mais aucune action n’est nécessaire.</li>
              <li><strong className="text-fg">Masquer le fil</strong> : le fil disparaît de la Forge pour les membres.</li>
              <li><strong className="text-fg">Verrouiller</strong> : le fil reste lisible, mais plus personne ne peut répondre.</li>
            </ul>
            <p className="mt-3 text-[11.5px] text-fg-subtle">Le bannissement d’un membre n’est pas encore disponible dans l’API.</p>
          </section>

          <section className="panel p-5">
            <p className="kicker">Règles de la Forge</p>
            <ul className="mt-3 space-y-2 text-[12.5px] leading-relaxed text-fg-muted">
              <li className="flex gap-2">
                <MessageSquare className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" />
                L’entraide est récompensée seulement quand une réponse est acceptée, dans la limite des quotas.
              </li>
              <li className="flex gap-2">
                <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent" />
                Une solution acceptée dans la Forge ne valide pas une quête : seul le formateur valide.
              </li>
              <li className="flex gap-2">
                <UserX className="mt-0.5 h-3.5 w-3.5 shrink-0 text-danger" />
                L’auto-validation d’une solution est interdite.
              </li>
            </ul>
          </section>
        </aside>
      </div>
    </div>
  )
}

function ReportCard({ report }: { report: ModerationReport }) {
  const { toast } = useToast()
  const resolve = useResolveReport()
  const [note, setNote] = useState('')
  const [pending, setPending] = useState<string | null>(null)
  const open = report.status === 'ouverte'

  const decide = (key: keyof typeof DECISIONS) => {
    const { decision, action, done } = DECISIONS[key]
    setPending(key)
    resolve.mutate(
      { id: report.id, decision, action, note },
      {
        onSuccess: () => toast(done, { kind: 'success', description: 'Décision enregistrée dans le journal d’audit.' }),
        onError: (err) => toast('Décision non enregistrée', { kind: 'error', description: err instanceof Error ? err.message : 'Erreur inconnue' }),
        onSettled: () => setPending(null),
      },
    )
  }

  const busy = resolve.isPending

  return (
    <article className="panel p-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="danger" className="gap-1">
              <Flag className="h-3 w-3" /> {report.type === 'discussion' ? 'Discussion' : 'Réponse'}
            </Badge>
            {report.threadStatus && report.threadStatus !== 'ouverte' && <Badge variant="outline">Fil {report.threadStatus}</Badge>}
            <span className="text-[11.5px] text-fg-subtle">{formatRelative(report.createdAt)}</span>
          </div>
          <h3 className="mt-2 font-display text-[16.5px] font-bold text-fg">{report.threadTitle}</h3>
          <p className="mt-0.5 text-[12.5px] text-fg-muted">
            Motif : {report.reason} · signalé par {report.reporter}
          </p>
          {report.excerpt && (
            <blockquote className="mt-2 border-l-2 border-border pl-3 text-[12.5px] italic text-fg-muted">{report.excerpt}</blockquote>
          )}
        </div>
        <Link to={`/forge/${report.threadId}`} className="inline-flex items-center gap-1 text-[12px] font-semibold text-primary hover:underline">
          Voir le fil <ExternalLink className="h-3 w-3" />
        </Link>
      </div>

      {open && (
        <>
          <div className="mt-4 space-y-2">
            <Label htmlFor={`note-${report.id}`}>Note de modération (facultative)</Label>
            <Textarea
              id={`note-${report.id}`}
              rows={2}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Constats et justification de la décision"
            />
          </div>

          <div className="mt-3.5 flex flex-wrap justify-end gap-2">
            <Button size="sm" variant="ghost" disabled={busy} onClick={() => decide('rejeter')}>
              {pending === 'rejeter' ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <XCircle className="h-3.5 w-3.5" />} Rejeter
            </Button>
            <Button size="sm" variant="outline" disabled={busy} onClick={() => decide('clore')}>
              {pending === 'clore' ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <CheckCircle2 className="h-3.5 w-3.5" />} Clore
            </Button>
            <Button size="sm" variant="outline" disabled={busy} onClick={() => decide('verrouiller')}>
              {pending === 'verrouiller' ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Lock className="h-3.5 w-3.5" />} Verrouiller
            </Button>
            <Button size="sm" variant="danger" disabled={busy} onClick={() => decide('masquer')}>
              {pending === 'masquer' ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <ShieldX className="h-3.5 w-3.5" />} Masquer le fil
            </Button>
          </div>
        </>
      )}
    </article>
  )
}
