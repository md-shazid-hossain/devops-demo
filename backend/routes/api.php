<?php

use Illuminate\Support\Facades\Route;
use Illuminate\Support\Facades\DB;

Route::get('/health', function () {
    $users = DB::table('users')->count();

    return response()->json([
        'message' => 'Hello from Laravel!',
        'database' => 'PostgreSQL connected',
        'users' => $users,
    ]);
});
