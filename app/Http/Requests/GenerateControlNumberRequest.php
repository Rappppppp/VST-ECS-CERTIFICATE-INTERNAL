<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use App\Models\Certificate;
use App\Models\ControlNumber;
use Str;

class GenerateControlNumberRequest extends FormRequest
{
    protected function prepareForValidation()
    {
        // Generate a unique control number
        $controlNumber = $this->generateUniqueControlNumber();

        $this->merge([
            'control_no' => $controlNumber,
        ]);
    }

    public function rules()
    {
        return [
            'brand_id' => ['required', 'integer', 'max:50', 'exists:brands,id'],
            'control_no' => [
                'required',
                'string',
                'max:100',
            ],
        ];
    }

    // Helpers
    private function generateUniqueControlNumber(): string
    {
        while (true) {
            $random = date('mdy') . strtoupper(Str::random(10)) . $this->randomDigits(6);

            if (
                !Certificate::where('control_no', $random)->exists() &&
                !ControlNumber::where('control_no', $random)->exists()
            ) {
                return $random;
            }
        }
    }

    private function randomDigits(int $len): string
    {
        return collect(range(1, $len))
            ->map(fn() => rand(0, 9))
            ->implode('');
    }
}
