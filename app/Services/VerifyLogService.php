<?php

namespace App\Services;

use App\Models\Certificate;
use App\Models\VerifyLog;

class VerifyLogService
{
    public static function createLog(
        Certificate $certificate,
        $request
    ) {
        try {
            $agent = new \Jenssegers\Agent\Agent();
            VerifyLog::create([
                'certificate_id' => $certificate?->id,
                'ip_address' => $request->ip(),
                'user_agent' => $request->userAgent(),
                'device_type' => $agent->device(),      // e.g. iPhone, Windows
                'browser' => $agent->browser(),     // Chrome, Safari, Firefox
                'os' => $agent->platform(),    // Windows, Android, iOS
                'referer' => $request->headers->get('referer'),
            ]);
        } catch (\Exception $e) {
            info('Error creating verify log: ' . $e->getMessage());
        }
    }
}