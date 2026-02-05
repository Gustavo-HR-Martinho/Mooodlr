<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StoreMoodRegistryRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return true;
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, \Illuminate\Contracts\Validation\ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'morning_mood_score' => ['required', 'integer', 'between:1,5'],
            'afternoon_mood_score' => ['required', 'integer', 'between:1,5'],
            'evening_mood_score' => ['required', 'integer', 'between:1,5'],
            'food_score' => ['required', 'integer', 'between:1,5'],
            'sleep_score' => ['required', 'integer', 'between:1,5'],
        ];
    }
}
