<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class VerifyCertificateRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return true;
    }

    /**
     * Prepare the data for validation.
     */
    protected function prepareForValidation(): void
    {
        if ($this->has('company')) {
            // Lowercase first, then remove all non-a-z characters
            $cleanedCompany = preg_replace('/[^a-z]/', '', strtolower($this->company));

            // Merge the cleaned value back into the request
            $this->merge([
                'company' => $cleanedCompany,
            ]);
        }
    }


    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, \Illuminate\Contracts\Validation\ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'control_no' => ['required', 'string', 'max:150', 'exists:certificates,control_no'],
            'company' => ['required', 'string', 'max:150', 'exists:certificates,company_normalized'],
        ];
    }

    public function messages(): array
    {
        return [
            'control_no.exists' => 'Control number does not exist.',
            'company.exists' => 'Company name does not exist.',
        ];
    }
}
