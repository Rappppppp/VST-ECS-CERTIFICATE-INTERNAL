<?php

namespace App\Http\Controllers\v1;

use App\Http\Controllers\Controller;
use App\Http\Requests\VerifyCertificateRequest;
use App\Http\Resources\CertificateResource;
use App\Models\Certificate;
use App\Services\VerifyLogService;
// use Illuminate\Http\Request;

class VerifyController extends Controller
{
    /**
     * Handle the incoming request.
     */
    public function __invoke(VerifyCertificateRequest $request)
    {
        $certificate = Certificate::where('company_normalized', 'LIKE', "%{$request->company}%")
            ->where('control_no', $request->control_no)
            ->first();

        if (!$certificate) {
            return json_response(
                success: false,
                message: 'Certificate not found.',
                status: 404
            );
        }

        app(VerifyLogService::class)->createLog($certificate, $request);

        return json_response(
            data: CertificateResource::make($certificate)
        );
    }
}
