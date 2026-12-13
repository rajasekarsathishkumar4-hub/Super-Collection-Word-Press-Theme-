/**
 * Super Collections — Storefront Data
 * 6 Main Categories, 22 Sub-Categories, 6 Individual Products per Sub-Category (132 Products)
 */

const DEFAULT_HERO_SLIDES = [
  {
    id: "slide-1",
    badge: "NEW",
    verticalTag: "Featured Collection",
    title: "Formal & Party Shirts",
    startPrice: 799,
    category: "shirts",
    image: "https://images.unsplash.com/photo-1617137968427-85924c800a22?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: "slide-2",
    badge: "TRENDING",
    verticalTag: "Street Edition",
    title: "Oversize Hoodies",
    startPrice: 1199,
    category: "hoodies",
    image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: "slide-3",
    badge: "NEW",
    verticalTag: "Tailored Fit",
    title: "Chinos & Cargo Pants",
    startPrice: 999,
    category: "pants",
    image: "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: "slide-4",
    badge: "BESTSELLER",
    verticalTag: "Everyday Comfort",
    title: "Essential T-Shirts",
    startPrice: 499,
    category: "tshirts",
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: "slide-5",
    badge: "ACTIVE",
    verticalTag: "4-Way Stretch",
    title: "Lycra Track Pants",
    startPrice: 699,
    category: "trackpants",
    image: "https://images.unsplash.com/photo-1552902865-b72c031ac5ea?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: "slide-6",
    badge: "SUMMER",
    verticalTag: "Resort Edit",
    title: "Cotton & Denim Shorts",
    startPrice: 549,
    category: "shorts",
    image: "https://images.unsplash.com/photo-1591195853828-11db59a44f6b?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: "slide-7",
    badge: "PARTY",
    verticalTag: "Evening Edit",
    title: "Satin & Lycra Shirts",
    startPrice: 899,
    category: "shirts",
    image: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=700&q=80"
  }
];

const DEFAULT_CATEGORIES = [
  {
    id: "shirts",
    name: "Shirts",
    image: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=500&q=80",
    subcategories: [
      { id: "party-wear-shirts", name: "Party Wear Shirts", image: "https://images.unsplash.com/photo-1617137968427-85924c800a22?auto=format&fit=crop&w=500&q=80" },
      { id: "lycra-shirts", name: "Lycra Shirts", image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=500&q=80" },
      { id: "formal-shirts", name: "Formal Shirts", image: "https://images.unsplash.com/photo-1620012253295-c15cc3e65df4?auto=format&fit=crop&w=500&q=80" },
      { id: "casual-shirts", name: "Casual Shirts", image: "https://images.unsplash.com/photo-1588359348347-9bc6cbbb689e?auto=format&fit=crop&w=500&q=80" }
    ]
  },
  {
    id: "pants",
    name: "Pants",
    image: "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?auto=format&fit=crop&w=500&q=80",
    subcategories: [
      { id: "jeans", name: "Denim Jeans", image: "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=500&q=80" },
      { id: "chinos", name: "Slim Chinos", image: "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?auto=format&fit=crop&w=500&q=80" },
      { id: "cargo-pants", name: "Cargo Pants", image: "https://images.unsplash.com/photo-1517438476312-10d79c077509?auto=format&fit=crop&w=500&q=80" },
      { id: "formal-trousers", name: "Formal Trousers", image: "https://images.unsplash.com/photo-1506629082955-511b1aa562c8?auto=format&fit=crop&w=500&q=80" }
    ]
  },
  {
    id: "tshirts",
    name: "T-Shirts",
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=500&q=80",
    subcategories: [
      { id: "oversize-tees", name: "Oversize T-Shirts", image: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=500&q=80" },
      { id: "polo-tees", name: "Polo T-Shirts", image: "https://images.unsplash.com/photo-1586363104862-3a5e2ab60d99?auto=format&fit=crop&w=500&q=80" },
      { id: "round-neck", name: "Round Neck Tees", image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=500&q=80" },
      { id: "printed-tees", name: "Graphic Printed", image: "https://images.unsplash.com/photo-1503341504253-dff4815485f1?auto=format&fit=crop&w=500&q=80" }
    ]
  },
  {
    id: "trackpants",
    name: "Track Pants",
    image: "https://images.unsplash.com/photo-1552902865-b72c031ac5ea?auto=format&fit=crop&w=500&q=80",
    subcategories: [
      { id: "joggers", name: "Cuffed Joggers", image: "https://images.unsplash.com/photo-1552902865-b72c031ac5ea?auto=format&fit=crop&w=500&q=80" },
      { id: "lycra-tracks", name: "4-Way Lycra Tracks", image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=500&q=80" },
      { id: "slim-tracks", name: "Slim Fit Tracks", image: "https://images.unsplash.com/photo-1483721310020-03333e577078?auto=format&fit=crop&w=500&q=80" }
    ]
  },
  {
    id: "hoodies",
    name: "Hoodies",
    image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=500&q=80",
    subcategories: [
      { id: "oversize-hoodies", name: "Oversize Hoodies", image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=500&q=80" },
      { id: "zip-hoodies", name: "Zip Up Hoodies", image: "https://images.unsplash.com/photo-1578768079052-aa76e52ff62e?auto=format&fit=crop&w=500&q=80" },
      { id: "pullover-hoodies", name: "Pullover Hoodies", image: "https://images.unsplash.com/photo-1509942774463-acf339cf87d5?auto=format&fit=crop&w=500&q=80" },
      { id: "printed-hoodies", name: "Graphic Hoodies", image: "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&w=500&q=80" }
    ]
  },
  {
    id: "shorts",
    name: "Shorts",
    image: "https://images.unsplash.com/photo-1591195853828-11db59a44f6b?auto=format&fit=crop&w=500&q=80",
    subcategories: [
      { id: "cotton-shorts", name: "Cotton Chino Shorts", image: "https://images.unsplash.com/photo-1591195853828-11db59a44f6b?auto=format&fit=crop&w=500&q=80" },
      { id: "denim-shorts", name: "Denim Shorts", image: "https://images.unsplash.com/photo-1565084888279-aca607ecce0c?auto=format&fit=crop&w=500&q=80" },
      { id: "sports-shorts", name: "Sports & Gym Shorts", image: "https://images.unsplash.com/photo-1539185441755-769473a23570?auto=format&fit=crop&w=500&q=80" }
    ]
  }
];

// Curated individual image pools per category
const IMG_POOLS = {
  shirts: [
    "https://images.unsplash.com/photo-1617137968427-85924c800a22?auto=format&fit=crop&w=700&q=80",
    "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=700&q=80",
    "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=700&q=80",
    "https://images.unsplash.com/photo-1620012253295-c15cc3e65df4?auto=format&fit=crop&w=700&q=80",
    "https://images.unsplash.com/photo-1588359348347-9bc6cbbb689e?auto=format&fit=crop&w=700&q=80",
    "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?auto=format&fit=crop&w=700&q=80",
    "https://images.unsplash.com/photo-1603252109303-2751441dd157?auto=format&fit=crop&w=700&q=80",
    "https://images.unsplash.com/photo-1563630423918-b58f07336ac9?auto=format&fit=crop&w=700&q=80"
  ],
  pants: [
    "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?auto=format&fit=crop&w=700&q=80",
    "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=700&q=80",
    "https://images.unsplash.com/photo-1517438476312-10d79c077509?auto=format&fit=crop&w=700&q=80",
    "https://images.unsplash.com/photo-1506629082955-511b1aa562c8?auto=format&fit=crop&w=700&q=80",
    "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?auto=format&fit=crop&w=700&q=80",
    "https://images.unsplash.com/photo-1584865288642-42078afe6942?auto=format&fit=crop&w=700&q=80",
    "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=700&q=80"
  ],
  tshirts: [
    "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=700&q=80",
    "https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=700&q=80",
    "https://images.unsplash.com/photo-1586363104862-3a5e2ab60d99?auto=format&fit=crop&w=700&q=80",
    "https://images.unsplash.com/photo-1503341504253-dff4815485f1?auto=format&fit=crop&w=700&q=80",
    "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&w=700&q=80",
    "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?auto=format&fit=crop&w=700&q=80",
    "https://images.unsplash.com/photo-1529374255404-311a2a4f1fd9?auto=format&fit=crop&w=700&q=80"
  ],
  trackpants: [
    "https://images.unsplash.com/photo-1552902865-b72c031ac5ea?auto=format&fit=crop&w=700&q=80",
    "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=700&q=80",
    "https://images.unsplash.com/photo-1483721310020-03333e577078?auto=format&fit=crop&w=700&q=80",
    "https://images.unsplash.com/photo-1580906853203-f493dc9ab29f?auto=format&fit=crop&w=700&q=80",
    "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=700&q=80",
    "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=700&q=80"
  ],
  hoodies: [
    "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=700&q=80",
    "https://images.unsplash.com/photo-1578768079052-aa76e52ff62e?auto=format&fit=crop&w=700&q=80",
    "https://images.unsplash.com/photo-1509942774463-acf339cf87d5?auto=format&fit=crop&w=700&q=80",
    "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&w=700&q=80",
    "https://images.unsplash.com/photo-1542327897-d73f4005b533?auto=format&fit=crop&w=700&q=80",
    "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=700&q=80"
  ],
  shorts: [
    "https://images.unsplash.com/photo-1591195853828-11db59a44f6b?auto=format&fit=crop&w=700&q=80",
    "https://images.unsplash.com/photo-1565084888279-aca607ecce0c?auto=format&fit=crop&w=700&q=80",
    "https://images.unsplash.com/photo-1539185441755-769473a23570?auto=format&fit=crop&w=700&q=80",
    "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?auto=format&fit=crop&w=700&q=80",
    "https://images.unsplash.com/photo-1598554747436-c9293d6a588f?auto=format&fit=crop&w=700&q=80",
    "https://images.unsplash.com/photo-1562157873-818bc0726f68?auto=format&fit=crop&w=700&q=80"
  ]
};

const SUBCATEGORY_PRODUCT_TEMPLATES = {
  "party-wear-shirts": [
    { name: "Midnight Satin Party Shirt", price: 1199, tag: "NEW" },
    { name: "Velvet Sheen Club Shirt", price: 1299, tag: "TRENDING" },
    { name: "Metallic Weave Evening Shirt", price: 1349, tag: "" },
    { name: "Slim Silk-Blend Party Shirt", price: 1149, tag: "BESTSELLER" },
    { name: "Mandarin Collar Cocktail Shirt", price: 1099, tag: "" },
    { name: "Wine Textured Celebration Shirt", price: 1249, tag: "NEW" }
  ],
  "lycra-shirts": [
    { name: "FlexFit 4-Way Lycra Shirt", price: 899, tag: "BESTSELLER" },
    { name: "Wrinkle-Free Stretch Shirt", price: 949, tag: "NEW" },
    { name: "Solid Navy Lycra Slim Shirt", price: 849, tag: "" },
    { name: "Charcoal Comfort Stretch Shirt", price: 999, tag: "TRENDING" },
    { name: "Olive Micro-Dot Lycra Shirt", price: 899, tag: "" },
    { name: "Ice Blue Active Lycra Shirt", price: 929, tag: "" }
  ],
  "formal-shirts": [
    { name: "Executive Crisp White Shirt", price: 949, tag: "BESTSELLER" },
    { name: "Giza Cotton Sky Blue Formal", price: 999, tag: "" },
    { name: "Oxford Pinstripe Office Shirt", price: 1099, tag: "NEW" },
    { name: "French Placket Tailored Shirt", price: 1049, tag: "" },
    { name: "Classic Checkered Formal Shirt", price: 899, tag: "" },
    { name: "Slate Grey Boardroom Shirt", price: 979, tag: "TRENDING" }
  ],
  "casual-shirts": [
    { name: "Urban Linen Sand Shirt", price: 799, tag: "SUMMER" },
    { name: "Washed Denim Casual Shirt", price: 999, tag: "NEW" },
    { name: "Resort Leaf Printed Shirt", price: 849, tag: "TRENDING" },
    { name: "Soft Flannel Check Shirt", price: 949, tag: "" },
    { name: "Mandarin Chambray Casual", price: 829, tag: "" },
    { name: "Relaxed Cuban Collar Shirt", price: 879, tag: "BESTSELLER" }
  ],
  "jeans": [
    { name: "Vintage Wash Slim Jeans", price: 1399, tag: "BESTSELLER" },
    { name: "Jet Black Stretch Denim", price: 1299, tag: "NEW" },
    { name: "Mid-Blue Tapered Jeans", price: 1349, tag: "" },
    { name: "Ice Blue Distressed Denim", price: 1499, tag: "TRENDING" },
    { name: "Raw Indigo Straight Jeans", price: 1449, tag: "" },
    { name: "Charcoal Whiskered Denim", price: 1399, tag: "" }
  ],
  "chinos": [
    { name: "Slim Tapered Khaki Chinos", price: 1149, tag: "TRENDING" },
    { name: "Navy Stretch Twill Chinos", price: 1199, tag: "BESTSELLER" },
    { name: "Olive Everyday Smart Chinos", price: 1099, tag: "" },
    { name: "Stone Beige Soft Chinos", price: 1149, tag: "NEW" },
    { name: "Charcoal Pleated Chinos", price: 1249, tag: "" },
    { name: "Sand Ankle-Fit Chinos", price: 1099, tag: "" }
  ],
  "cargo-pants": [
    { name: "6-Pocket Utility Olive Cargo", price: 1299, tag: "NEW" },
    { name: "Black Ripstop Street Cargo", price: 1349, tag: "TRENDING" },
    { name: "Sand Baggy Parachute Cargo", price: 1399, tag: "" },
    { name: "Cuffed Jogger Cargo Pant", price: 1199, tag: "BESTSELLER" },
    { name: "Slate Tactical Flap Cargo", price: 1299, tag: "" },
    { name: "Khaki Relaxed Fit Cargo", price: 1249, tag: "" }
  ],
  "formal-trousers": [
    { name: "Classic Black Formal Trouser", price: 1199, tag: "BESTSELLER" },
    { name: "Charcoal Wool-Blend Trouser", price: 1399, tag: "NEW" },
    { name: "Navy Slim Office Trouser", price: 1249, tag: "" },
    { name: "Pinstripe Tailored Trouser", price: 1349, tag: "TRENDING" },
    { name: "Ash Grey Pleated Trouser", price: 1299, tag: "" },
    { name: "Espresso Stretch Formal Pant", price: 1199, tag: "" }
  ],
  "oversize-tees": [
    { name: "240GSM Drop-Shoulder Tee", price: 599, tag: "NEW" },
    { name: "Boxy Acid-Wash Oversize Tee", price: 699, tag: "TRENDING" },
    { name: "Cream Heavyweight Street Tee", price: 649, tag: "BESTSELLER" },
    { name: "Sage Green Oversize Fit Tee", price: 599, tag: "" },
    { name: "Back-Print Urban Oversize Tee", price: 749, tag: "NEW" },
    { name: "Charcoal Terry Oversize Tee", price: 679, tag: "" }
  ],
  "polo-tees": [
    { name: "Classic Pique Navy Polo", price: 699, tag: "BESTSELLER" },
    { name: "Tipped Collar White Polo", price: 749, tag: "NEW" },
    { name: "Zipper Neck Knit Polo", price: 849, tag: "TRENDING" },
    { name: "Forest Green Cotton Polo", price: 699, tag: "" },
    { name: "Striped Contrast Collar Polo", price: 799, tag: "" },
    { name: "Maroon Soft-Touch Polo", price: 729, tag: "" }
  ],
  "round-neck": [
    { name: "100% Supima Cotton Crew Tee", price: 499, tag: "BESTSELLER" },
    { name: "Pure White Essential Tee", price: 449, tag: "" },
    { name: "Jet Black Everyday Crew Tee", price: 449, tag: "" },
    { name: "Heather Grey Soft-Wash Tee", price: 499, tag: "NEW" },
    { name: "Olive Ribbed Neck Tee", price: 529, tag: "" },
    { name: "Navy Stretch Jersey Tee", price: 499, tag: "" }
  ],
  "printed-tees": [
    { name: "Retro Typographic Graphic Tee", price: 649, tag: "TRENDING" },
    { name: "Minimalist Chest Emblem Tee", price: 599, tag: "NEW" },
    { name: "Street Art Back-Print Tee", price: 699, tag: "BESTSELLER" },
    { name: "Monochrome Abstract Tee", price: 629, tag: "" },
    { name: "Vintage Motorsport Graphic Tee", price: 749, tag: "" },
    { name: "Botanical Line-Art Tee", price: 649, tag: "" }
  ],
  "joggers": [
    { name: "Urban Fleece Cuffed Joggers", price: 849, tag: "BESTSELLER" },
    { name: "Olive Tapered Cotton Joggers", price: 899, tag: "NEW" },
    { name: "Black Zip-Pocket Joggers", price: 949, tag: "TRENDING" },
    { name: "Heather Grey Lounge Joggers", price: 799, tag: "" },
    { name: "Navy Contrast Stripe Joggers", price: 879, tag: "" },
    { name: "Stone Heavy Terry Joggers", price: 929, tag: "" }
  ],
  "lycra-tracks": [
    { name: "4-Way Stretch Lycra Track", price: 749, tag: "ACTIVE" },
    { name: "Quick-Dry Gym Lycra Track", price: 799, tag: "BESTSELLER" },
    { name: "Reflective Trim Lycra Track", price: 849, tag: "NEW" },
    { name: "Navy NS Lycra Travel Track", price: 729, tag: "" },
    { name: "Charcoal Zip-Ankle Lycra", price: 829, tag: "" },
    { name: "Black Pro-Flex Lycra Track", price: 779, tag: "" }
  ],
  "slim-tracks": [
    { name: "Slim Fit Cotton Track Pant", price: 699, tag: "" },
    { name: "Tapered Athleisure Track", price: 799, tag: "NEW" },
    { name: "Side-Panel Mesh Track Pant", price: 749, tag: "TRENDING" },
    { name: "Midnight Blue Slim Track", price: 729, tag: "" },
    { name: "Ash Grey Everyday Track", price: 699, tag: "BESTSELLER" },
    { name: "Olive Minimalist Slim Track", price: 759, tag: "" }
  ],
  "oversize-hoodies": [
    { name: "320GSM Oatmeal Fleece Hoodie", price: 1299, tag: "BESTSELLER" },
    { name: "Slate Blue Drop-Shoulder Hoodie", price: 1349, tag: "NEW" },
    { name: "Jet Black Heavyweight Hoodie", price: 1299, tag: "TRENDING" },
    { name: "Sage Olive Boxy Hoodie", price: 1399, tag: "" },
    { name: "Washed Charcoal Street Hoodie", price: 1449, tag: "" },
    { name: "Mocha Brown Oversize Hoodie", price: 1349, tag: "" }
  ],
  "zip-hoodies": [
    { name: "Tech Interlock Zip-Up Hoodie", price: 1449, tag: "NEW" },
    { name: "Classic Black Full-Zip Hoodie", price: 1299, tag: "BESTSELLER" },
    { name: "Stone Grey Fleece Zip Hoodie", price: 1349, tag: "" },
    { name: "Navy Athletic Zip Hoodie", price: 1399, tag: "TRENDING" },
    { name: "Heather Ash Split-Zip Hoodie", price: 1249, tag: "" },
    { name: "Olive Utility Zip Hoodie", price: 1429, tag: "" }
  ],
  "pullover-hoodies": [
    { name: "Essential Cotton Pullover", price: 1099, tag: "BESTSELLER" },
    { name: "Forest Green Cozy Pullover", price: 1149, tag: "" },
    { name: "Cream Waffle-Knit Pullover", price: 1199, tag: "NEW" },
    { name: "Navy Kangaroo-Pocket Hoodie", price: 1099, tag: "" },
    { name: "Maroon Brushed Fleece Hoodie", price: 1149, tag: "" },
    { name: "Steel Grey Everyday Pullover", price: 1049, tag: "" }
  ],
  "printed-hoodies": [
    { name: "Mountain Graphic Fleece Hoodie", price: 1399, tag: "TRENDING" },
    { name: "Tokyo Street Back-Print Hoodie", price: 1499, tag: "NEW" },
    { name: "Minimalist Crest Logo Hoodie", price: 1299, tag: "BESTSELLER" },
    { name: "Abstract Wave Print Hoodie", price: 1349, tag: "" },
    { name: "Retro Varsity Patch Hoodie", price: 1449, tag: "" },
    { name: "Monochrome Typo Hoodie", price: 1399, tag: "" }
  ],
  "cotton-shorts": [
    { name: "Tailored Sand Chino Shorts", price: 649, tag: "SUMMER" },
    { name: "Navy Stretch Cotton Shorts", price: 649, tag: "BESTSELLER" },
    { name: "Olive Everyday Chino Shorts", price: 629, tag: "" },
    { name: "White Resort Cotton Shorts", price: 679, tag: "NEW" },
    { name: "Khaki Drawstring Shorts", price: 599, tag: "" },
    { name: "Charcoal Twill Walking Shorts", price: 649, tag: "" }
  ],
  "denim-shorts": [
    { name: "Vintage Blue Denim Shorts", price: 749, tag: "TRENDING" },
    { name: "Raw-Hem Light Wash Shorts", price: 799, tag: "NEW" },
    { name: "Jet Black Stretch Jean Shorts", price: 749, tag: "BESTSELLER" },
    { name: "Distressed Indigo Denim Shorts", price: 829, tag: "" },
    { name: "Classic Mid-Rise Jean Shorts", price: 699, tag: "" },
    { name: "Grey Washed Denim Shorts", price: 749, tag: "" }
  ],
  "sports-shorts": [
    { name: "Dry-Fit Graphite Gym Shorts", price: 549, tag: "ACTIVE" },
    { name: "2-in-1 Compression Run Shorts", price: 699, tag: "NEW" },
    { name: "Black Mesh-Panel Shorts", price: 529, tag: "BESTSELLER" },
    { name: "Navy Quick-Dry Training Shorts", price: 549, tag: "" },
    { name: "Zip-Pocket Tempo Shorts", price: 599, tag: "TRENDING" },
    { name: "Slate Lightweight Court Shorts", price: 579, tag: "" }
  ]
};

const DEFAULT_PRODUCTS = [];

DEFAULT_CATEGORIES.forEach((cat) => {
  const pool = IMG_POOLS[cat.id] || [];
  const defaultSizes = cat.id === "pants" || cat.id === "shorts" ? ["30", "32", "34", "36"] : ["S", "M", "L", "XL", "XXL"];

  cat.subcategories.forEach((sub, subIdx) => {
    const items = SUBCATEGORY_PRODUCT_TEMPLATES[sub.id] || [];
    items.forEach((item, idx) => {
      const img1 = pool[(subIdx * 2 + idx) % pool.length];
      const img2 = pool[(subIdx * 2 + idx + 1) % pool.length];
      const img3 = pool[(subIdx * 2 + idx + 2) % pool.length];

      DEFAULT_PRODUCTS.push({
        id: `${sub.id}-${idx + 1}`,
        name: item.name,
        category: cat.id,
        subcategory: sub.id,
        subcategoryLabel: sub.name,
        price: item.price,
        mrp: item.price + 500,
        rating: Number((4.6 + ((idx + subIdx) % 4) * 0.1).toFixed(1)),
        reviews: 78 + ((idx * 37 + subIdx * 23) % 210),
        tag: item.tag,
        sizes: defaultSizes,
        description: `Crafted for comfort and style in our ${sub.name} collection. Premium breathable fabric with tailored Super Collections fit.`,
        variants: [
          { color: "Primary", image: img1 },
          { color: "Slate", image: img2 },
          { color: "Classic", image: img3 }
        ]
      });
    });
  });
});

const DEFAULT_COUPONS = [
  { code: "SUPER10", type: "percent", value: 10, label: "10% OFF" },
  { code: "WELCOME100", type: "flat", value: 100, label: "₹100 OFF" },
  { code: "FESTIVE20", type: "percent", value: 20, label: "20% OFF" }
];

// LocalStorage Backend Layer (until WordPress + WooCommerce Phase 2)
const DB_KEYS = {
  HERO: "sc_hero_slides_v1",
  CATEGORIES: "sc_categories_v1",
  PRODUCTS: "sc_products_v1",
  COUPONS: "sc_coupons_v1",
  ORDERS: "sc_orders_v1"
};

function loadDB(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return JSON.parse(JSON.stringify(fallback));
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : JSON.parse(JSON.stringify(fallback));
  } catch {
    return JSON.parse(JSON.stringify(fallback));
  }
}

function saveDB(key, data) {
  localStorage.setItem(key, JSON.stringify(data));
}

const StoreDB = {
  getHeroSlides: () => loadDB(DB_KEYS.HERO, DEFAULT_HERO_SLIDES),
  saveHeroSlides: (list) => saveDB(DB_KEYS.HERO, list),
  getCategories: () => loadDB(DB_KEYS.CATEGORIES, DEFAULT_CATEGORIES),
  saveCategories: (list) => saveDB(DB_KEYS.CATEGORIES, list),
  getProducts: () => loadDB(DB_KEYS.PRODUCTS, DEFAULT_PRODUCTS),
  saveProducts: (list) => saveDB(DB_KEYS.PRODUCTS, list),
  getCoupons: () => loadDB(DB_KEYS.COUPONS, DEFAULT_COUPONS),
  saveCoupons: (list) => saveDB(DB_KEYS.COUPONS, list),
  getOrders: () => loadDB(DB_KEYS.ORDERS, []),
  saveOrder: (order) => {
    const orders = loadDB(DB_KEYS.ORDERS, []);
    orders.unshift(order);
    saveDB(DB_KEYS.ORDERS, orders);
    return orders;
  },
  resetAll: () => {
    Object.values(DB_KEYS).forEach((k) => localStorage.removeItem(k));
  }
};

let HERO_SLIDES = StoreDB.getHeroSlides();
let CATEGORIES = StoreDB.getCategories();
let PRODUCTS = StoreDB.getProducts();
let COUPONS = StoreDB.getCoupons();
