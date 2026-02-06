<?php

namespace App\Services;

use App\Models\MoodRegistry;

class MoodRegistryService
{
    
    public function CreateRegistry(array $data)
    {
        return MoodRegistry::create([
            'morning_mood_score' => $data['morning_mood_score'],
            'afternoon_mood_score' => $data['afternoon_mood_score'],
            'evening_mood_score' => $data['evening_mood_score'],
            'food_score' => $data['food_score'],
            'sleep_score' => $data['sleep_score'],
            'entry_date' => now()->toDateString()
        ]);
    }

}