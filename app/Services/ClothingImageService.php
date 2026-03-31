<?php

namespace App\Services;

class ClothingImageService
{
    /**
     * Fetch products from local JSON file
     * @param int $limit
     * @return array
     */
    public static function getClothingProducts($limit = 40)
    {
        try {
            // Read products from local JSON file
            $jsonPath = storage_path('products.json');
            
            if (!file_exists($jsonPath)) {
                throw new \Exception('Products JSON file not found at ' . $jsonPath);
            }

            $jsonContent = file_get_contents($jsonPath);
            $products = json_decode($jsonContent, true);

            if (json_last_error() !== JSON_ERROR_NONE) {
                throw new \Exception('Invalid JSON format: ' . json_last_error_msg());
            }

            if (!is_array($products) || empty($products)) {
                throw new \Exception('No products found in JSON file');
            }

            // Return limited products
            return array_slice($products, 0, $limit);
        } catch (\Exception $e) {
            throw new \Exception('Error loading products: ' . $e->getMessage());
        }
    }
}
