/**
 * Super Collections — Storefront Data
 * Structured for easy migration to WordPress + WooCommerce categories & products.
 */

const HERO_SLIDES = [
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

const CATEGORIES = [
  {
    id: "shirts",
    name: "Shirts",
    image: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=300&q=80",
    subcategories: [
      { id: "party-wear-shirts", name: "Party Wear Shirts", image: "https://images.unsplash.com/photo-1617137968427-85924c800a22?auto=format&fit=crop&w=300&q=80" },
      { id: "lycra-shirts", name: "Lycra Shirts", image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=300&q=80" },
      { id: "formal-shirts", name: "Formal Shirts", image: "https://images.unsplash.com/photo-1620012253295-c15cc3e65df4?auto=format&fit=crop&w=300&q=80" },
      { id: "casual-shirts", name: "Casual Shirts", image: "https://images.unsplash.com/photo-1588359348347-9bc6cbbb689e?auto=format&fit=crop&w=300&q=80" }
    ]
  },
  {
    id: "pants",
    name: "Pants",
    image: "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?auto=format&fit=crop&w=300&q=80",
    subcategories: [
      { id: "jeans", name: "Denim Jeans", image: "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=300&q=80" },
      { id: "chinos", name: "Slim Chinos", image: "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?auto=format&fit=crop&w=300&q=80" },
      { id: "cargo-pants", name: "Cargo Pants", image: "https://images.unsplash.com/photo-1517438476312-10d79c077509?auto=format&fit=crop&w=300&q=80" },
      { id: "formal-trousers", name: "Formal Trousers", image: "https://images.unsplash.com/photo-1506629082955-511b1aa562c8?auto=format&fit=crop&w=300&q=80" }
    ]
  },
  {
    id: "tshirts",
    name: "T-Shirts",
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=300&q=80",
    subcategories: [
      { id: "oversize-tees", name: "Oversize T-Shirts", image: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=300&q=80" },
      { id: "polo-tees", name: "Polo T-Shirts", image: "https://images.unsplash.com/photo-1586363104862-3a5e2ab60d99?auto=format&fit=crop&w=300&q=80" },
      { id: "round-neck", name: "Round Neck Tees", image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=300&q=80" },
      { id: "printed-tees", name: "Graphic Printed", image: "https://images.unsplash.com/photo-1503341504253-dff4815485f1?auto=format&fit=crop&w=300&q=80" }
    ]
  },
  {
    id: "trackpants",
    name: "Track Pants",
    image: "https://images.unsplash.com/photo-1552902865-b72c031ac5ea?auto=format&fit=crop&w=300&q=80",
    subcategories: [
      { id: "joggers", name: "Cuffed Joggers", image: "https://images.unsplash.com/photo-1552902865-b72c031ac5ea?auto=format&fit=crop&w=300&q=80" },
      { id: "lycra-tracks", name: "4-Way Lycra Tracks", image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=300&q=80" },
      { id: "slim-tracks", name: "Slim Fit Tracks", image: "https://images.unsplash.com/photo-1483721310020-03333e577078?auto=format&fit=crop&w=300&q=80" }
    ]
  },
  {
    id: "hoodies",
    name: "Hoodies",
    image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=300&q=80",
    subcategories: [
      { id: "oversize-hoodies", name: "Oversize Hoodies", image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=300&q=80" },
      { id: "zip-hoodies", name: "Zip Up Hoodies", image: "https://images.unsplash.com/photo-1578768079052-aa76e52ff62e?auto=format&fit=crop&w=300&q=80" },
      { id: "pullover-hoodies", name: "Pullover Hoodies", image: "https://images.unsplash.com/photo-1509942774463-acf339cf87d5?auto=format&fit=crop&w=300&q=80" },
      { id: "printed-hoodies", name: "Graphic Hoodies", image: "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&w=300&q=80" }
    ]
  },
  {
    id: "shorts",
    name: "Shorts",
    image: "https://images.unsplash.com/photo-1591195853828-11db59a44f6b?auto=format&fit=crop&w=300&q=80",
    subcategories: [
      { id: "cotton-shorts", name: "Cotton Chino Shorts", image: "https://images.unsplash.com/photo-1591195853828-11db59a44f6b?auto=format&fit=crop&w=300&q=80" },
      { id: "denim-shorts", name: "Denim Shorts", image: "https://images.unsplash.com/photo-1565084888279-aca607ecce0c?auto=format&fit=crop&w=300&q=80" },
      { id: "sports-shorts", name: "Sports & Gym Shorts", image: "https://images.unsplash.com/photo-1539185441755-769473a23570?auto=format&fit=crop&w=300&q=80" }
    ]
  }
];

const PRODUCTS = [
  // SHIRTS
  {
    id: "p1",
    name: "Midnight Satin Party Shirt",
    category: "shirts",
    subcategory: "party-wear-shirts",
    subcategoryLabel: "Party Wear Shirts",
    price: 1199,
    mrp: 1799,
    rating: 4.9,
    reviews: 184,
    tag: "NEW",
    sizes: ["S", "M", "L", "XL", "XXL"],
    description: "Silky-smooth stretch satin blend tailored for evening parties and celebrations. Crisp collar with a subtle sheen.",
    variants: [
      { color: "Ivory White", image: "https://images.unsplash.com/photo-1617137968427-85924c800a22?auto=format&fit=crop&w=700&q=80" },
      { color: "Jet Black", image: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=700&q=80" },
      { color: "Slate Blue", image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=700&q=80" }
    ]
  },
  {
    id: "p2",
    name: "FlexFit Lycra Stretch Shirt",
    category: "shirts",
    subcategory: "lycra-shirts",
    subcategoryLabel: "Lycra Shirts",
    price: 899,
    mrp: 1399,
    rating: 4.8,
    reviews: 210,
    tag: "BESTSELLER",
    sizes: ["S", "M", "L", "XL", "XXL"],
    description: "4-way stretch breathable Lycra cotton shirt that moves with you all day without wrinkling.",
    variants: [
      { color: "Ocean Blue", image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=700&q=80" },
      { color: "Charcoal", image: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=700&q=80" }
    ]
  },
  {
    id: "p3",
    name: "Executive Crisp Formal Shirt",
    category: "shirts",
    subcategory: "formal-shirts",
    subcategoryLabel: "Formal Shirts",
    price: 949,
    mrp: 1499,
    rating: 4.7,
    reviews: 142,
    tag: "",
    sizes: ["M", "L", "XL", "XXL"],
    description: "100% Giza cotton formal shirt with structured collar and clean french placket for office & meetings.",
    variants: [
      { color: "Classic White", image: "https://images.unsplash.com/photo-1620012253295-c15cc3e65df4?auto=format&fit=crop&w=700&q=80" },
      { color: "Sky Blue", image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=700&q=80" }
    ]
  },
  {
    id: "p4",
    name: "Urban Linen Casual Shirt",
    category: "shirts",
    subcategory: "casual-shirts",
    subcategoryLabel: "Casual Shirts",
    price: 799,
    mrp: 1299,
    rating: 4.8,
    reviews: 96,
    tag: "SUMMER",
    sizes: ["S", "M", "L", "XL"],
    description: "Lightweight cotton-linen casual shirt with relaxed cuffs, ideal for weekend outings.",
    variants: [
      { color: "Sand Beige", image: "https://images.unsplash.com/photo-1588359348347-9bc6cbbb689e?auto=format&fit=crop&w=700&q=80" },
      { color: "Olive", image: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=700&q=80" }
    ]
  },

  // PANTS
  {
    id: "p5",
    name: "Slim Tapered Stretch Chinos",
    category: "pants",
    subcategory: "chinos",
    subcategoryLabel: "Slim Chinos",
    price: 1149,
    mrp: 1699,
    rating: 4.8,
    reviews: 165,
    tag: "TRENDING",
    sizes: ["30", "32", "34", "36"],
    description: "Soft-washed twill chinos with 2% elastane for effortless stretch and a sharp tapered leg.",
    variants: [
      { color: "Khaki", image: "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?auto=format&fit=crop&w=700&q=80" },
      { color: "Navy", image: "https://images.unsplash.com/photo-1506629082955-511b1aa562c8?auto=format&fit=crop&w=700&q=80" }
    ]
  },
  {
    id: "p6",
    name: "6-Pocket Utility Cargo Pants",
    category: "pants",
    subcategory: "cargo-pants",
    subcategoryLabel: "Cargo Pants",
    price: 1299,
    mrp: 1899,
    rating: 4.7,
    reviews: 118,
    tag: "NEW",
    sizes: ["30", "32", "34", "36"],
    description: "Heavy-duty ripstop cotton cargos with gusseted flap pockets and relaxed street fit.",
    variants: [
      { color: "Olive", image: "https://images.unsplash.com/photo-1517438476312-10d79c077509?auto=format&fit=crop&w=700&q=80" },
      { color: "Stone", image: "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?auto=format&fit=crop&w=700&q=80" }
    ]
  },
  {
    id: "p7",
    name: "Vintage Wash Denim Jeans",
    category: "pants",
    subcategory: "jeans",
    subcategoryLabel: "Denim Jeans",
    price: 1399,
    mrp: 2199,
    rating: 4.9,
    reviews: 274,
    tag: "BESTSELLER",
    sizes: ["30", "32", "34", "36"],
    description: "Classic mid-rise stretch denim with subtle whiskering and reinforced stitching.",
    variants: [
      { color: "Indigo", image: "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=700&q=80" },
      { color: "Dark Blue", image: "https://images.unsplash.com/photo-1506629082955-511b1aa562c8?auto=format&fit=crop&w=700&q=80" }
    ]
  },

  // T-SHIRTS
  {
    id: "p8",
    name: "Heavyweight Drop-Shoulder Tee",
    category: "tshirts",
    subcategory: "oversize-tees",
    subcategoryLabel: "Oversize T-Shirts",
    price: 599,
    mrp: 999,
    rating: 4.9,
    reviews: 312,
    tag: "NEW",
    sizes: ["S", "M", "L", "XL"],
    description: "240 GSM combed cotton oversized t-shirt with thick ribbed collar and boxy streetwear drape.",
    variants: [
      { color: "Off White", image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=700&q=80" },
      { color: "Heather Grey", image: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=700&q=80" },
      { color: "Charcoal", image: "https://images.unsplash.com/photo-1503341504253-dff4815485f1?auto=format&fit=crop&w=700&q=80" }
    ]
  },
  {
    id: "p9",
    name: "Classic Pique Polo T-Shirt",
    category: "tshirts",
    subcategory: "polo-tees",
    subcategoryLabel: "Polo T-Shirts",
    price: 699,
    mrp: 1099,
    rating: 4.7,
    reviews: 129,
    tag: "",
    sizes: ["S", "M", "L", "XL", "XXL"],
    description: "Breathable honeycomb pique knit polo with contrast tipping on the collar.",
    variants: [
      { color: "Navy", image: "https://images.unsplash.com/photo-1586363104862-3a5e2ab60d99?auto=format&fit=crop&w=700&q=80" },
      { color: "White", image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=700&q=80" }
    ]
  },

  // TRACK PANTS
  {
    id: "p10",
    name: "4-Way Stretch Lycra Track Pant",
    category: "trackpants",
    subcategory: "lycra-tracks",
    subcategoryLabel: "4-Way Lycra Tracks",
    price: 749,
    mrp: 1199,
    rating: 4.8,
    reviews: 198,
    tag: "ACTIVE",
    sizes: ["S", "M", "L", "XL", "XXL"],
    description: "Ultra-flexible quick-dry Lycra track pant with zippered pockets for gym, travel, and daily wear.",
    variants: [
      { color: "Slate Black", image: "https://images.unsplash.com/photo-1552902865-b72c031ac5ea?auto=format&fit=crop&w=700&q=80" },
      { color: "Ash Grey", image: "https://images.unsplash.com/photo-1483721310020-03333e577078?auto=format&fit=crop&w=700&q=80" }
    ]
  },
  {
    id: "p11",
    name: "Urban Fleece Cuffed Joggers",
    category: "trackpants",
    subcategory: "joggers",
    subcategoryLabel: "Cuffed Joggers",
    price: 849,
    mrp: 1299,
    rating: 4.7,
    reviews: 87,
    tag: "",
    sizes: ["M", "L", "XL"],
    description: "Soft brushed cotton-fleece joggers with elastic ankle cuffs and drawstring waist.",
    variants: [
      { color: "Heather Charcoal", image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=700&q=80" }
    ]
  },

  // HOODIES (Reference Image 2 Hero)
  {
    id: "p12",
    name: "Oversize Fleece Hoodie",
    category: "hoodies",
    subcategory: "oversize-hoodies",
    subcategoryLabel: "Oversize Hoodies",
    price: 1299,
    mrp: 1999,
    rating: 4.8,
    reviews: 256,
    tag: "BESTSELLER",
    sizes: ["S", "M", "L", "XL"],
    description: "320 GSM super-soft brushed fleece hoodie with double-lined hood, kangaroo pocket, and relaxed drop shoulders.",
    variants: [
      { color: "Oatmeal Cream", image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=700&q=80" },
      { color: "Slate Blue", image: "https://images.unsplash.com/photo-1578768079052-aa76e52ff62e?auto=format&fit=crop&w=700&q=80" },
      { color: "Jet Black", image: "https://images.unsplash.com/photo-1509942774463-acf339cf87d5?auto=format&fit=crop&w=700&q=80" },
      { color: "Sage Olive", image: "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&w=700&q=80" }
    ]
  },
  {
    id: "p13",
    name: "Tech Zip-Up Hoodie",
    category: "hoodies",
    subcategory: "zip-hoodies",
    subcategoryLabel: "Zip Up Hoodies",
    price: 1449,
    mrp: 2199,
    rating: 4.7,
    reviews: 118,
    tag: "NEW",
    sizes: ["M", "L", "XL", "XXL"],
    description: "Clean full-zip hoodie with matte metal zipper and structured interlock knit fabric.",
    variants: [
      { color: "Midnight Black", image: "https://images.unsplash.com/photo-1578768079052-aa76e52ff62e?auto=format&fit=crop&w=700&q=80" },
      { color: "Stone", image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=700&q=80" }
    ]
  },

  // SHORTS
  {
    id: "p14",
    name: "Tailored Cotton Chino Shorts",
    category: "shorts",
    subcategory: "cotton-shorts",
    subcategoryLabel: "Cotton Chino Shorts",
    price: 649,
    mrp: 999,
    rating: 4.8,
    reviews: 134,
    tag: "SUMMER",
    sizes: ["30", "32", "34", "36"],
    description: "Above-the-knee stretch cotton shorts built for warm weather comfort and clean styling.",
    variants: [
      { color: "Sand", image: "https://images.unsplash.com/photo-1591195853828-11db59a44f6b?auto=format&fit=crop&w=700&q=80" },
      { color: "Denim Blue", image: "https://images.unsplash.com/photo-1565084888279-aca607ecce0c?auto=format&fit=crop&w=700&q=80" }
    ]
  },
  {
    id: "p15",
    name: "Dry-Fit Gym & Sports Shorts",
    category: "shorts",
    subcategory: "sports-shorts",
    subcategoryLabel: "Sports & Gym Shorts",
    price: 549,
    mrp: 899,
    rating: 4.7,
    reviews: 92,
    tag: "",
    sizes: ["S", "M", "L", "XL"],
    description: "Moisture-wicking athletic shorts with side mesh panels and secure zip pocket.",
    variants: [
      { color: "Graphite", image: "https://images.unsplash.com/photo-1539185441755-769473a23570?auto=format&fit=crop&w=700&q=80" }
    ]
  }
];
