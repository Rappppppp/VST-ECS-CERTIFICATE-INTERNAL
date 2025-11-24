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
        // Clean brand: A–Z only, uppercase
        $brand = preg_replace('/[^A-Z]/', '', strtoupper($this->brand));

        // Generate a unique control number
        $controlNumber = $this->generateUniqueControlNumber($brand);

        $this->merge([
            'original_brand_name' => $this->brand,
            'brand' => $brand,
            'control_no' => $controlNumber,
        ]);
    }

    public function rules()
    {
        return [
            'brand' => ['required', 'string', 'max:50'],
            'control_no' => [
                'required',
                'string',
                'max:100',
            ],

        ];
    }

    // Helpers
    private function generateUniqueControlNumber(?string $brand): string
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
