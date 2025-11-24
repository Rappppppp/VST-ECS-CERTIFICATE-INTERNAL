<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class VerifyLog extends Model
{
    use HasFactory;

    protected $table = 'verify_log';
    protected $guarded = [];

    public function certificate()
    {
        return $this->belongsTo(
            related: Certificate::class,
            foreignKey: 'certificate_id',
            ownerKey: 'id'
        );
    }
}
