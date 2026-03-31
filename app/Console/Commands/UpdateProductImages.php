<?php

namespace App\Console\Commands;

use App\Services\ImageSearchService;
use Illuminate\Console\Command;

class UpdateProductImages extends Command
{
    /**
     * The name and signature of the console command.
     *
     * @var string
     */
    protected $signature = 'products:update-images';

    /**
     * The description of the console command.
     *
     * @var string
     */
    protected $description = 'Update product images with real URLs from Unsplash';

    /**
     * Execute the console command.
     */
    public function handle()
    {
        $this->info('🔍 Updating product images from Unsplash...');

        try {
            $products = ImageSearchService::updateProductImagesWithUnsplash();
            
            $this->info('✓ Successfully updated ' . count($products) . ' products with Unsplash images!');
            $this->newLine();
            $this->info('Sample images:');
            
            foreach (array_slice($products, 0, 3) as $product) {
                $this->line('  • ' . $product['title']);
                $this->line('    URL: ' . $product['image']);
            }

            return Command::SUCCESS;
        } catch (\Exception $e) {
            $this->error('Error: ' . $e->getMessage());
            return Command::FAILURE;
        }
    }
}
