<?php

namespace App\Http\Controllers\v1\pdf;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;

// Models
use App\Http\Resources\CertificateResource;
use App\Http\Resources\ControlNumberResource;
use App\Http\Resources\InternalCertificateResource;
use App\Models\Certificate;

// Requests
use App\Http\Requests\EncryptFileRequest;
use App\Http\Requests\GenerateControlNumberRequest;

// Service
use App\Models\ControlNumber;
use App\Services\PdfEncryptService;
use Storage;

class PdfController extends Controller
{
    public function index(Request $request)
    {
        // return json_response(
        //     data: InternalCertificateResource::collection(
        //         Certificate::orderByRaw("CASE WHEN date_expiry > ? THEN 1 ELSE 0 END DESC", [now()]) // non-expired first
        //             ->orderByDesc('date_issued')
        //             ->paginate(10)
        //     )
        // );

        $query = Certificate::query();

        // Search by company, brand, or control_no
        if ($search = $request->input('search')) {
            $query->where(function ($q) use ($search) {
                // $q->where('company', 'like', "%{$search}%")
                
                $normalized = preg_replace('/[^a-z]/', '', strtolower($search));

                $q->where(function ($q) use ($search, $normalized) {
                    $q->where('brand', 'like', "%{$search}%")
                        ->orWhere('company_normalized', 'like', "%{$normalized}%")
                        ->orWhere('control_no', 'like', "%{$search}%");
                });
            });
        }

        // Non-expired first, then newest issued
        $query
            ->orderByRaw("CASE WHEN date_expiry > ? THEN 1 ELSE 0 END DESC", [now()])
            ->orderByDesc('created_at');
        // ->orderByDesc('date_issued');

        return InternalCertificateResource::collection($query->paginate(10));
    }

    // ? Stream
    public function previewCertificate($filename)
    {
        $disk = Storage::disk('certificates');

        if (!$disk->exists($filename)) {
            abort(404, 'File not found');
        }

        return response()->stream(function () use ($disk, $filename) {
            echo $disk->get($filename);
        }, 200, [
            'Content-Type' => 'application/pdf',
            'Content-Disposition' => 'inline; filename="' . $filename . '"'
        ]);
    }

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
