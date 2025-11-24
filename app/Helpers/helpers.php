<?php

/**
 * Global JSON response helper
 *
 * @param bool        $success
 * @param string|null $message
 * @param mixed       $data
 * @param int         $status
 * @return \Illuminate\Http\JsonResponse
 */
function json_response(
    bool $success = true,
    ?string $message = null,
    mixed $data = null,
    int $status = 200
) {
    return response()->json([
        'success' => $success,
        'message' => $message ?? ($success ? 'OK' : 'Error'),
        'data' => $data,
    ], $status);
}