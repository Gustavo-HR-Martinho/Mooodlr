<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('mood_registries', function (Blueprint $table) {
            $table->ulid('id')->primary();

            $table->integer('morning_mood_score');
            $table->integer('afternoon_mood_score');
            $table->integer('evening_mood_score');

            $table->integer('food_score');
            $table->integer('sleep_score');

            $table->date('entry_date')->default(now()->toDateString())->unique();

            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('mood_registries');
    }
};
