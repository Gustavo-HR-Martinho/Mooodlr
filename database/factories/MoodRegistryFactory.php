<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\MoodRegistry>
 */
class MoodRegistryFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'morning_mood_score' => fake()->numberBetween(1, 10),
            'afternoon_mood_score' => fake()->numberBetween(1, 10),
            'evening_mood_score' => fake()->numberBetween(1, 10),

            'food_score' => fake()->numberBetween(1, 10),
            'sleep_score' => fake()->numberBetween(1, 10),
            'entry_date' => fake()->unique()->date(),
        ];
    }
}
