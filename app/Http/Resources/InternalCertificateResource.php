<?php

namespace App\Http\Resources;

use Carbon\Carbon;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class InternalCertificateResource extends JsonResource
{
    /**
     * Transform the resource into an array.
     *
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        // return parent::toArray($request);
        return [
            'id' => $this->id,
            'brand' => $this->brand ?? null,
            'company' => $this->company,
            'control_no' => $this->control_no,
            'date_issued' => Carbon::parse($this->date_issued)->format('F j, Y'),
            'date_expiry' => Carbon::parse($this->date_expiry)->format('F j, Y'),
            'created_at' => Carbon::parse($this->created_at)->format('F j, Y'),
            'filename' => $this->filename,
            'password' => $this->password,

            'is_expired' => (bool) Carbon::parse($this->date_expiry)->isPast(),
        ];
    }
}
