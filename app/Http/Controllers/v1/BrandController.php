<?php

namespace App\Http\Controllers\v1;

use App\Http\Controllers\Controller;
use App\Models\Brands;
// use Illuminate\Http\Request;

class BrandController extends Controller
{
    /**
     * Handle the incoming request.
     */
    public function __invoke()
    {
        return json_response(
            data: Brands::all(['name', 'logo'])
        );
    }
}
