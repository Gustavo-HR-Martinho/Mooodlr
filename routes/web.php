<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use Laravel\Fortify\Features;
use App\Http\Controllers\MoodRegistryController;
use App\Http\Middleware\EnsureDailyRegistry;

Route::get('/', function () {
    return Inertia::render('welcome', [
        'canRegister' => Features::enabled(Features::registration()),
    ]);
})->name('home');

// Route::get('dashboard', function () {
//     return Inertia::render('dashboard');
// })->middleware(['auth', 'verified', EnsureDailyRegistry::class])->name('dashboard');

Route::get('dashboard', function () {
    return Inertia::render('dashboard');
})->name('dashboard');

Route::controller(MoodRegistryController::class)->middleware(EnsureDailyRegistry::class)->prefix('/registry')->name('registry.')->group(function () {
    Route::post('/', 'store')->name('store');
    Route::get('/', 'index')->name('index');
    Route::get('/create', 'create')->name('create');
    Route::get('/{moodRegistry}', 'show')->name('show');
});

require __DIR__.'/settings.php';
