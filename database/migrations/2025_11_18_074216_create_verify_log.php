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
        Schema::create('verify_log', function (Blueprint $table) {
            $table->id();

            $table->unsignedBigInteger('certificate_id');
            $table->foreign('certificate_id')->references('id')->on('certificates');

            $table->string('ip_address', 45)->nullable();      // IPv4 + IPv6
            $table->string('user_agent')->nullable();          // Browser / OS
            $table->string('device_type')->nullable();         // desktop / mobile / tablet
            $table->string('browser')->nullable();             // Chrome, Firefox, Safari
            $table->string('os')->nullable();                  // Windows, Android, iOS, MacOS
            $table->string('referer')->nullable();             // Previous page


            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('verify_log');
    }
};
