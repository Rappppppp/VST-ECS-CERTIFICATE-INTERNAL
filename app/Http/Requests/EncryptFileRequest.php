<?php

namespace App\Http\Requests;

use App\Models\ControlNumber;
use Illuminate\Foundation\Http\FormRequest;

use Illuminate\Validation\Rule;

class EncryptFileRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return true;
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, \Illuminate\Contracts\Validation\ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'file' => [
                'required',
                'file',
                'mimes:pdf',
                'max:10240'
            ],
            'company' => ['required', 'string'],
            'address' => ['required', 'string'],
            'control_no' => [
                'required',
                'string',
                'max:100',
                // 'exists:control_numbers,control_no',
                Rule::exists('control_numbers', 'control_no')
                    ->where('status', 'unused')
            ],
            'date_issued' => [
                'required',
                'date',
            ],
            'date_expiry' => [
                'required',
                'date',
                'after:date_issued',
            ]
        ];
    }

    protected function prepareForValidation()
    {
        if ($controlNo = $this->control_no) {
            $record = ControlNumber::where('control_no', $controlNo)->first();

            if ($record && $record->created_at->addMinutes(10)->isPast()) {
                $record->status = 'expired';
                $record->save();
            }
        }
    }

    public function messages(): array
    {
        return [
            'control_no.exists' => 'The control number is invalid, expired, or already used.',
        ];
    }

}
