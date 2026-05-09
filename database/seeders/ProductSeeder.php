<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Product;

class ProductSeeder extends Seeder
{
    /**
     * Seed 2 products into the database.
     */
    public function run(): void
    {
        Product::create([
            'img'       => '/assets/pic1.jpg',
            'brand'     => 'Nike',
            'title'     => 'Nike Air Max 270 Running Shoes',
            'rating'    => 4.5,
            'reviews'   => 1280,
            'sellPrice' => 8995.00,
            'orders'    => '5000',
            'mrp'       => '12995',
            'discount'  => 30,
            'category'  => 'men',
        ]);

        Product::create([
            'img'       => '/assets/pic2.jpg',
            'brand'     => 'Adidas',
            'title'     => 'Adidas Ultraboost 22 Sports Shoes',
            'rating'    => 4.7,
            'reviews'   => 2340,
            'sellPrice' => 10999.00,
            'orders'    => '8200',
            'mrp'       => '15999',
            'discount'  => 31,
            'category'  => 'women',
        ]);
    }
}
