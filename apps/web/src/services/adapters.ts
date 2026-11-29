/**
 * Adaptation des réponses Laravel (`{ data: ... }`, champs en français) vers
 * les types du frontend, pour les écrans hors parcours, quêtes et Forge.
 *
 * Règle : un champ absent du contrat Laravel reçoit une valeur neutre (0, liste
 * vide) plutôt qu'une valeur inventée, afin que les états vides restent vrais.
 */
import type {
  AdminOverview,
  Badge,
  BadgeRarity,
  Challenge,
  ChallengeStatus,
  DashboardData,
  LeaderboardEntry,
  LedgerEntry,
  LevelConfig,
  Mission,
  QuestDifficulty,
  Reward,
  RewardCategory,
  RewardOrder,
  Track,
  TrackCode,
  UserProfile,
  UserRole,
  XpRule,
} from '@/types'
import { tracks as trackMetadata } from './mock/db'

type Raw = Record<string, any>

export function unwrap<T = any>(payload: unknown): T {
  return (payload && typeof payload === 'object' && !Array.isArray(payload) && 'data' in payload
    ? (payload as { data: unknown }).data
    : payload) as T
}

/** Liste attendue : lève une erreur explicite si le contrat ne correspond pas. */
export function unwrapList(payload: unknown, endpoint: string): Raw[] {
  const value = unwrap(payload)
  if (!Array.isArray(value)) throw new Error(`Réponse inattendue de l’API pour ${endpoint}.`)
  return value
}

const trackCodes: TrackCode[] = ['codeur', 'aidant', 'batisseur', 'explorateur']
const asTrack = (value: unknown): TrackCode => (trackCodes.includes(value as TrackCode) ? (value as TrackCode) : 'codeur')
const num = (value: unknown, fallback = 0) => (Number.isFinite(Number(value)) ? Number(value) : fallback)
const str = (value: unknown, fallback = '') => (value === null || value === undefined ? fallback : String(value))

/* ------------------------------------------------------------- profil */

export function adaptLevel(raw: Raw): LevelConfig {
  const req = raw.prerequis?.pre_requis ?? raw.prerequis ?? []
  const ben = raw.avantages?.avantages ?? raw.avantages ?? []
  return {
    level: num(raw.niveau ?? raw.level, 1),
    title: str(raw.titre ?? raw.title),
    xpThreshold: num(raw.seuil_xp ?? raw.xpThreshold),
    requirements: Array.isArray(req) ? req.map(String) : [],
    benefits: Array.isArray(ben) ? ben.map(String) : [],
  }
}

export function adaptProfile(raw: Raw, progression?: Raw): UserProfile {
  const fullName = str(raw.nom).trim()
  const parts = fullName.split(/\s+/).filter(Boolean)
  const roles = (Array.isArray(raw.roles) ? raw.roles : [])
    .map((role: Raw | string) => (typeof role === 'string' ? role : role.code))
    .filter(Boolean) as UserRole[]
  const xp = num(progression?.xp_total ?? raw.xp)
  const floor = num(progression?.xp_threshold)
  const toNext = num(progression?.xp_to_next_level)
  return {
    id: num(raw.id),
    firstName: parts[0] ?? '',
    lastName: parts.slice(1).join(' '),
    displayName: fullName,
    pseudonym: str(raw.pseudonyme, parts[0] ?? ''),
    email: str(raw.email),
    studentCode: str(raw.matricule),
    program: str(raw.filiere),
    cohort: str(raw.promotion),
    roles,
    level: num(progression?.level_no ?? raw.niveau, 1),
    levelTitle: str(progression?.level_title),
    xp,
    xpToNextLevel: toNext,
    levelFloor: floor,
    levelCeiling: xp + toNext,
    germs: num(raw.germes),
    streakDays: 0,
    bestStreak: 0,
    questsCompleted: 0,
    questsInProgress: 0,
    badgesEarned: 0,
    trackPoints: { codeur: 0, aidant: 0, batisseur: 0, explorateur: 0 },
    dominantTrack: asTrack(raw.voie),
    competitionOptIn: Boolean(raw.consentement?.mode_competition),
    pseudonymized: Boolean(raw.consentement?.anonymise_classement),
    weeklyGoalXp: 0,
    weeklyXp: 0,
    joinedAt: str(raw.cree_le, new Date().toISOString()),
  }
}

/* ------------------------------------------------------- progression */

export function adaptTrack(raw: Raw): Track {
  const code = asTrack(raw.code)
  const meta = trackMetadata.find((t) => t.code === code)
  const points = num(raw.points)
  return {
    code,
    name: str(raw.nom ?? raw.name, meta?.name ?? code),
    description: str(raw.description, meta?.description ?? ''),
    icon: meta?.icon ?? '•',
    color: str(raw.couleur ?? raw.color, meta?.color ?? '#6701e6'),
    points,
    // Les rangs de voie ne sont pas encore exposés par Laravel.
    rank: { rank: 1, code: `${code}-r1`, label: 'Rang 1', threshold: 0 },
    nextRank: null,
    questIds: [],
  }
}

export function adaptLedgerEntry(raw: Raw): LedgerEntry {
  return {
    id: num(raw.id),
    xpDelta: num(raw.xp),
    trackType: raw.voie ? asTrack(raw.voie) : null,
    sourceEvent: str(raw.evenement),
    referenceId: str(raw.reference),
    label: str(raw.justification ?? raw.evenement),
    createdAt: str(raw.date),
    ruleVersion: num(raw.version_bareme, 1),
  }
}

export function adaptLeaderboardEntry(raw: Raw, currentUserId?: number): LeaderboardEntry {
  const pseudonym = str(raw.pseudonyme, 'Participant')
  return {
    rank: num(raw.rang),
    userId: num(raw.user_id),
    displayName: pseudonym,
    pseudonym,
    program: '',
    level: num(raw.niveau, 1),
    xp: num(raw.xp),
    weeklyXp: 0,
    questsCompleted: 0,
    streakDays: 0,
    isCurrentUser: currentUserId !== undefined && num(raw.user_id) === currentUserId,
    trend: 'same',
  }
}

const rarityMap: Record<string, BadgeRarity> = {
  commune: 'commun', commun: 'commun', common: 'commun',
  rare: 'rare',
  epic: 'epique', epique: 'epique',
  legendaire: 'legendaire', legendary: 'legendaire',
}

export function adaptBadges(payload: unknown): Badge[] {
  const data = unwrap<Raw>(payload)
  const catalogue: Raw[] = Array.isArray(data) ? data : Array.isArray(data?.catalogue) ? data.catalogue : []
  const mine: Raw[] = Array.isArray(data?.mes_badges) ? data.mes_badges : []
  if (!Array.isArray(data) && !Array.isArray(data?.catalogue)) throw new Error('Réponse inattendue de l’API pour /badges.')
  return catalogue.map((raw) => {
    const issued = mine.find((b) => b.code === raw.code)
    const target = num(raw.criteres?.count, 1)
    return {
      code: str(raw.code),
      name: str(raw.nom),
      description: str(raw.description),
      track: asTrack(raw.voie),
      rarity: rarityMap[str(raw.rarete)] ?? 'commun',
      icon: str(raw.nom, '★').charAt(0).toUpperCase(),
      imageUrl: raw.image ?? undefined,
      xp: 0,
      rule: str(raw.description),
      earned: Boolean(issued ?? raw.delivre),
      earnedAt: issued?.obtenu_le ?? undefined,
      progress: issued || raw.delivre ? target : 0,
      target,
      evidence: issued?.preuve ?? undefined,
    }
  })
}

export function adaptMission(raw: Raw): Mission {
  const claimed = Boolean(raw.revendiquee)
  return {
    id: num(raw.id),
    title: str(raw.titre),
    description: str(raw.description),
    period: (raw.type === 'mensuelle' ? 'mensuel' : 'hebdomadaire') as Mission['period'],
    target: 1,
    progress: claimed ? 1 : 0,
    xpReward: num(raw.xp),
    germsReward: num(raw.germes),
    claimed,
    expiresAt: str(raw.fin_le),
    icon: '◎',
  }
}

const challengeStatusMap: Record<string, ChallengeStatus> = {
  a_venir: 'a_venir', ouverte: 'en_cours', en_cours: 'en_cours', closee: 'termine', archivee: 'termine', termine: 'termine',
}

export function adaptChallenge(raw: Raw): Challenge {
  const rules = Array.isArray(raw.regles) ? raw.regles.map(String) : raw.regles ? [String(raw.regles)] : []
  return {
    id: num(raw.id),
    slug: str(raw.code),
    title: str(raw.titre),
    description: str(raw.description),
    category: str(raw.voie),
    mode: (['solo', 'equipe', 'duel'].includes(raw.mode) ? raw.mode : 'solo') as Challenge['mode'],
    status: challengeStatusMap[str(raw.statut)] ?? 'a_venir',
    difficulty: (str(raw.difficulte, 'debutant') as QuestDifficulty),
    xpReward: num(raw.xp),
    startsAt: str(raw.debut_le),
    endsAt: str(raw.fin_le),
    participants: num(raw.participants),
    maxParticipants: 0,
    joined: Boolean(raw.inscrit ?? raw.joined),
    progress: 0,
    rules,
    track: asTrack(raw.voie),
  }
}

const rewardCategoryMap: Record<string, RewardCategory> = {
  accessoires: 'materiel', vetements: 'materiel', papeterie: 'materiel', restauration: 'avantage',
  numerique: 'cosmetique', services: 'avantage', certification: 'mentorat', solidarite: 'avantage',
}

export function adaptReward(raw: Raw): Reward {
  const name = str(raw.nom)
  return {
    id: num(raw.id),
    name,
    description: str(raw.description),
    category: rewardCategoryMap[str(raw.categorie)] ?? 'avantage',
    cost: num(raw.cout),
    // `stock: null` signifie stock illimité côté Laravel.
    stock: raw.disponible === false ? 0 : raw.stock === null || raw.stock === undefined ? 99 : num(raw.stock),
    icon: name.charAt(0).toUpperCase() || '★',
    gradient: 'violet',
    limited: raw.stock !== null && raw.stock !== undefined,
  }
}

/* ------------------------------------------------------------- tableau de bord */

export function adaptDashboard(parts: {
  dashboard: Raw
  me: Raw
  levels: LevelConfig[]
  missions: Mission[]
  leaderboard: LeaderboardEntry[]
  tracks: Track[]
}): DashboardData {
  const { dashboard, me, levels, missions, leaderboard, tracks } = parts
  const progression = dashboard.progression ?? {}
  const profile = adaptProfile(me, progression)
  profile.questsCompleted = num(dashboard.quetes?.terminees)
  profile.questsInProgress = num(dashboard.quetes?.inscrites) - profile.questsCompleted
  profile.badgesEarned = num(dashboard.badges?.total)
  profile.germs = num(dashboard.boutique?.germes, profile.germs)
  const level = levels.find((l) => l.level === profile.level) ?? {
    level: profile.level, title: profile.levelTitle, xpThreshold: profile.levelFloor, requirements: [], benefits: [],
  }
  const nextLevel = levels.find((l) => l.level === profile.level + 1) ?? null
  const recent: Raw[] = Array.isArray(dashboard.badges?.recents) ? dashboard.badges.recents : []
  return {
    profile,
    level,
    nextLevel,
    weeklyActivity: [],
    recentBadges: recent.map((b) => ({
      code: str(b.code), name: str(b.nom), description: '', track: asTrack(b.voie), rarity: rarityMap[str(b.rarete)] ?? 'commun',
      icon: str(b.nom, '★').charAt(0).toUpperCase(), xp: 0, rule: '', earned: true, earnedAt: b.obtenu_le, progress: 1, target: 1,
    })),
    // Les quêtes en cours sont rendues par `QuestRow` : sans le détail complet, on laisse l'état vide.
    activeQuests: [],
    recommendedQuests: [],
    leaderboardPreview: leaderboard.slice(0, 5).map((e) => ({ ...e, isCurrentUser: e.userId === profile.id })),
    trackSnapshot: tracks,
    nextMissions: missions.filter((m) => !m.claimed),
    streakDays: [],
  }
}

/* ------------------------------------------------------------- administration */

export function adaptAdminOverview(raw: Raw, pendingSubmissions: AdminOverview['pendingSubmissions']): AdminOverview {
  const users = raw.utilisateurs ?? {}
  const quests = raw.quetes ?? {}
  const series: Raw[] = Array.isArray(raw.serie_journaliere) ? raw.serie_journaliere : []
  const top: Raw[] = Array.isArray(raw.top_quetes) ? raw.top_quetes : []
  const completion = num(quests.inscriptions) > 0 ? Math.round((num(quests.terminees) / num(quests.inscriptions)) * 100) : 0
  return {
    kpis: {
      students: num(users.par_role?.student ?? users.total),
      studentsDelta: 0,
      activeQuests: num(quests.publiees),
      questsDelta: 0,
      completionRate: completion,
      completionDelta: 0,
      xpDistributed: num(raw.xp?.attribue_total),
      xpDelta: 0,
      pendingSubmissions: num(raw.soumissions?.en_attente ?? quests.soumissions_en_attente),
      moderationQueue: num(raw.forge?.signalements_ouverts),
      avgSessionMinutes: 0,
    },
    engagement: series.map((d) => {
      const date = new Date(str(d.date))
      return {
        day: str(d.date),
        active: 0,
        completed: num(d.xp),
        label: Number.isNaN(date.getTime()) ? str(d.date) : date.toLocaleDateString('fr-FR', { weekday: 'short' }),
      }
    }),
    topQuests: top.map((q) => ({ id: num(q.id), title: str(q.titre), participants: num(q.inscriptions), completionRate: 0, xp: 0 })),
    trackDistribution: [],
    pendingSubmissions,
    recentOrders: [],
    moderationQueue: [],
  }
}

const ruleCategory = (event: string): XpRule['category'] => {
  if (event.startsWith('quest') || event.startsWith('submission')) return 'quetes'
  if (event.startsWith('forge') || event.startsWith('mission')) return 'communaute'
  if (event.startsWith('libki') || event.startsWith('daily')) return 'presence'
  if (event.startsWith('penalty') || event.startsWith('sanction')) return 'penalite'
  return 'evenement'
}

export function adaptXpRule(raw: Raw): XpRule {
  return {
    id: num(raw.id),
    code: str(raw.code),
    label: str(raw.nom),
    description: str(raw.description),
    xp: num(raw.xp),
    dailyCap: num(raw.plafond_journalier),
    track: raw.voie ? asTrack(raw.voie) : null,
    active: Boolean(raw.actif),
    version: num(raw.version, 1),
    category: ruleCategory(str(raw.evenement)),
  }
}

const orderStatusMap: Record<string, RewardOrder['status']> = {
  en_attente: 'en_attente', pending: 'en_attente',
  approuvee: 'approuvee', approved: 'approuvee',
  livree: 'livree', delivered: 'livree',
  refusee: 'refusee', rejected: 'refusee', rejetee: 'refusee',
}

export function adaptOrder(raw: Raw): RewardOrder {
  const lines: Raw[] = Array.isArray(raw.lignes) ? raw.lignes : []
  return {
    id: num(raw.id),
    userId: num(raw.user_id ?? raw.utilisateur?.id),
    userName: str(raw.utilisateur?.pseudonyme ?? raw.utilisateur?.nom, 'Apprenant'),
    rewardId: num(lines[0]?.recompense_id),
    rewardName: str(lines[0]?.nom, str(raw.reference, 'Commande')),
    quantity: lines.reduce((sum, l) => sum + num(l.quantite), 0) || num(raw.articles, 1),
    total: num(raw.total),
    status: orderStatusMap[str(raw.statut)] ?? 'en_attente',
    createdAt: str(raw.cree_le),
  }
}

export function adaptAdminStudent(raw: Raw) {
  return {
    id: num(raw.id),
    name: str(raw.nom),
    pseudonym: str(raw.pseudonyme),
    email: str(raw.email),
    program: str(raw.filiere),
    xp: num(raw.xp),
    level: num(raw.niveau, 1),
    quests: 0,
    status: raw.derniere_connexion ? 'Actif' : 'En attente',
    joinedAt: str(raw.cree_le),
  }
}
