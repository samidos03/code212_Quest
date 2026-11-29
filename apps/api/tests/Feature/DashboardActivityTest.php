<?php

declare(strict_types=1);

namespace Tests\Feature;

use App\Models\Mission;
use App\Services\XpLedgerService;
use App\Support\XpSource;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Carbon;
use Laravel\Sanctum\Sanctum;
use PHPUnit\Framework\Attributes\Test;
use Tests\TestCase;

/**
 * Tableau de bord apprenant : serie, XP sur 7 jours, missions et top du mois.
 */
class DashboardActivityTest extends TestCase
{
    use RefreshDatabase;

    private XpLedgerService $ledger;

    protected function setUp(): void
    {
        parent::setUp();

        $this->seedLevels();
        $this->seedXpRule(XpSource::QUEST_STEP_APPROVED, 40);
        $this->ledger = app(XpLedgerService::class);
    }

    protected function tearDown(): void
    {
        Carbon::setTestNow();
        parent::tearDown();
    }

    private function earnOn(string $date, int $xp, int $reference, $user): void
    {
        Carbon::setTestNow(Carbon::parse($date.' 10:00:00'));
        $this->ledger->record($user, XpSource::QUEST_STEP_APPROVED, $reference, $xp, null, null, null, true);
    }

    #[Test]
    public function la_serie_et_les_xp_de_la_semaine_viennent_du_journal(): void
    {
        $user = $this->makeUser(['competition_opt_in' => true, 'pseudonym' => 'Alpha']);

        // Ancienne serie de 4 jours, puis une pause, puis 3 jours jusqu'a hier.
        foreach (['2026-11-01', '2026-11-02', '2026-11-03', '2026-11-04'] as $i => $day) {
            $this->earnOn($day, 10, 100 + $i, $user);
        }
        $this->earnOn('2026-11-18', 30, 200, $user); // semaine precedente
        $this->earnOn('2026-11-26', 40, 300, $user);
        $this->earnOn('2026-11-27', 50, 301, $user);
        $this->earnOn('2026-11-28', 60, 302, $user);

        Carbon::setTestNow(Carbon::parse('2026-11-29 09:00:00'));
        Sanctum::actingAs($user, ['read', 'write']);

        $response = $this->getJson('/api/v1/dashboard')->assertOk();

        // Pas encore actif aujourd'hui : la serie d'hier compte toujours.
        $response->assertJsonPath('data.serie.actuelle', 3);
        $response->assertJsonPath('data.serie.record', 4);
        $response->assertJsonPath('data.semaine.xp', 150);
        $response->assertJsonPath('data.semaine.xp_precedent', 30);
        $response->assertJsonCount(7, 'data.semaine.jours');
        $response->assertJsonPath('data.semaine.jours.6.date', '2026-11-29');
        $response->assertJsonPath('data.semaine.jours.6.jour', 'Dim');
        $response->assertJsonPath('data.semaine.jours.5.xp', 60);

        // Top du mois : seules les XP de novembre comptent.
        $response->assertJsonPath('data.classement.top_mois.0.pseudonyme', 'Alpha');
        $response->assertJsonPath('data.classement.top_mois.0.xp', 220);
    }

    #[Test]
    public function la_serie_tombe_a_zero_apres_un_jour_sans_activite(): void
    {
        $user = $this->makeUser();
        $this->earnOn('2026-11-26', 40, 1, $user);

        Carbon::setTestNow(Carbon::parse('2026-11-29 09:00:00'));
        Sanctum::actingAs($user, ['read']);

        $this->getJson('/api/v1/dashboard')
            ->assertOk()
            ->assertJsonPath('data.serie.actuelle', 0)
            ->assertJsonPath('data.serie.record', 1);
    }

    #[Test]
    public function les_missions_exposent_progression_cible_et_revendication(): void
    {
        $user = $this->makeUser();
        $streak = Mission::query()->create([
            'code' => 'M-SERIE', 'title' => 'Serie', 'kind' => 'unique', 'xp_reward' => 0, 'germes_reward' => 0,
            'criteria' => ['min_streak_days' => 7], 'active' => true, 'position' => 1,
        ]);
        $free = Mission::query()->create([
            'code' => 'M-LIBRE', 'title' => 'Libre', 'kind' => 'hebdomadaire', 'xp_reward' => 0, 'germes_reward' => 0,
            'criteria' => [], 'active' => true, 'position' => 2,
        ]);

        $this->earnOn('2026-11-28', 40, 1, $user);
        $this->earnOn('2026-11-29', 40, 2, $user);
        Sanctum::actingAs($user, ['read', 'write']);

        $this->getJson('/api/v1/missions')
            ->assertOk()
            ->assertJsonPath('data.0.code', 'M-SERIE')
            ->assertJsonPath('data.0.progression', 2)
            ->assertJsonPath('data.0.cible', 7)
            ->assertJsonPath('data.0.revendiquee', false)
            ->assertJsonPath('data.1.progression', 1)
            ->assertJsonPath('data.1.cible', 1);

        // La serie de 7 jours n'est pas atteinte : la revendication est refusee.
        $this->postJson("/api/v1/missions/{$streak->id}/claim")->assertStatus(422);

        $this->postJson("/api/v1/missions/{$free->id}/claim")->assertCreated();

        $this->getJson('/api/v1/missions')->assertJsonPath('data.1.revendiquee', true);

        // Le tableau de bord ne montre que les missions encore a revendiquer.
        $this->getJson('/api/v1/dashboard')
            ->assertJsonCount(1, 'data.missions')
            ->assertJsonPath('data.missions.0.code', 'M-SERIE')
            ->assertJsonPath('data.missions.0.cible', 7);
    }

    #[Test]
    public function le_classement_filtre_par_periode(): void
    {
        $alpha = $this->makeUser(['competition_opt_in' => true, 'pseudonym' => 'Alpha']);
        $beta = $this->makeUser(['competition_opt_in' => true, 'pseudonym' => 'Beta']);

        $this->earnOn('2026-10-10', 500, 1, $alpha); // mois dernier
        $this->earnOn('2026-11-20', 100, 2, $beta);
        $this->earnOn('2026-11-21', 50, 3, $alpha);

        Carbon::setTestNow(Carbon::parse('2026-11-29 09:00:00'));
        Sanctum::actingAs($alpha, ['read']);

        $this->getJson('/api/v1/leaderboards?period=mois')
            ->assertOk()
            ->assertJsonCount(2, 'data')
            ->assertJsonPath('data.0.pseudonyme', 'Beta')
            ->assertJsonPath('data.1.xp', 50)
            ->assertJsonPath('meta.periode', 'mois');

        $this->getJson('/api/v1/leaderboards?period=all_time')
            ->assertJsonPath('data.0.pseudonyme', 'Alpha')
            ->assertJsonPath('data.0.xp', 550);
    }
}
