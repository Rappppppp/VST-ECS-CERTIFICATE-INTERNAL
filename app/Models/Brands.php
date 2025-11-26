<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Brands extends Model
{
    use HasFactory;

    protected $connection = 'sqlsrv_ep';
    protected $table = 'event_brands_from_api_root';
}
