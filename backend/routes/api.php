<?php

use App\Http\Controllers\admin\ArticleController;
use App\Http\Controllers\admin\DashboardController;
use App\Http\Controllers\admin\MemberController;
use App\Http\Controllers\admin\ProjectController;
use App\Http\Controllers\admin\ServiceController;
use App\Http\Controllers\admin\TempImageController;
use App\Http\Controllers\admin\TestimonialController;
use App\Http\Controllers\AuthenticationController;
use App\Http\Controllers\fornt\ArticleController as ForntArticleController;
use App\Http\Controllers\fornt\ContactController;
use App\Http\Controllers\fornt\MemberController as ForntMemberController;
use App\Http\Controllers\fornt\ProjectController as ForntProjectController;
use App\Http\Controllers\fornt\ServiceController as ForntServiceController;
use App\Http\Controllers\fornt\TestimonialController as ForntTestimonialController;
use Illuminate\Auth\Middleware\Authenticate;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

// Route::get('/user', function (Request $request) {
//     return $request->user();
// })->middleware('auth:sanctum');

Route::post('authenticate', [AuthenticationController::class, 'authenticate']);
// Fontend Service Route
Route::get('get_services', [ForntServiceController::class, 'index']);
Route::get('get_latestservices', [ForntServiceController::class, 'latestService']);
Route::get('get_singleservices/{id}', [ForntServiceController::class, 'single_service']);
Route::post('contact_go', [ContactController::class, 'index']);

// Fontend Project Route
Route::get('get_projects', [ForntProjectController::class, 'allProjects']);
Route::get('letest_projects', [ForntProjectController::class, 'latestProjects']);
Route::get('get_singleproject/{id}', [ForntProjectController::class, 'single_project']);

// Fontend Article Route
Route::get('get_article', [ForntArticleController::class, 'allArticle']);
Route::get('letest_article', [ForntArticleController::class, 'latestArticle']);
Route::get('get_singlearticle/{id}', [ForntArticleController::class, 'single_aricle']);

// Font Testimonial Route
Route::get('get_testimonial', [ForntTestimonialController::class, 'index']);

// Fontend Team Route
Route::get('get_team', [ForntMemberController::class, 'index']);


Route::middleware('auth:sanctum')->group(function () {
    Route::post('dashboard', [DashboardController::class, 'index']);
    Route::post('logout', [AuthenticationController::class, 'logout']);
    // Service Routes
    Route::post('addservice', [ServiceController::class, 'store']);
    Route::get('getservices', [ServiceController::class, 'index']);
    Route::post('updateservices/{id}', [ServiceController::class, 'update']);
    Route::get('showservices/{id}', [ServiceController::class, 'show']);
    Route::get('deleteservices/{id}', [ServiceController::class, 'destroy']);

    // Project Routes
    Route::post('addproject', [ProjectController::class, 'store']);
    Route::get('getproject', [ProjectController::class, 'index']);
    Route::post('updateproject/{id}', [ProjectController::class, 'update']);
    Route::get('showproject/{id}', [ProjectController::class, 'show']);
    Route::get('deleteproject/{id}', [ProjectController::class, 'destroy']);

    // Article Routes
    Route::post('addarticle', [ArticleController::class, 'store']);
    Route::get('getarticle', [ArticleController::class, 'index']);
    Route::post('updatearticle/{id}', [ArticleController::class, 'update']);
    Route::get('showarticle/{id}', [ArticleController::class, 'show']);
    Route::get('deletearticle/{id}', [ArticleController::class, 'destroy']);

    // Testimoinal Routes
    Route::post('addtestimoinal', [TestimonialController::class, 'store']);
    Route::get('gettestimoinal', [TestimonialController::class, 'index']);
    Route::get('showtestimoinal/{id}', [TestimonialController::class, 'show']);
    Route::post('updatetestimoinal/{id}', [TestimonialController::class, 'update']);
    Route::get('deletetestimoinal/{id}', [TestimonialController::class, 'destroy']);

    // Member Routes
    Route::post('addmember', [MemberController::class, 'store']);
    Route::get('getmember', [MemberController::class, 'index']);
    Route::get('showmember/{id}', [MemberController::class, 'show']);
    Route::post('updatemember/{id}', [MemberController::class, 'update']);
    Route::get('deletemember/{id}', [MemberController::class, 'destroy']);
    // Temp image Routes
    Route::post('tempimage', [TempImageController::class, 'store']);
});
