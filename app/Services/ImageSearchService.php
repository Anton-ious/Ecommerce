<?php

namespace App\Services;

use Illuminate\Support\Facades\Http;

class ImageSearchService
{
    /**
     * Search for product images on Unsplash using search query
     * @param string $query - Product search query
     * @return string - Image URL
     */
    public static function searchUnsplashImage($query)
    {
        try {
            // Direct Unsplash image URLs by search term (no API key needed)
            // Format: https://source.unsplash.com/{width}x{height}/?{query}
            $searchQuery = urlencode(strtolower(trim($query)));
            
            // Return a direct Unsplash URL that will redirect to a matching image
            return "https://source.unsplash.com/500x600/?{$searchQuery}";
        } catch (\Exception $e) {
            throw new \Exception('Error searching for image: ' . $e->getMessage());
        }
    }

    /**
     * Update products JSON with real image URLs from Unsplash
     * @return array - Updated products with image URLs
     */
    public static function updateProductImagesWithUnsplash()
    {
        try {
            $jsonPath = storage_path('products.json');
            
            if (!file_exists($jsonPath)) {
                throw new \Exception('Products JSON file not found');
            }

            $jsonContent = file_get_contents($jsonPath);
            $products = json_decode($jsonContent, true);

            if (!is_array($products)) {
                throw new \Exception('Invalid products data');
            }

            // Update each product with real Unsplash image URL
            foreach ($products as &$product) {
                $title = $product['title'] ?? 'clothing';
                // Extract main item from title (e.g., "Classic White T-Shirt" -> "t-shirt")
                $searchQuery = self::extractSearchTerm($title);
                $product['image'] = self::searchUnsplashImage($searchQuery);
            }

            // Save updated products back to JSON
            $updatedJson = json_encode($products, JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES);
            file_put_contents($jsonPath, $updatedJson);

            return $products;
        } catch (\Exception $e) {
            throw new \Exception('Error updating product images: ' . $e->getMessage());
        }
    }

    /**
     * Extract main clothing item from product title
     * @param string $title
     * @return string
     */
    private static function extractSearchTerm($title)
    {
        // Keywords to extract (matches common clothing items)
        $keywords = [
            'tshirt',
            't-shirt',
            'jeans',
            'jacket',
            'dress',
            'sweater',
            'shorts',
            'blouse',
            'hoodie',
            'polo',
            'pants',
            'coat',
            'blazer',
            'shirt',
            'dress',
            'cardigan',
            'leggings',
            'yoga pants',
            'tank top',
            'hat',
            'belt',
            'sneakers',
            'boots'
        ];

        $lowerTitle = strtolower($title);

        foreach ($keywords as $keyword) {
            if (strpos($lowerTitle, $keyword) !== false) {
                return $keyword;
            }
        }

        // Default: use first 2 words
        $words = explode(' ', trim($title));
        return implode('+', array_slice($words, 0, 2));
    }
}
