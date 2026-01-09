<?php

namespace App\Services;

use App\Models\ControlNumber;
use setasign\FpdiProtection\FpdiProtection;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use App\Models\Certificate;
use Carbon\Carbon;

use DB;

class PdfEncryptService
{
    public static function encryptUploaded(
        $request,
        UploadedFile $file,
        ControlNumber $controlNo
    ): string {
        // Generate password
        $password = 'V$t3C&' . date('Y') . substr(bin2hex(random_bytes(4)), 0, 5);

        // Prepare filenames
        $originalName = pathinfo($file->getClientOriginalName(), PATHINFO_FILENAME);

        $outputName = str_replace(' ', '_', date('mdY') . '_' . $originalName . '_') . $controlNo->control_no . '.pdf';

        // Create safe, controlled temporary paths
        $tempInput = storage_path('app/tmp_pdf_input_' . uniqid() . '.pdf');
        $tempOutput = storage_path('app/tmp_pdf_output_' . uniqid() . '.pdf');

        DB::beginTransaction();

        try {
            /**
             * --------------------------------------------
             * 1) Move uploaded file to a REAL PDF path
             * --------------------------------------------
             */
            $file->move(dirname($tempInput), basename($tempInput));

            if (!file_exists($tempInput) || filesize($tempInput) < 100) {
                throw new \Exception("Uploaded PDF is corrupted or unreadable.");
            }

            /**
             * --------------------------------------------
             * 2) Read & encrypt the PDF
             * --------------------------------------------
             */
            $pdf = new FpdiProtection();

            // FPDI MUST read a stable PDF (not Laravel temp)
            $pageCount = $pdf->setSourceFile($tempInput);

            for ($i = 1; $i <= $pageCount; $i++) {
                $tplId = $pdf->importPage($i);
                $size = $pdf->getTemplateSize($tplId);

                $pdf->AddPage($size['orientation'], [$size['width'], $size['height']]);
                $pdf->useTemplate($tplId);
            }

            $pdf->SetProtection(['print'], '', $password);
            $pdf->Output($tempOutput, 'F');

            if (!file_exists($tempOutput)) {
                throw new \Exception("Failed to generate encrypted PDF.");
            }

            /**
             * --------------------------------------------
             * 3) Store encrypted PDF in `certificates` disk
             * --------------------------------------------
             */
            $stored = Storage::disk('certificates')
                ->put($outputName, file_get_contents($tempOutput));

            if (!$stored) {
                throw new \Exception("Storage disk write failed.");
            }

            /**
             * --------------------------------------------
             * 4) Update DB
             * --------------------------------------------
             */
            $controlNo->update(['status' => 'used']);

            Certificate::create([
                'control_no' => $controlNo->control_no,
                'brand_id' => $controlNo->brand_id,
                'password' => $password,
                'company' => $request->company,
                'company_normalized' => preg_replace('/[^a-z]/', '', strtolower($request->company)),
                'address' => $request->address,
                'filename' => $outputName,
                'date_issued' => Carbon::parse($request->date_issued),
                'date_expiry' => Carbon::parse($request->date_expiry),
            ]);

            DB::commit();

            return $outputName;

        } catch (\Exception $e) {
            DB::rollBack();
            \Log::error("PDF Encryption Failed: " . $e->getMessage());
            throw new \Exception("Failed to encrypt PDF. " . $e->getMessage());
        } finally {
            // Cleanup temp files
            @unlink($tempInput);
            @unlink($tempOutput);
        }
    }
}
