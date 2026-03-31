<?php

namespace Database\Seeders;

use App\Models\Category;
use App\Models\Product;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class ProductSeeder extends Seeder
{
    /**
     * Real products with curated Unsplash images per category.
     */
    public function run(): void
    {
        // Clear existing data
        DB::statement('SET FOREIGN_KEY_CHECKS=0;');
        Product::truncate();
        Category::truncate();
        DB::statement('SET FOREIGN_KEY_CHECKS=1;');

        // Define categories with descriptions
        $categoriesData = [
            ["Men's Clothing",   "Stylish and comfortable clothing for men, from casual to formal wear."],
            ["Women's Clothing",  "Elegant and trendy clothing for women for every occasion."],
            ["Kids' Clothing",    "Fun, durable, and comfortable clothing for children of all ages."],
            ['Shoes',             "Footwear for all occasions — from athletic to formal."],
            ['Accessories',       "Complete your look with our premium collection of accessories."],
            ['Outerwear',         "Stay warm and stylish with our outerwear collection."],
            ['Casual Wear',       "Relaxed, everyday wear for a comfortable lifestyle."],
            ['Formal Wear',       "Sharp, professional attire for business and formal events."],
            ['Sportswear',        "High-performance activewear for sports and fitness."],
            ['Underwear',         "Comfortable, breathable everyday essentials."],
        ];

        $categories = [];
        foreach ($categoriesData as [$name, $desc]) {
            $categories[$name] = Category::create([
                'name'        => $name,
                'description' => $desc,
            ]);
        }

        // Products array: [title, description, price, image_url, category_name]
        $products = [
            // ── Men's Clothing ──────────────────────────────────────────────
            ["Classic White Oxford Shirt",    "Timeless white Oxford shirt crafted from premium 100% cotton. Perfect for business or smart-casual occasions.", 49.99,  "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?w=640&q=80", "Men's Clothing"],
            ["Slim-Fit Chino Trousers",        "Modern slim-fit chinos in versatile beige. Easy to dress up or down for any event.",                           59.99,  "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=640&q=80", "Men's Clothing"],
            ["Merino Wool Crew-Neck Sweater",  "Luxuriously soft merino wool jumper with a classic crew neck, ideal for layering in cooler months.",            89.99,  "https://images.unsplash.com/photo-1620799140188-3b2a02fd9a77?w=640&q=80", "Men's Clothing"],
            ["Slim-Fit Dark Wash Jeans",       "Contemporary slim-fit jeans in a flattering dark indigo wash. Durable yet comfortable stretch denim.",          79.99,  "https://images.unsplash.com/photo-1542272604-787c3835535d?w=640&q=80", "Men's Clothing"],

            // ── Women's Clothing ────────────────────────────────────────────
            ["Floral Wrap Midi Dress",         "Effortlessly elegant wrap dress in a vibrant floral print. Flattering silhouette for any occasion.",            69.99,  "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=640&q=80", "Women's Clothing"],
            ["High-Waist Tailored Trousers",   "Beautifully tailored high-waist trousers in classic black. A wardrobe staple that works day to night.",         74.99,  "https://images.unsplash.com/photo-1509631179647-0177331693ae?w=640&q=80", "Women's Clothing"],
            ["Cashmere Turtleneck Sweater",    "Ultra-soft cashmere turtleneck in warm camel. Luxurious comfort meets effortless style.",                       129.99, "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=640&q=80", "Women's Clothing"],
            ["Linen Button-Down Blouse",       "Breathable 100% linen blouse with a relaxed button-down front. Perfect for warm weather styling.",              54.99,  "https://images.unsplash.com/photo-1564257631407-4deb1f99d992?w=640&q=80", "Women's Clothing"],

            // ── Kids' Clothing ──────────────────────────────────────────────
            ["Dinosaur Graphic Tee",           "Fun dinosaur-print graphic tee made from soft, breathable cotton. Kids will love it!",                          19.99,  "https://images.unsplash.com/photo-1622290291468-a28f7a7dc6a8?w=640&q=80", "Kids' Clothing"],
            ["Striped Cotton Playsuit",        "Adorable striped playsuit for toddlers. Easy snap buttons for quick nappy changes.",                             24.99,  "https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?w=640&q=80", "Kids' Clothing"],
            ["Cosy Fleece Hoodie",             "Extra-warm fleece hoodie with kangaroo pocket and full zip. Perfect for outdoor adventures.",                   34.99,  "https://images.unsplash.com/photo-1604671801908-6f0c6a092c05?w=640&q=80", "Kids' Clothing"],
            ["Elastic-Waist Cargo Pants",      "Durable cargo pants with multiple pockets and a comfortable elastic waist for active kids.",                    29.99,  "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=640&q=80", "Kids' Clothing"],

            // ── Shoes ────────────────────────────────────────────────────────
            ["White Leather Low-Top Sneakers", "Clean, minimalist leather sneakers with a cushioned insole. A go-to for everyday casual outfits.",              99.99,  "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=640&q=80", "Shoes"],
            ["Suede Chelsea Boots",            "Classic Chelsea boots in soft brown suede with an elastic gore panel. Versatile and effortlessly stylish.",     149.99, "https://images.unsplash.com/photo-1608256246200-53e635b5b65f?w=640&q=80", "Shoes"],
            ["Running Performance Trainers",   "Lightweight mesh running shoes with responsive cushioning and breathable upper for all-day wear.",               119.99, "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=640&q=80", "Shoes"],
            ["Leather Oxford Dress Shoes",     "Handcrafted full-grain leather Oxford shoes with a Blake stitch sole. Ideal for formal occasions.",             179.99, "https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?w=640&q=80", "Shoes"],

            // ── Accessories ──────────────────────────────────────────────────
            ["Genuine Leather Belt",           "Classic full-grain leather belt with a polished gunmetal buckle. Available in black and brown.",                39.99,  "https://images.unsplash.com/photo-1624222247344-550fb60583dc?w=640&q=80", "Accessories"],
            ["Wool Blend Scarf",               "Chunky knit scarf in a cosy wool-acrylic blend. Available in several neutral shades.",                          29.99,  "https://images.unsplash.com/photo-1520903920243-00d872a2d1c9?w=640&q=80", "Accessories"],
            ["Polarised Aviator Sunglasses",   "UV400 polarised aviator sunglasses with gold metal frames. Icon style, timeless appeal.",                       59.99,  "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=640&q=80", "Accessories"],
            ["Canvas Tote Bag",                "Durable heavyweight canvas tote with leather handles and interior zip pocket. Eco-friendly everyday carry.",     44.99,  "https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?w=640&q=80", "Accessories"],

            // ── Outerwear ────────────────────────────────────────────────────
            ["Wool Blend Overcoat",            "Elegant double-breasted overcoat in a classic camel wool blend. Stay warm and look sharp this winter.",         229.99, "https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=640&q=80", "Outerwear"],
            ["Quilted Puffer Jacket",          "Lightweight quilted puffer jacket with water-resistant shell and warm synthetic fill.",                          129.99, "https://images.unsplash.com/photo-1547949003-9792a18a2601?w=640&q=80", "Outerwear"],
            ["Waxed Canvas Field Jacket",      "Rugged waxed cotton field jacket with corduroy collar and multiple utility pockets.",                           189.99, "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=640&q=80", "Outerwear"],
            ["Trench Coat",                    "Iconic double-breasted trench coat in water-resistant gabardine. A timeless wardrobe must-have.",                249.99, "https://images.unsplash.com/photo-1548126032-079a0fb0099d?w=640&q=80", "Outerwear"],

            // ── Casual Wear ──────────────────────────────────────────────────
            ["Vintage Wash Graphic Tee",       "Relaxed-fit graphic tee with a distressed vintage print on soft ring-spun cotton.",                            24.99,  "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=640&q=80", "Casual Wear"],
            ["Jogger Sweatpants",              "Cosy cotton-blend joggers with tapered leg and ribbed cuffs. Loungewear you'll never want to take off.",        44.99,  "https://images.unsplash.com/photo-1547949003-9792a18a2601?w=640&q=80", "Casual Wear"],
            ["Linen Shorts",                   "Breathable relaxed-fit linen shorts with an elasticated drawstring waist. Holiday-ready style.",                34.99,  "https://images.unsplash.com/photo-1565084888279-aca607ecce0c?w=640&q=80", "Casual Wear"],
            ["Striped Breton Top",             "Classic Breton-stripe long-sleeve top in navy and white. A French-inspired everyday essential.",                39.99,  "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=640&q=80", "Casual Wear"],

            // ── Formal Wear ──────────────────────────────────────────────────
            ["Classic Black Tuxedo Suit",      "Tailored peak-lapel tuxedo in sharp Italian wool. Includes jacket and matching slim-fit trousers.",             399.99, "https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=640&q=80", "Formal Wear"],
            ["Silk Dress Shirt",               "Smooth silk-feel dress shirt with French cuffs and a spread collar. Perfectly polished for formal events.",     89.99,  "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?w=640&q=80", "Formal Wear"],
            ["Self-Tie Silk Bow Tie",          "Handcrafted self-tie bow tie in 100% silk. Available in a range of classic formal colours.",                    34.99,  "https://images.unsplash.com/photo-1598970434795-0c54fe7c0648?w=640&q=80", "Formal Wear"],
            ["Slim-Fit Suit Trousers",         "Precision-cut slim suit trousers with a flat front and side pockets in a versatile charcoal grey.",            119.99, "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=640&q=80", "Formal Wear"],

            // ── Sportswear ────────────────────────────────────────────────────
            ["Compression Running Tights",     "Four-way stretch compression tights with moisture-wicking fabric and reflective details for low-light runs.",   64.99,  "https://images.unsplash.com/photo-1517466787929-bc90951d0974?w=640&q=80", "Sportswear"],
            ["Dry-Fit Training Shorts",        "Lightweight training shorts with a built-in liner and side zip pockets. Ideal for gym or running.",              44.99,  "https://images.unsplash.com/photo-1539794830467-1f1755804d13?w=640&q=80", "Sportswear"],
            ["Seamless Sports Bra",            "Medium-support seamless sports bra with adjustable straps, 4-way stretch and removable pads.",                  49.99,  "https://images.unsplash.com/photo-1506629082955-511b1aa562c8?w=640&q=80", "Sportswear"],
            ["Zip-Up Track Jacket",            "Technical track jacket with a full-zip front, thumbholes and moisture-wicking finish.",                          79.99,  "https://images.unsplash.com/photo-1544966503-7cc5abc28dca?w=640&q=80", "Sportswear"],

            // ── Underwear ─────────────────────────────────────────────────────
            ["Classic Cotton Boxer Briefs (3-Pack)", "Tagless boxer briefs in premium combed cotton with a flattering contoured pouch. Pack of 3.",             29.99,  "https://images.unsplash.com/photo-1520367745676-56196632073f?w=640&q=80", "Underwear"],
            ["Seamless Bikini Briefs (5-Pack)",      "Barely-there seamless bikini briefs in a lightweight microfibre blend. No visible panty lines.",          34.99,  "https://images.unsplash.com/photo-1565374395542-0ce18882c857?w=640&q=80", "Underwear"],
            ["Longline Bamboo Bralette",             "Super-soft bamboo viscose bralette with a wide underband and removable padding for everyday comfort.",    39.99,  "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=640&q=80", "Underwear"],
            ["Ribbed Cotton Vest (2-Pack)",           "Everyday ribbed cotton vest undershirt with a classic V-neck. Breathable, durable, and essential.",      24.99,  "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=640&q=80", "Underwear"],
        ];

        foreach ($products as [$title, $description, $price, $image, $categoryName]) {
            Product::create([
                'title'       => $title,
                'description' => $description,
                'price'       => $price,
                'image'       => $image,
                'category_id' => $categories[$categoryName]->id,
            ]);
        }

        $this->command->info('✅  Seeded ' . count($products) . ' products across ' . count($categoriesData) . ' categories.');
    }
}
