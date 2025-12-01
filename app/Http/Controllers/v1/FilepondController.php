<?php

namespace App\Http\Controllers\v1;

use App\Http\Controllers\Controller;
use App\Http\Requests\FilepondRequest;
use App\Models\Filepond;
use Illuminate\Http\Request;
use Storage;

class FilepondController extends Controller
{
    // Upload file
    public function store(FilepondRequest $request)
    {
        if (!$request->hasFile('file')) {
            return response()->json(['error' => 'No file uploaded'], 422);
        }

        $file = $request->file('file');

        // Store in the 'filepond' disk
        $path = $file->store('', 'filepond');

        $upload = Filepond::create([
            'filename' => $path,
            'original_name' => $file->getClientOriginalName(),
            'mime' => $file->getMimeType(),
            'size' => $file->getSize(),
        ]);

        return response()->json(['id' => $upload->id]);
    }

    // Serve file for preview
    public function show($id)
    {
        $file = Filepond::findOrFail($id);

        return Storage::disk('filepond')->get($file->filename);
    }
}
