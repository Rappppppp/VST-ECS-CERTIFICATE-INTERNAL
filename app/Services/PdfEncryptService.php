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
        $password = 'V$t3C&' . date('Y') . substr(bin2hex(random_bytes(4)), 0, 5);

        DB::beginTransaction();
        try {

            $tempInput = $file->getPathname();
            $filename = pathinfo($file->getClientOriginalName(), PATHINFO_FILENAME);
            $outputName = str_replace(
                search: ' ',
                replace: '_',
                subject: date('mdY') . '_' . $filename
            ) . '_protected.pdf';
            $tempOutput = storage_path('app/temp_' . uniqid() . '.pdf');

            $pdf = new FpdiProtection();
            $pageCount = $pdf->setSourceFile($tempInput);

            for ($i = 1; $i <= $pageCount; $i++) {
                $tplId = $pdf->importPage($i);
                $size = $pdf->getTemplateSize($tplId);
                $pdf->AddPage($size['orientation'], [$size['width'], $size['height']]);
                $pdf->useTemplate($tplId);
            }

            $pdf->SetProtection(['print'], '', $password);
            $pdf->Output($tempOutput, 'F');

            $stored = Storage::disk('certificates')->put($outputName, file_get_contents($tempOutput));

            if (!$stored) {
                throw new \Exception('Failed to store encrypted PDF.');
            }

            $controlNo->update(['status' => 'used']);
            @unlink($tempOutput);

            Certificate::create([
                'control_no' => $controlNo->control_no,
                'brand' => $controlNo->brand,
                'password' => $password,
                'company' => $request->company,
                'company_normalized' => preg_replace('/[^a-z]/', '', strtolower($request->company)),
                'address' => $request->address,
                'filename' => $outputName,
                'date_issued' => Carbon::parse($request->date_issued),
                'date_expiry' => Carbon::parse($request->date_expiry),
            ]);

            DB::commit();

            // Return the full path inside the certificates disk
            return $outputName;

        } catch (\Exception $e) {
            DB::rollBack();
            \Log::error('PDF encryption failed: ' . $e->getMessage());
            throw new \Exception('Failed to generate password for PDF encryption. ' . $e->getMessage());
        }
    }
}
