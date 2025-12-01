<?php

namespace App\Http\Controllers\v1;

use App\Http\Controllers\Controller;
use App\Http\Requests\StoreBrandRequest;
use App\Http\Resources\BrandResource;
use App\Models\Brand;
use App\Models\Filepond;
use Illuminate\Http\Request;
use Storage;

class BrandController extends Controller
{
    public function index()
    {
        return json_response(
            data: BrandResource::collection(
                Brand::where('is_active', true)
                    ->get()
                    ->sortBy('name')
            )
        );
    }

    public function store(StoreBrandRequest $request)
    {
        try {
            // Find FilePond record
            $filepond = Filepond::findOrFail($request->filepond_id);

            $tempPath = $filepond->filename;  // 

            // Move the file using Storage
            if (!Storage::disk('filepond')->exists($tempPath)) {
                throw new \Exception("Uploaded file not found.");
            }

            Storage::disk('local')->move("private/filepond/{$tempPath}", "public/brands/{$tempPath}");

            $brand = Brand::create([
                'name' => $request->name,
                'filename' => $tempPath,  // Save NEW path, not old one
            ]);

            // Remove FilePond record
            $filepond->delete();

            return json_response(
                data: $brand->only(['name', 'filename', 'is_active']),
            );

        } catch (\Throwable $e) {

            // If the move partially succeeded, clean up new file
            if (isset($newPath) && Storage::disk('private')->exists($newPath)) {
                Storage::disk('private')->delete($newPath);
            }

            return json_response(
                false,
                $e->getMessage(),
                500
            );
        }
    }

    public function image($filename)
    {
        $path = "public/brands/{$filename}";

        if (!Storage::exists($path)) {
            abort(404);
        }

        $file = Storage::get($path);
        $mime = Storage::mimeType($path);

        return response($file, 200, [
            'Content-Type' => $mime,
            'Cache-Control' => 'public, max-age=31536000, immutable',
            'Expires' => now()->addYear()->toRfc7231String(),
        ]);
    }
}
