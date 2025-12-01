<?php

namespace App\Http\Controllers\v1;

use App\Http\Controllers\Controller;
use App\Models\Certificate;
use Illuminate\Http\Request;

class CompanyListController extends Controller
{
    /**
     * Handle the incoming request.
     */
    public function __invoke(Request $request)
    {
        return json_response(
            data: Certificate::orderBy('company')
                ->distinct()
                ->get(['company'])
                ->pluck('company')
        );
    }
}
