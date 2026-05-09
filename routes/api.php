<?php

use App\Http\Controllers\ProductController;
use Illuminate\Support\Facades\Route;

Route::get('/products', [ProductController::class, 'getProducts']);
Route::get('/products/search', [ProductController::class, 'searchProducts']);   // fixed: moved above /{list}
Route::get('/products/filterBy', [ProductController::class, 'filterProducts']); // fixed: moved above /{list}
Route::get('/products/{list}', [ProductController::class, 'listOfProducts']);
Route::get('/product/{id}', [ProductController::class, 'getProduct']);
Route::post('/product', [ProductController::class, 'addProduct']);
Route::get('/category/{category}', [ProductController::class, 'getByCategory']);
Route::get('/filter/topRated', [ProductController::class, 'getTopRated']);
Route::get('/filter/bestSellers', [ProductController::class, 'getBestSellers']);