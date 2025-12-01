<?php

use App\Http\Controllers\v1\CompanyListController;
use App\Http\Controllers\v1\FilepondController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

use App\Http\Controllers\TestController;
use App\Http\Controllers\v1\BrandController;
use App\Http\Controllers\v1\VerifyController;
use App\Http\Controllers\v1\PdfController;

/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
|
| Here is where you can register API routes for your application. These
| routes are loaded by the RouteServiceProvider and all of them will
| be assigned to the "api" middleware group. Make something great!
|
*/

Route::middleware('auth:sanctum')->get('/user', function (Request $request) {
    return $request->user();
});

Route::middleware('throttle:10,1')
    ->post('/verify', VerifyController::class);


// Internal 
Route::get('company-list', CompanyListController::class);

Route::controller(BrandController::class)
    ->prefix('brand')
    ->group(function () {
        Route::get('/', 'index');
        Route::get('/image/{filename}', 'image')
            ->withoutMiddleware('throttle:api');
        
        Route::post('/', 'store');
    });

Route::controller(FilepondController::class)
    ->prefix('filepond')
    ->group(function () {
        Route::post('/', 'store');
    });
Route::controller(PdfController::class)
    ->prefix('/pdf')
    ->group(function () {
        Route::get('/', 'index');
        Route::get('/{filename}', 'previewCertificate');

        Route::post('/encrypt', 'encryptFile');
        Route::post('/generate-control-number', 'generateControlNumber');
    });

// Route::get('test', TestController::class);