<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreMoodRegistryRequest;
use App\Http\Requests\UpdateMoodRegistryRequest;
use App\Models\MoodRegistry;
use App\Services\MoodRegistryService;
use Inertia\Inertia;

class MoodRegistryController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        //
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        return Inertia::render('moodregistry/create');
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(StoreMoodRegistryRequest $request)
    {
        $moodRegistry = MoodRegistryService::CreateRegistry($request->validated());

        return response()->json([
            'message' => 'Mood registry created successfully',
            'data' => $moodRegistry,
        ], 201);
    }

    /**
     * Display the specified resource.
     */
    public function show(MoodRegistry $moodRegistry)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(MoodRegistry $moodRegistry)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(UpdateMoodRegistryRequest $request, MoodRegistry $moodRegistry)
    {
        //
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(MoodRegistry $moodRegistry)
    {
        //
    }
}
