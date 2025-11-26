<?php

use App\Http\Controllers\TestController;
use App\Http\Controllers\v1\BrandController;
use App\Http\Controllers\v1\VerifyController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

use App\Http\Controllers\v1\pdf\EncryptController;
use App\Http\Controllers\v1\pdf\PdfController;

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

Route::get('/brands', BrandController::class);

Route::prefix('/pdf')
    ->controller(PdfController::class)
    ->group(function () {
        Route::get('/', 'index');
        Route::get('/{filename}', 'previewCertificate');

        Route::post('/encrypt', 'encryptFile');
        Route::post('/generate-control-number', 'generateControlNumber');
    });

// Route::get('test', TestController::class);