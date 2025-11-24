<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('certificates', function (Blueprint $table) {
            $table->id();
            $table->string('control_no')->unique();
            $table->string('company');
            $table->string('company_normalized');
            $table->string('address');
            $table->string('brand');

            $table->string('password');

            $table->text('filename');

            $table->date('date_issued');
            $table->date('date_expiry');
            $table->foreignId('user_id')->nullable()->constrained()->onDelete('no action');
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('certificates');
    }
};
