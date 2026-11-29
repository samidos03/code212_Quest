<?php

declare(strict_types=1);

namespace Tests\Feature;

use App\Models\LearningPath;
use App\Models\LessonExercise;
use App\Models\PathStep;
use Database\Seeders\IaDataPathContent;
use Database\Seeders\LearningPathSeeder;
use Database\Seeders\QuestSeeder;
use Database\Seeders\TrackSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Laravel\Sanctum\Sanctum;
use PHPUnit\Framework\Attributes\Test;
use Tests\TestCase;

/**
 * Contenu seedé du parcours IA & Data Science : modules, chapitres, QCM et quêtes finales.
 */
class IaDataPathTest extends TestCase
{
    use RefreshDatabase;

    private LearningPath $path;

    protected function setUp(): void
    {
        parent::setUp();

        $this->seedLevels();
        $this->seed([TrackSeeder::class, QuestSeeder::class, LearningPathSeeder::class]);

        $this->path = LearningPath::query()->where('code', IaDataPathContent::PATH_CODE)->firstOrFail();
    }

    #[Test]
    public function le_parcours_a_trois_modules_de_trois_chapitres_avec_quete_finale(): void
    {
        $modules = $this->modules();

        $this->assertCount(3, $modules);
        $this->assertSame([3, 3, 3], $modules->map(fn (PathStep $m) => $m->lessons->count())->all());
        $this->assertSame(
            ['Q-IA-001', 'Q-IA-002', 'Q-IA-003'],
            $modules->map(fn (PathStep $m) => $m->quest?->code)->all()
        );
    }

    #[Test]
    public function chaque_qcm_a_un_pool_de_trois_questions_valides(): void
    {
        $exercises = $this->qcms();

        $this->assertCount(9, $exercises);

        foreach ($exercises as $exercise) {
            $pool = $exercise->validation_rules['pool'] ?? [];
            $this->assertCount(3, $pool, $exercise->title);
            $this->assertCount(3, array_unique(array_column($pool, 'id')), $exercise->title);

            foreach ($pool as $question) {
                $this->assertCount(4, $question['options'], $exercise->title.' / '.$question['id']);
                $this->assertContains($question['correct'], array_column($question['options'], 'id'));
                $this->assertNotSame('', trim((string) $question['explanation']));
            }
        }
    }

    #[Test]
    public function le_seeder_est_idempotent(): void
    {
        $this->seed(LearningPathSeeder::class);

        $this->assertCount(3, $this->modules());
        $this->assertCount(9, $this->qcms());
    }

    #[Test]
    public function l_api_sert_le_premier_module_sans_divulguer_les_reponses(): void
    {
        Sanctum::actingAs($this->makeUser(['track_code' => 'codeur']), ['read', 'write']);
        $this->postJson("/api/v1/paths/{$this->path->id}/enroll")->assertSuccessful();

        $module1 = $this->modules()->first();
        $payload = $this->getJson("/api/v1/paths/{$this->path->id}/modules/{$module1->id}")->assertOk()->json('data');

        $this->assertCount(3, $payload['lecons']);
        $json = json_encode($payload);
        $this->assertStringNotContainsString('"correct"', $json);
        $this->assertStringNotContainsString('explanation', $json);
    }

    /**
     * @return \Illuminate\Support\Collection<int, PathStep>
     */
    private function modules()
    {
        return PathStep::query()
            ->where('learning_path_id', $this->path->getKey())
            ->orderBy('order_index')
            ->with(['lessons', 'quest'])
            ->get();
    }

    /**
     * @return \Illuminate\Support\Collection<int, LessonExercise>
     */
    private function qcms()
    {
        return LessonExercise::query()
            ->where('validation_type', 'qcm')
            ->whereHas('lesson.step', fn ($q) => $q->where('learning_path_id', $this->path->getKey()))
            ->get();
    }
}
