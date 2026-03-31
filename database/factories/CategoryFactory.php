<?php

namespace Database\Factories;

use App\Models\Category;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Category>
 */
class CategoryFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $categories = [
            'Men\'s Clothing',
            'Women\'s Clothing',
            'Kids\' Clothing',
            'Shoes',
            'Accessories',
            'Outerwear',
            'Casual Wear',
            'Formal Wear',
            'Sportswear',
            'Underwear',
        ];

        return [
            'name' => fake()->unique()->randomElement($categories),
            'description' => fake()->paragraph(),
        ];
    }
}
