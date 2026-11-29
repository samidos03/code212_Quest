<?php

declare(strict_types=1);

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

/**
 * @mixin \App\Models\Mission
 */
class MissionResource extends JsonResource
{
    /** @var array{progression: int, cible: int, revendiquee: bool}|null */
    private ?array $progress = null;

    /**
     * @param  array{progression: int, cible: int, revendiquee: bool}|null  $progress
     */
    public function withProgress(?array $progress): static
    {
        $this->progress = $progress;

        return $this;
    }

    /**
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'code' => $this->code,
            'titre' => $this->title,
            'description' => $this->description,
            'voie' => $this->track_code,
            'type' => $this->kind?->value,
            'type_libelle' => $this->kind?->label(),
            'xp' => (int) $this->xp_reward,
            'germes' => (int) $this->germes_reward,
            'criteres' => $this->criteria,
            'debut_le' => $this->starts_at?->toIso8601String(),
            'fin_le' => $this->ends_at?->toIso8601String(),
            'actif' => (bool) $this->active,
            'revendiquee' => (bool) ($this->progress['revendiquee'] ?? false),
            'progression' => (int) ($this->progress['progression'] ?? 0),
            'cible' => (int) ($this->progress['cible'] ?? 1),
        ];
    }
}
