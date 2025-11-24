<?php

namespace App\Http\Controllers\v1\pdf;

use App\Http\Controllers\Controller;
// use Illuminate\Http\Request;

// Models
use App\Http\Resources\ControlNumberResource;
use App\Models\Certificate;

// Requests
use App\Http\Requests\EncryptFileRequest;
use App\Http\Requests\GenerateControlNumberRequest;

// Service
use App\Models\ControlNumber;
use App\Services\PdfEncryptService;

class PdfController extends Controller
{
    public function index()
    {
        return json_response(
            data: Certificate::orderByDesc('date_issued')
                ->paginate(100)
        );
    }

    // Stream

    public function generateControlNumber(GenerateControlNumberRequest $request)
    {
        try {
            $controlNumber = ControlNumber::create([
                'control_no' => $request->control_no,
                'brand' => $request->original_brand_name,
            ]);

            return json_response(
                data: ControlNumberResource::make($controlNumber)
            );

        } catch (\Throwable $e) {
            \Log::error('Control number generation failed: ' . $e->getMessage());

            return json_response(
                success: false,
                message: 'Failed to generate control number.',
                data: ['error' => $e->getMessage()],
                status: 500
            );
        }
    }

    public function encryptFile(EncryptFileRequest $request)
    {
        $output = PdfEncryptService::encryptUploaded(
            request: $request,
            file: $request->file('file'),
            controlNo: ControlNumber::where('control_no', $request->control_no)->firstOrFail()
        );

        $outputPath = storage_path('app/private/certificates/' . $output);

        return response()->file($outputPath, [
            'Content-Type' => 'application/pdf',
            'Content-Disposition' => 'attachment; filename="encrypted.pdf"',
        ]);
    }
}
