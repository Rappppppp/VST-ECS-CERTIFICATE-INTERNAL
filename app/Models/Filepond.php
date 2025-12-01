<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Filepond extends Model
{
    use HasFactory;

    protected $table = 'filepond';

    protected $fillable = [
        'filename',
        'original_name',
        'mime',
        'size',
    ];
}
