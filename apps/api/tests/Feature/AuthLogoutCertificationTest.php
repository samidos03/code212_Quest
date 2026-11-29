<?php

declare(strict_types=1);

namespace Tests\Feature;

use App\Models\LearningPath;
use App\Models\LearningPathEnrollment;
use App\Models\PathStep;
use Laravel\Sanctum\PersonalAccessToken;
use Laravel\Sanctum\Sanctum;
use PHPUnit\Framework\Attributes\Test;
use Tests\TestCase;
use Illuminate\Foundation\Testing\RefreshDatabase;

class AuthLogoutCertificationTest extends TestCase
{
    use RefreshDatabase;

    #[Test]
    public function logout_revoque_le_jeton_courant(): void
    {
        $user = $this->makeUser();
        $plain = $user->createToken('front-web', ['read', 'write'])->plainTextToken;

        $this->withToken($plain)->postJson('/api/v1/auth/logout')
            ->assertOk()
            ->assertJsonPath('data.deconnecte', true);

        $this->assertSame(0, PersonalAccessToken::query()->count());

        // Le meme jeton ne doit plus ouvrir de session.
        $this->app['auth']->forgetGuards();
        $this->withToken($plain)->getJson('/api/v1/me')->assertUnauthorized();
    }

    #[Test]
    public function certifications_liste_les_parcours_suivis(): void
    {
        $this->seed(\Database\Seeders\TrackSeeder::class);
        $user = $this->makeUser();

        $path = LearningPath::create([
            'code' => 'P-CERT', 'title' => 'Parcours certifiant', 'description' => 'x',
            'track_code' => 'codeur', 'level_no_from' => 1, 'level_no_to' => 2,
            'xp_bonus' => 0, 'germes_bonus' => 0, 'position' => 1, 'published' => true,
        ]);
        PathStep::create(['learning_path_id' => $path->id, 'order_index' => 1, 'title' => 'Module A', 'description' => 'a']);

        LearningPathEnrollment::create([
            'user_id' => $user->id, 'learning_path_id' => $path->id,
            'status' => 'termine', 'enrolled_at' => now()->subDays(3), 'completed_at' => now(),
        ]);

        Sanctum::actingAs($user, ['read', 'write']);

        $this->getJson('/api/v1/certifications')
            ->assertOk()
            ->assertJsonCount(1, 'data')
            ->assertJsonPath('data.0.title', 'Parcours certifiant')
            ->assertJsonPath('data.0.status', 'obtenue')
            ->assertJsonPath('data.0.progress', 100)
            ->assertJsonPath('data.0.criteria.0', 'Module valide : Module A');
    }

    #[Test]
    public function certifications_exige_une_authentification(): void
    {
        $this->getJson('/api/v1/certifications')->assertUnauthorized();
    }
}
