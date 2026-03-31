<?php

namespace Database\Factories;

use App\Models\Category;
use Illuminate\Database\Eloquent\Factories\Factory;

class ProductFactory extends Factory
{
    /**
     * Curated Unsplash clothing/fashion images for factory-generated test products.
     */
    private array $clothingImages = [
        'https://images.unsplash.com/photo-1598033129183-c4f50c736f10?w=640&q=80',
        'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=640&q=80',
        'https://images.unsplash.com/photo-1556821840-3a63f15732ce?w=640&q=80',
        'https://images.unsplash.com/photo-1542272604-787c3835535d?w=640&q=80',
        'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=640&q=80',
        'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=640&q=80',
        'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=640&q=80',
        'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=640&q=80',
        'https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?w=640&q=80',
        'https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=640&q=80',
        'https://images.unsplash.com/photo-1547949003-9792a18a2601?w=640&q=80',
        'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=640&q=80',
        'https://images.unsplash.com/photo-1548126032-079a0fb0099d?w=640&q=80',
        'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=640&q=80',
        'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=640&q=80',
        'https://images.unsplash.com/photo-1517466787929-bc90951d0974?w=640&q=80',
        'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=640&q=80',
        'https://images.unsplash.com/photo-1624222247344-550fb60583dc?w=640&q=80',
    ];

    public function definition(): array
    {
        return [
            'title'       => $this->faker->words(3, true),
            'description' => $this->faker->paragraph(),
            'price'       => $this->faker->randomFloat(2, 9.99, 499.99),
            'image'       => $this->faker->randomElement($this->clothingImages),
            'category_id' => Category::factory(),
        ];
    }
}
