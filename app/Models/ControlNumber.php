<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class ControlNumber extends Model
{
    use HasFactory;

    protected $table = 'control_numbers';
    protected $primaryKey = 'control_no';
    protected $keyType = 'string';
    public $incrementing = false;

    protected $fillable = [
        'brand',
        'control_no',
        'status',
    ];
}
