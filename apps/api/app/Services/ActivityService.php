<?php

declare(strict_types=1);

namespace App\Services;

use App\Models\User;
use App\Models\XpLedgerEntry;
use Illuminate\Support\Carbon;
use Illuminate\Support\Collection;

/**
 * Activite d'un apprenant, calculee depuis le journal d'XP.
 *
 * Un « jour actif » est un jour ou l'apprenant a gagne au moins 1 XP.
 * Aucune colonne supplementaire : le journal reste la seule source de verite.
 */
final class ActivityService
{
    private const JOURS = ['Dim', 'Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam'];

    /**
     * Jours actifs (Y-m-d), du plus recent au plus ancien.
     *
     * @return Collection<int, string>
     */
    public function activeDays(User $user): Collection
    {
        return XpLedgerEntry::query()
            ->where('user_id', $user->getKey())
            ->where('xp_delta', '>', 0)
            ->pluck('created_at')
            ->filter()
            ->map(static fn ($date): string => Carbon::parse($date)->toDateString())
            ->unique()
            ->sortDesc()
            ->values();
    }

    /**
     * Serie en cours et meilleure serie, en jours consecutifs.
     *
     * La serie reste active tant que la journee n'est pas finie : si
     * l'apprenant etait actif hier mais pas encore aujourd'hui, elle compte.
     *
     * @return array{actuelle: int, record: int, jours: list<string>}
     */
    public function streak(User $user): array
    {
        $days = $this->activeDays($user);

        if ($days->isEmpty()) {
            return ['actuelle' => 0, 'record' => 0, 'jours' => []];
        }

        $set = array_flip($days->all());
        $today = Carbon::today();

        $start = isset($set[$today->toDateString()]) ? $today->copy() : $today->copy()->subDay();
        $current = 0;
        $currentDays = [];
        for ($day = $start; isset($set[$day->toDateString()]); $day = $day->copy()->subDay()) {
            $current++;
            $currentDays[] = $day->toDateString();
        }

        $best = 0;
        $run = 0;
        $previous = null;
        foreach ($days->reverse() as $date) {
            $day = Carbon::parse($date);
            $run = ($previous !== null && $previous->copy()->addDay()->isSameDay($day)) ? $run + 1 : 1;
            $best = max($best, $run);
            $previous = $day;
        }

        return ['actuelle' => $current, 'record' => max($best, $current), 'jours' => $currentDays];
    }

    /**
     * XP des 7 derniers jours (aujourd'hui inclus), jour par jour, et total
     * des 7 jours precedents pour la tendance.
     *
     * @return array{xp: int, xp_precedent: int, jours: list<array{date: string, jour: string, xp: int}>}
     */
    public function lastSevenDays(User $user): array
    {
        $today = Carbon::today();
        $from = $today->copy()->subDays(6);
        $previousFrom = $from->copy()->subDays(7);

        $entries = XpLedgerEntry::query()
            ->where('user_id', $user->getKey())
            ->where('created_at', '>=', $previousFrom)
            ->get(['xp_delta', 'created_at']);

        $byDay = [];
        $previous = 0;
        foreach ($entries as $entry) {
            if ($entry->created_at === null) {
                continue;
            }
            if ($entry->created_at->lt($from)) {
                $previous += (int) $entry->xp_delta;
                continue;
            }
            $key = $entry->created_at->toDateString();
            $byDay[$key] = ($byDay[$key] ?? 0) + (int) $entry->xp_delta;
        }

        $jours = [];
        for ($day = $from->copy(); $day->lte($today); $day = $day->copy()->addDay()) {
            $key = $day->toDateString();
            $jours[] = [
                'date' => $key,
                'jour' => self::JOURS[$day->dayOfWeek],
                'xp' => max(0, $byDay[$key] ?? 0),
            ];
        }

        return [
            'xp' => (int) array_sum(array_column($jours, 'xp')),
            'xp_precedent' => max(0, $previous),
            'jours' => $jours,
        ];
    }
}
