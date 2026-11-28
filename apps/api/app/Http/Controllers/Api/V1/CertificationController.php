<?php

declare(strict_types=1);

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Models\LearningPathEnrollment;
use App\Services\ModuleProgressionService;
use App\Support\ApiResponse;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

/**
 * Certifications de l'apprenant.
 *
 * Il n'existe pas encore de table dediee : une certification correspond a un
 * parcours suivi. Elle est "obtenue" quand tous les modules sont termines,
 * sinon "en_cours" avec la progression du parcours. Le format suit le type
 * `Certification` du frontend.
 */
class CertificationController extends Controller
{
    public function __construct(private readonly ModuleProgressionService $progression)
    {
    }

    public function index(Request $request): JsonResponse
    {
        $user = $request->user();

        $certifications = LearningPathEnrollment::query()
            ->with('learningPath.steps')
            ->where('user_id', $user->getKey())
            ->orderBy('id')
            ->get()
            ->filter(static fn (LearningPathEnrollment $e): bool => $e->learningPath !== null)
            ->map(function (LearningPathEnrollment $enrollment) use ($user): array {
                $path = $enrollment->learningPath;
                $progress = $this->progression->pathProgress($user, $path);
                $percent = (float) $progress['progression_pourcentage'];
                $obtained = $enrollment->isCompleted()
                    || ($progress['modules_total'] > 0 && $progress['modules_termines'] >= $progress['modules_total']);
                $issuedAt = $enrollment->completed_at ?? $enrollment->enrolled_at ?? $enrollment->created_at;

                return [
                    'id' => $enrollment->getKey(),
                    'code' => sprintf('C212-%s-%s-%04d', $path->code, $issuedAt?->format('Y') ?? date('Y'), $enrollment->getKey()),
                    'title' => $path->title,
                    'issuer' => 'CODE212',
                    'track' => $path->track_code ?? 'codeur',
                    'issuedAt' => $issuedAt?->toIso8601String(),
                    'status' => $obtained ? 'obtenue' : 'en_cours',
                    'progress' => $obtained ? 100 : (int) round($percent),
                    'criteria' => $path->steps->pluck('title')->map(static fn ($t): string => 'Module valide : '.$t)->values()->all(),
                    'skills' => [],
                    'signed' => false,
                ];
            })
            ->values()
            ->all();

        return ApiResponse::data($certifications);
    }
}
