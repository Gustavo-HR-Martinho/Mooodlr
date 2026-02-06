<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class EnsureDailyRegistry
{
    /**
     * Handle an incoming request.
     *
     * @param  \Closure(\Illuminate\Http\Request): (\Symfony\Component\HttpFoundation\Response)  $next
     */
    public function handle(Request $request, Closure $next): Response
    {
        if ($request->routeIs('registry.create')) {
            return $next($request);
        }

        if (auth()->check() && auth()->user()->moodRegistries()->whereDate('created_at', now())->not_exists()) {
            return redirect()->route('registry.create');            
        }

        return $next($request);
    }
}
