<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Brand extends Model
{
    use HasFactory;

    protected $table = 'brands';

    protected $fillable = [
        'name',
        'filename',
        'is_active',
    ];

    public function certificates()
    {
        return $this->hasMany(Certificate::class);
    }
}
