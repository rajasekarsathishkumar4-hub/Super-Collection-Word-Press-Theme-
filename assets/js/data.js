/**
 * Super Collections — Live Storefront Data (Imported from supercollections.in)
 * 5 Main Categories: Shirts, Pants, T-Shirts, Track Pants, Shorts
 */

const DEFAULT_HERO_SLIDES = [
  {
    "id": "slide-shirts",
    "badge": "NEW",
    "verticalTag": "Super Collections",
    "title": "Shirts",
    "startPrice": 289,
    "category": "shirts",
    "image": "assets/img/hero/slide-shirts.webp"
  },
  {
    "id": "slide-shirts-2",
    "badge": "TRENDING",
    "verticalTag": "Chava Shirts",
    "title": "Chava Shirts",
    "startPrice": 349,
    "category": "shirts",
    "subcategory": "chava-shirts",
    "image": "assets/img/hero/slide-shirts-2.webp"
  },
  {
    "id": "slide-pants",
    "badge": "NEW",
    "verticalTag": "Super Collections",
    "title": "Pants",
    "startPrice": 549,
    "category": "pants",
    "image": "assets/img/hero/slide-pants.webp"
  },
  {
    "id": "slide-pants-2",
    "badge": "TRENDING",
    "verticalTag": "Jeans Pant",
    "title": "Jeans Pant",
    "startPrice": 599,
    "category": "pants",
    "subcategory": "jeans-pant",
    "image": "assets/img/hero/slide-pants-2.webp"
  },
  {
    "id": "slide-hoodies",
    "badge": "NEW",
    "verticalTag": "Winter Collection",
    "title": "Hoodies",
    "startPrice": 199,
    "category": "hoodies",
    "image": "assets/img/hero/slide-hoodies.webp"
  },
  {
    "id": "slide-tshirts",
    "badge": "NEW",
    "verticalTag": "Super Collections",
    "title": "T-Shirts",
    "startPrice": 199,
    "category": "tshirts",
    "image": "assets/img/hero/slide-tshirts.webp"
  },
  {
    "id": "slide-tshirts-2",
    "badge": "TRENDING",
    "verticalTag": "Polo T-Shirts",
    "title": "Polo T-Shirts",
    "startPrice": 199,
    "category": "tshirts",
    "subcategory": "polo-tees",
    "image": "assets/img/hero/slide-tshirts-2.webp"
  },
  {
    "id": "slide-trackpants",
    "badge": "NEW",
    "verticalTag": "Super Collections",
    "title": "Track Pants",
    "startPrice": 189,
    "category": "trackpants",
    "image": "assets/img/hero/slide-trackpants.webp"
  },
  {
    "id": "slide-trackpants-2",
    "badge": "TRENDING",
    "verticalTag": "Lycra Track Pants",
    "title": "Lycra Track Pants",
    "startPrice": 299,
    "category": "trackpants",
    "subcategory": "lycra-track-pant",
    "image": "assets/img/hero/slide-trackpants-2.webp"
  },
  {
    "id": "slide-shorts",
    "badge": "NEW",
    "verticalTag": "Super Collections",
    "title": "Shorts",
    "startPrice": 119,
    "category": "shorts",
    "image": "assets/img/hero/slide-shorts.webp"
  },
  {
    "id": "slide-shorts-2",
    "badge": "TRENDING",
    "verticalTag": "Lycra Shorts",
    "title": "Lycra Shorts",
    "startPrice": 119,
    "category": "shorts",
    "subcategory": "lycra-shorts",
    "image": "assets/img/hero/slide-shorts-2.webp"
  }
];

const DEFAULT_CATEGORIES = [
  {
    "id": "shirts",
    "name": "Shirts",
    "image": "assets/img/products/bece4267a087.webp",
    "subcategories": [
      {
        "id": "chinese-collar-shirt",
        "name": "Chinese Collar Shirts",
        "image": "assets/img/products/bece4267a087.webp"
      },
      {
        "id": "chava-shirts",
        "name": "Chava Shirts",
        "image": "assets/img/products/ee6a2d107edc.webp"
      },
      {
        "id": "double-pocket-shirt",
        "name": "Double Pocket Shirts",
        "image": "assets/img/products/13d74f569a0e.webp"
      },
      {
        "id": "plain-shirts",
        "name": "Plain & Linen Shirts",
        "image": "assets/img/products/da38664c34a4.webp"
      },
      {
        "id": "party-wear-shirts",
        "name": "Party Wear Shirts",
        "image": "assets/img/products/535fd6614498.webp"
      },
      {
        "id": "korean-linen-shirts",
        "name": "Korean Linen Shirts",
        "image": "assets/img/products/80f4401035ac.webp"
      },
      {
        "id": "oxford-shirts",
        "name": "Oxford Shirts",
        "image": "assets/img/products/9981e9b0a286.webp"
      },
      {
        "id": "stripe-shirts",
        "name": "Stripe Shirts",
        "image": "assets/img/products/ef51e2af48e9.webp"
      }
    ]
  },
  {
    "id": "pants",
    "name": "Pants",
    "image": "assets/img/products/38c65b5550c7.webp",
    "subcategories": [
      {
        "id": "cargo-pants",
        "name": "Cargo Pants",
        "image": "assets/img/products/38c65b5550c7.webp"
      },
      {
        "id": "jeans-pant",
        "name": "Jeans Pant",
        "image": "assets/img/products/ebfc5d17e980.webp"
      },
      {
        "id": "bootcut-pants",
        "name": "Bootcut Pants",
        "image": "assets/img/products/49e7cbc4dd60.webp"
      },
      {
        "id": "linen-pants",
        "name": "Linen Pants",
        "image": "assets/img/products/fe63d323d9ad.webp"
      },
      {
        "id": "mom-fit-pant",
        "name": "Mom Fit Pants",
        "image": "assets/img/products/3130ae82e4c9.webp"
      },
      {
        "id": "traveller-pant",
        "name": "Traveller Pants",
        "image": "assets/img/products/de0676b21bc6.webp"
      }
    ]
  },
  {
    "id": "tshirts",
    "name": "T-Shirts",
    "image": "assets/img/products/303d5f1799bb.webp",
    "subcategories": [
      {
        "id": "acid-wash-tees",
        "name": "Acid Wash T-Shirts",
        "image": "assets/img/products/303d5f1799bb.webp"
      },
      {
        "id": "polo-tees",
        "name": "Polo T-Shirts",
        "image": "assets/img/products/00e46dd3d704.webp"
      },
      {
        "id": "full-hand-tees",
        "name": "Full Hand T-Shirts",
        "image": "assets/img/products/546a361f2559.webp"
      },
      {
        "id": "collar-tees",
        "name": "Collar T-Shirts",
        "image": "assets/img/products/0a6bdcba610a.webp"
      },
      {
        "id": "stripe-tees",
        "name": "Stripe T-Shirts",
        "image": "assets/img/products/ef5093a72f35.webp"
      },
      {
        "id": "printed-tees",
        "name": "Printed T-Shirts",
        "image": "assets/img/products/2c8eef8cbe7a.webp"
      },
      {
        "id": "zipper-tees",
        "name": "Zipper T-Shirts",
        "image": "assets/img/products/f1cf8bd4fff5.webp"
      },
      {
        "id": "fifa-tees",
        "name": "FIFA T-Shirts",
        "image": "assets/img/products/83ccc7482f61.webp"
      }
    ]
  },
  {
    "id": "trackpants",
    "name": "Track Pants",
    "image": "assets/img/products/0255af4068fc.webp",
    "subcategories": [
      {
        "id": "cargo-track-pants",
        "name": "Cargo Track Pants",
        "image": "assets/img/products/0255af4068fc.webp"
      },
      {
        "id": "lycra-track-pant",
        "name": "Lycra Track Pants",
        "image": "assets/img/products/2367af63038a.webp"
      },
      {
        "id": "popcorn-track-pant",
        "name": "Popcorn Track Pants",
        "image": "assets/img/products/a79f4a35ae51.webp"
      },
      {
        "id": "baggy-track-pants",
        "name": "Baggy Track Pants",
        "image": "assets/img/products/399bbc048371.webp"
      }
    ]
  },
  {
    "id": "hoodies",
    "name": "Hoodies",
    "image": "assets/img/products/1885e3416ce0.webp",
    "subcategories": [
      {
        "id": "classic-hoodies",
        "name": "Classic Hoodies",
        "image": "assets/img/products/1885e3416ce0.webp"
      },
      {
        "id": "fifa-hoodies",
        "name": "FIFA Hoodies",
        "image": "assets/img/products/5c387d5224be.webp"
      }
    ]
  },
  {
    "id": "shorts",
    "name": "Shorts",
    "image": "assets/img/products/eb8992b97e6c.webp",
    "subcategories": [
      {
        "id": "max-shorts",
        "name": "Max Shorts",
        "image": "assets/img/products/eb8992b97e6c.webp"
      },
      {
        "id": "lycra-shorts",
        "name": "Lycra Shorts",
        "image": "assets/img/products/0007174bc156.webp"
      }
    ]
  },
  {
    "id": "winter-rain",
    "name": "Caps & Rainwear",
    "image": "assets/img/products/e08f54dab7d0.webp",
    "subcategories": [
      {
        "id": "winter-caps",
        "name": "Winter Caps",
        "image": "assets/img/products/e08f54dab7d0.webp"
      },
      {
        "id": "rain-coats",
        "name": "Rain Coats",
        "image": "assets/img/products/f8d5c26bf761.webp"
      }
    ]
  }
];

const DEFAULT_PRODUCTS = [
  {
    "id": "sc-23841-chinese-collar-shirt",
    "name": "Chinese Collar Shirt \u2013 Lemon Yellow",
    "category": "shirts",
    "subcategory": "chinese-collar-shirt",
    "subcategoryLabel": "Chinese Collar Shirts",
    "price": 299,
    "mrp": 699,
    "rating": 4.6,
    "reviews": 175,
    "tag": "NEW",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "description": "Premium Chinese Collar Shirts from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/bece4267a087.webp"
      },
      {
        "color": "Style 2",
        "image": "assets/img/products/157b3c1a77de.webp"
      }
    ]
  },
  {
    "id": "sc-23810-chinese-collar-shirt",
    "name": "Chinese Collar Shirt \u2013 Sea Green",
    "category": "shirts",
    "subcategory": "chinese-collar-shirt",
    "subcategoryLabel": "Chinese Collar Shirts",
    "price": 299,
    "mrp": 699,
    "rating": 4.7,
    "reviews": 144,
    "tag": "BESTSELLER",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "description": "Premium Chinese Collar Shirts from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/43c258716dbb.webp"
      },
      {
        "color": "Style 2",
        "image": "assets/img/products/157b3c1a77de.webp"
      }
    ]
  },
  {
    "id": "sc-23809-chinese-collar-shirt",
    "name": "Chinese Collar Shirt \u2013 Beige",
    "category": "shirts",
    "subcategory": "chinese-collar-shirt",
    "subcategoryLabel": "Chinese Collar Shirts",
    "price": 299,
    "mrp": 699,
    "rating": 4.8,
    "reviews": 143,
    "tag": "",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "description": "Premium Chinese Collar Shirts from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/05effdee9dcc.webp"
      },
      {
        "color": "Style 2",
        "image": "assets/img/products/157b3c1a77de.webp"
      }
    ]
  },
  {
    "id": "sc-23808-chinese-collar-shirt",
    "name": "Chinese Collar Shirt \u2013 Purple",
    "category": "shirts",
    "subcategory": "chinese-collar-shirt",
    "subcategoryLabel": "Chinese Collar Shirts",
    "price": 299,
    "mrp": 699,
    "rating": 4.9,
    "reviews": 142,
    "tag": "",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "description": "Premium Chinese Collar Shirts from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/41884c78b535.webp"
      },
      {
        "color": "Style 2",
        "image": "assets/img/products/157b3c1a77de.webp"
      }
    ]
  },
  {
    "id": "sc-23807-chinese-collar-shirt",
    "name": "Chinese Collar Shirt \u2013 Light Grey",
    "category": "shirts",
    "subcategory": "chinese-collar-shirt",
    "subcategoryLabel": "Chinese Collar Shirts",
    "price": 299,
    "mrp": 699,
    "rating": 4.6,
    "reviews": 141,
    "tag": "",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "description": "Premium Chinese Collar Shirts from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/f77a9cd5946f.webp"
      },
      {
        "color": "Style 2",
        "image": "assets/img/products/157b3c1a77de.webp"
      }
    ]
  },
  {
    "id": "sc-23806-chinese-collar-shirt",
    "name": "Chinese Collar Shirt \u2013 Mustard Yellow",
    "category": "shirts",
    "subcategory": "chinese-collar-shirt",
    "subcategoryLabel": "Chinese Collar Shirts",
    "price": 299,
    "mrp": 699,
    "rating": 4.7,
    "reviews": 140,
    "tag": "",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "description": "Premium Chinese Collar Shirts from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/fb78dba8a8fb.webp"
      },
      {
        "color": "Style 2",
        "image": "assets/img/products/157b3c1a77de.webp"
      }
    ]
  },
  {
    "id": "sc-23805-chinese-collar-shirt",
    "name": "Chinese Collar Shirt \u2013 Maroon",
    "category": "shirts",
    "subcategory": "chinese-collar-shirt",
    "subcategoryLabel": "Chinese Collar Shirts",
    "price": 299,
    "mrp": 699,
    "rating": 4.8,
    "reviews": 139,
    "tag": "",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "description": "Premium Chinese Collar Shirts from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/261db3e666ee.webp"
      },
      {
        "color": "Style 2",
        "image": "assets/img/products/157b3c1a77de.webp"
      }
    ]
  },
  {
    "id": "sc-23804-chinese-collar-shirt",
    "name": "Chinese Collar Shirt \u2013 Deep Wine",
    "category": "shirts",
    "subcategory": "chinese-collar-shirt",
    "subcategoryLabel": "Chinese Collar Shirts",
    "price": 299,
    "mrp": 699,
    "rating": 4.9,
    "reviews": 138,
    "tag": "",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "description": "Premium Chinese Collar Shirts from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/658c784d9ca8.webp"
      },
      {
        "color": "Style 2",
        "image": "assets/img/products/157b3c1a77de.webp"
      }
    ]
  },
  {
    "id": "sc-21569-chava-shirts",
    "name": "Chava Shirt \u2013 Dark Blue",
    "category": "shirts",
    "subcategory": "chava-shirts",
    "subcategoryLabel": "Chava Shirts",
    "price": 349,
    "mrp": 799,
    "rating": 4.6,
    "reviews": 183,
    "tag": "NEW",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "description": "Premium Chava Shirts from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/ee6a2d107edc.webp"
      },
      {
        "color": "Style 2",
        "image": "assets/img/products/9ab9485ae93a.webp"
      }
    ]
  },
  {
    "id": "sc-21568-chava-shirts",
    "name": "Chava Shirt \u2013 Dusty Pink",
    "category": "shirts",
    "subcategory": "chava-shirts",
    "subcategoryLabel": "Chava Shirts",
    "price": 349,
    "mrp": 799,
    "rating": 4.7,
    "reviews": 182,
    "tag": "BESTSELLER",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "description": "Premium Chava Shirts from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/db4554e78789.webp"
      },
      {
        "color": "Style 2",
        "image": "assets/img/products/9ab9485ae93a.webp"
      }
    ]
  },
  {
    "id": "sc-21567-chava-shirts",
    "name": "Chava Shirt \u2013 White",
    "category": "shirts",
    "subcategory": "chava-shirts",
    "subcategoryLabel": "Chava Shirts",
    "price": 349,
    "mrp": 799,
    "rating": 4.8,
    "reviews": 181,
    "tag": "",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "description": "Premium Chava Shirts from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/900f7f2bb131.webp"
      },
      {
        "color": "Style 2",
        "image": "assets/img/products/9ab9485ae93a.webp"
      }
    ]
  },
  {
    "id": "sc-21566-chava-shirts",
    "name": "Chava Shirt \u2013 Sandal",
    "category": "shirts",
    "subcategory": "chava-shirts",
    "subcategoryLabel": "Chava Shirts",
    "price": 349,
    "mrp": 799,
    "rating": 4.9,
    "reviews": 180,
    "tag": "",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "description": "Premium Chava Shirts from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/9c205e68c924.webp"
      },
      {
        "color": "Style 2",
        "image": "assets/img/products/9ab9485ae93a.webp"
      }
    ]
  },
  {
    "id": "sc-21565-chava-shirts",
    "name": "Chava Shirt \u2013 Bottle Green",
    "category": "shirts",
    "subcategory": "chava-shirts",
    "subcategoryLabel": "Chava Shirts",
    "price": 349,
    "mrp": 799,
    "rating": 4.6,
    "reviews": 179,
    "tag": "",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "description": "Premium Chava Shirts from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/bb2e14604d8d.webp"
      },
      {
        "color": "Style 2",
        "image": "assets/img/products/9ab9485ae93a.webp"
      }
    ]
  },
  {
    "id": "sc-21564-chava-shirts",
    "name": "Chava Shirt \u2013 Cream",
    "category": "shirts",
    "subcategory": "chava-shirts",
    "subcategoryLabel": "Chava Shirts",
    "price": 349,
    "mrp": 799,
    "rating": 4.7,
    "reviews": 178,
    "tag": "",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "description": "Premium Chava Shirts from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/e0198323218f.webp"
      },
      {
        "color": "Style 2",
        "image": "assets/img/products/9ab9485ae93a.webp"
      }
    ]
  },
  {
    "id": "sc-21533-chava-shirts",
    "name": "Chava Shirt \u2013 Mint Green",
    "category": "shirts",
    "subcategory": "chava-shirts",
    "subcategoryLabel": "Chava Shirts",
    "price": 349,
    "mrp": 799,
    "rating": 4.8,
    "reviews": 147,
    "tag": "",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "description": "Premium Chava Shirts from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/12fb7aca8df1.webp"
      },
      {
        "color": "Style 2",
        "image": "assets/img/products/9ab9485ae93a.webp"
      }
    ]
  },
  {
    "id": "sc-21532-chava-shirts",
    "name": "Chava Shirt \u2013 Brick Red",
    "category": "shirts",
    "subcategory": "chava-shirts",
    "subcategoryLabel": "Chava Shirts",
    "price": 349,
    "mrp": 799,
    "rating": 4.9,
    "reviews": 146,
    "tag": "",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "description": "Premium Chava Shirts from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/5d16ddc95bb6.webp"
      },
      {
        "color": "Style 2",
        "image": "assets/img/products/9ab9485ae93a.webp"
      }
    ]
  },
  {
    "id": "sc-26189-double-pocket-shirt",
    "name": "Double Pocket Shirt \u2013 Maroon",
    "category": "shirts",
    "subcategory": "double-pocket-shirt",
    "subcategoryLabel": "Double Pocket Shirts",
    "price": 299,
    "mrp": 599,
    "rating": 4.6,
    "reviews": 243,
    "tag": "NEW",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "description": "Premium Double Pocket Shirts from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/13d74f569a0e.webp"
      },
      {
        "color": "Style 2",
        "image": "assets/img/products/3b17d9932b05.webp"
      }
    ]
  },
  {
    "id": "sc-26162-double-pocket-shirt",
    "name": "Double Pocket Shirt \u2013 Dark Purple",
    "category": "shirts",
    "subcategory": "double-pocket-shirt",
    "subcategoryLabel": "Double Pocket Shirts",
    "price": 299,
    "mrp": 599,
    "rating": 4.7,
    "reviews": 216,
    "tag": "BESTSELLER",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "description": "Premium Double Pocket Shirts from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/553d9a7a0d91.webp"
      },
      {
        "color": "Style 2",
        "image": "assets/img/products/240498dc8339.webp"
      }
    ]
  },
  {
    "id": "sc-26161-double-pocket-shirt",
    "name": "Double Pocket Shirt \u2013 Charcoal Grey",
    "category": "shirts",
    "subcategory": "double-pocket-shirt",
    "subcategoryLabel": "Double Pocket Shirts",
    "price": 299,
    "mrp": 599,
    "rating": 4.8,
    "reviews": 215,
    "tag": "",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "description": "Premium Double Pocket Shirts from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/a0479b96f71f.webp"
      },
      {
        "color": "Style 2",
        "image": "assets/img/products/240498dc8339.webp"
      }
    ]
  },
  {
    "id": "sc-26158-double-pocket-shirt",
    "name": "Double Pocket Shirt \u2013 Olive Green",
    "category": "shirts",
    "subcategory": "double-pocket-shirt",
    "subcategoryLabel": "Double Pocket Shirts",
    "price": 299,
    "mrp": 599,
    "rating": 4.9,
    "reviews": 212,
    "tag": "",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "description": "Premium Double Pocket Shirts from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/381cf98dfb2b.webp"
      },
      {
        "color": "Style 2",
        "image": "assets/img/products/240498dc8339.webp"
      }
    ]
  },
  {
    "id": "sc-26157-double-pocket-shirt",
    "name": "Double Pocket Shirt \u2013 Royal Blue",
    "category": "shirts",
    "subcategory": "double-pocket-shirt",
    "subcategoryLabel": "Double Pocket Shirts",
    "price": 299,
    "mrp": 599,
    "rating": 4.6,
    "reviews": 211,
    "tag": "",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "description": "Premium Double Pocket Shirts from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/b2929b8937fc.webp"
      },
      {
        "color": "Style 2",
        "image": "assets/img/products/240498dc8339.webp"
      }
    ]
  },
  {
    "id": "sc-23689-double-pocket-shirt",
    "name": "Denim Shirt \u2013 Charcoal Grey",
    "category": "shirts",
    "subcategory": "double-pocket-shirt",
    "subcategoryLabel": "Double Pocket Shirts",
    "price": 399,
    "mrp": 699,
    "rating": 4.7,
    "reviews": 213,
    "tag": "",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "description": "Premium Double Pocket Shirts from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/1fccd1329955.webp"
      }
    ]
  },
  {
    "id": "sc-23688-double-pocket-shirt",
    "name": "Denim Shirt \u2013 Light Blue",
    "category": "shirts",
    "subcategory": "double-pocket-shirt",
    "subcategoryLabel": "Double Pocket Shirts",
    "price": 399,
    "mrp": 699,
    "rating": 4.8,
    "reviews": 212,
    "tag": "",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "description": "Premium Double Pocket Shirts from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/6cf21e7659a3.webp"
      }
    ]
  },
  {
    "id": "sc-23687-double-pocket-shirt",
    "name": "Denim Shirt \u2013 Dark Indigo Blue",
    "category": "shirts",
    "subcategory": "double-pocket-shirt",
    "subcategoryLabel": "Double Pocket Shirts",
    "price": 399,
    "mrp": 699,
    "rating": 4.9,
    "reviews": 211,
    "tag": "",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "description": "Premium Double Pocket Shirts from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/eaa02f1d39c3.webp"
      }
    ]
  },
  {
    "id": "sc-14812-plain-shirts",
    "name": "Cotton Lenin Plain Shirt Full Sleeve \u2013 Mustard Yellow",
    "category": "shirts",
    "subcategory": "plain-shirts",
    "subcategoryLabel": "Plain & Linen Shirts",
    "price": 349,
    "mrp": 599,
    "rating": 4.6,
    "reviews": 266,
    "tag": "NEW",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "description": "Premium Plain & Linen Shirts from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/da38664c34a4.webp"
      },
      {
        "color": "Style 2",
        "image": "assets/img/products/bd76c6c6a1bf.webp"
      }
    ]
  },
  {
    "id": "sc-14776-plain-shirts",
    "name": "Cotton Lenin Plain Shirt Full Sleeve \u2013 Mint Green",
    "category": "shirts",
    "subcategory": "plain-shirts",
    "subcategoryLabel": "Plain & Linen Shirts",
    "price": 349,
    "mrp": 599,
    "rating": 4.7,
    "reviews": 230,
    "tag": "BESTSELLER",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "description": "Premium Plain & Linen Shirts from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/706e51e39a4c.webp"
      },
      {
        "color": "Style 2",
        "image": "assets/img/products/bd76c6c6a1bf.webp"
      }
    ]
  },
  {
    "id": "sc-14775-plain-shirts",
    "name": "Cotton Lenin Plain Shirt Full Sleeve \u2013 Light Yellow",
    "category": "shirts",
    "subcategory": "plain-shirts",
    "subcategoryLabel": "Plain & Linen Shirts",
    "price": 349,
    "mrp": 599,
    "rating": 4.8,
    "reviews": 229,
    "tag": "",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "description": "Premium Plain & Linen Shirts from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/1b506dcf154c.webp"
      },
      {
        "color": "Style 2",
        "image": "assets/img/products/bd76c6c6a1bf.webp"
      }
    ]
  },
  {
    "id": "sc-14739-plain-shirts",
    "name": "Cotton Lenin Plain Shirt Full Sleeve \u2013 Sky Blue",
    "category": "shirts",
    "subcategory": "plain-shirts",
    "subcategoryLabel": "Plain & Linen Shirts",
    "price": 349,
    "mrp": 599,
    "rating": 4.9,
    "reviews": 193,
    "tag": "",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "description": "Premium Plain & Linen Shirts from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/b25695148f0c.webp"
      },
      {
        "color": "Style 2",
        "image": "assets/img/products/bd76c6c6a1bf.webp"
      }
    ]
  },
  {
    "id": "sc-14701-plain-shirts",
    "name": "Cotton Lenin Plain Shirt Full Sleeve \u2013 Royal Blue",
    "category": "shirts",
    "subcategory": "plain-shirts",
    "subcategoryLabel": "Plain & Linen Shirts",
    "price": 349,
    "mrp": 599,
    "rating": 4.6,
    "reviews": 155,
    "tag": "",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "description": "Premium Plain & Linen Shirts from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/af234b9be65b.webp"
      },
      {
        "color": "Style 2",
        "image": "assets/img/products/bd76c6c6a1bf.webp"
      }
    ]
  },
  {
    "id": "sc-7585-plain-shirts",
    "name": "Linen Shirt \u2013 Full Sleeve Magenta",
    "category": "shirts",
    "subcategory": "plain-shirts",
    "subcategoryLabel": "Plain & Linen Shirts",
    "price": 289,
    "mrp": 599,
    "rating": 4.7,
    "reviews": 259,
    "tag": "",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "description": "Premium Plain & Linen Shirts from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/3708fad80a45.webp"
      }
    ]
  },
  {
    "id": "sc-7584-plain-shirts",
    "name": "Linen Shirt \u2013 Full Sleeve Slate Grey",
    "category": "shirts",
    "subcategory": "plain-shirts",
    "subcategoryLabel": "Plain & Linen Shirts",
    "price": 289,
    "mrp": 599,
    "rating": 4.8,
    "reviews": 258,
    "tag": "",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "description": "Premium Plain & Linen Shirts from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/b62bad3e1a5f.webp"
      }
    ]
  },
  {
    "id": "sc-7553-plain-shirts",
    "name": "Linen Shirt \u2013 Full Sleeve Taupe Grey",
    "category": "shirts",
    "subcategory": "plain-shirts",
    "subcategoryLabel": "Plain & Linen Shirts",
    "price": 289,
    "mrp": 599,
    "rating": 4.9,
    "reviews": 227,
    "tag": "",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "description": "Premium Plain & Linen Shirts from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/70a7cd8457b7.webp"
      }
    ]
  },
  {
    "id": "sc-25490-party-wear-shirts",
    "name": "Party Wear Shirt \u2013 Dark Purple (Plum)",
    "category": "shirts",
    "subcategory": "party-wear-shirts",
    "subcategoryLabel": "Party Wear Shirts",
    "price": 289,
    "mrp": 599,
    "rating": 4.6,
    "reviews": 114,
    "tag": "NEW",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "description": "Premium Party Wear Shirts from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/535fd6614498.webp"
      },
      {
        "color": "Style 2",
        "image": "assets/img/products/bb859f2b6b0a.webp"
      }
    ]
  },
  {
    "id": "sc-25489-party-wear-shirts",
    "name": "Party Wear Shirt \u2013 Peach Pink",
    "category": "shirts",
    "subcategory": "party-wear-shirts",
    "subcategoryLabel": "Party Wear Shirts",
    "price": 289,
    "mrp": 599,
    "rating": 4.7,
    "reviews": 113,
    "tag": "BESTSELLER",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "description": "Premium Party Wear Shirts from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/66b08e2d6bc6.webp"
      },
      {
        "color": "Style 2",
        "image": "assets/img/products/bb859f2b6b0a.webp"
      }
    ]
  },
  {
    "id": "sc-25488-party-wear-shirts",
    "name": "Party Wear Shirt \u2013 Sky Blue",
    "category": "shirts",
    "subcategory": "party-wear-shirts",
    "subcategoryLabel": "Party Wear Shirts",
    "price": 289,
    "mrp": 599,
    "rating": 4.8,
    "reviews": 112,
    "tag": "",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "description": "Premium Party Wear Shirts from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/9b7e4568e7d7.webp"
      },
      {
        "color": "Style 2",
        "image": "assets/img/products/bb859f2b6b0a.webp"
      }
    ]
  },
  {
    "id": "sc-25487-party-wear-shirts",
    "name": "Party Wear Shirt \u2013 Maroon",
    "category": "shirts",
    "subcategory": "party-wear-shirts",
    "subcategoryLabel": "Party Wear Shirts",
    "price": 289,
    "mrp": 599,
    "rating": 4.9,
    "reviews": 111,
    "tag": "",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "description": "Premium Party Wear Shirts from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/43cefd519aa3.webp"
      },
      {
        "color": "Style 2",
        "image": "assets/img/products/bb859f2b6b0a.webp"
      }
    ]
  },
  {
    "id": "sc-25486-party-wear-shirts",
    "name": "Party Wear Shirt \u2013 White",
    "category": "shirts",
    "subcategory": "party-wear-shirts",
    "subcategoryLabel": "Party Wear Shirts",
    "price": 289,
    "mrp": 599,
    "rating": 4.6,
    "reviews": 110,
    "tag": "",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "description": "Premium Party Wear Shirts from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/47089657dfce.webp"
      },
      {
        "color": "Style 2",
        "image": "assets/img/products/bb859f2b6b0a.webp"
      }
    ]
  },
  {
    "id": "sc-25455-party-wear-shirts",
    "name": "Party Wear Shirt \u2013 Coral Red",
    "category": "shirts",
    "subcategory": "party-wear-shirts",
    "subcategoryLabel": "Party Wear Shirts",
    "price": 289,
    "mrp": 599,
    "rating": 4.7,
    "reviews": 269,
    "tag": "",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "description": "Premium Party Wear Shirts from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/755472e2b97d.webp"
      },
      {
        "color": "Style 2",
        "image": "assets/img/products/bb859f2b6b0a.webp"
      }
    ]
  },
  {
    "id": "sc-25454-party-wear-shirts",
    "name": "Party Wear Shirt \u2013 Mint Green",
    "category": "shirts",
    "subcategory": "party-wear-shirts",
    "subcategoryLabel": "Party Wear Shirts",
    "price": 289,
    "mrp": 599,
    "rating": 4.8,
    "reviews": 268,
    "tag": "",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "description": "Premium Party Wear Shirts from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/d15d11b439f2.webp"
      },
      {
        "color": "Style 2",
        "image": "assets/img/products/bb859f2b6b0a.webp"
      }
    ]
  },
  {
    "id": "sc-25453-party-wear-shirts",
    "name": "Party Wear Shirt \u2013 Camel Brown",
    "category": "shirts",
    "subcategory": "party-wear-shirts",
    "subcategoryLabel": "Party Wear Shirts",
    "price": 289,
    "mrp": 599,
    "rating": 4.9,
    "reviews": 267,
    "tag": "",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "description": "Premium Party Wear Shirts from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/e161062da4e1.webp"
      },
      {
        "color": "Style 2",
        "image": "assets/img/products/bb859f2b6b0a.webp"
      }
    ]
  },
  {
    "id": "sc-26977-korean-linen-shirts",
    "name": "Korean Linen Shirt \u2013 Wine Red / Maroon \u2013 Size S to L",
    "category": "shirts",
    "subcategory": "korean-linen-shirts",
    "subcategoryLabel": "Korean Linen Shirts",
    "price": 289,
    "mrp": 599,
    "rating": 4.6,
    "reviews": 271,
    "tag": "NEW",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "description": "Premium Korean Linen Shirts from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/80f4401035ac.webp"
      },
      {
        "color": "Style 2",
        "image": "assets/img/products/aa120085a4c7.webp"
      }
    ]
  },
  {
    "id": "sc-26826-korean-linen-shirts",
    "name": "Korean Linen Shirt \u2013 Dusty Pink \u2013 Size S to L",
    "category": "shirts",
    "subcategory": "korean-linen-shirts",
    "subcategoryLabel": "Korean Linen Shirts",
    "price": 289,
    "mrp": 599,
    "rating": 4.7,
    "reviews": 120,
    "tag": "BESTSELLER",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "description": "Premium Korean Linen Shirts from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/3f7d69deefb8.webp"
      },
      {
        "color": "Style 2",
        "image": "assets/img/products/aa120085a4c7.webp"
      }
    ]
  },
  {
    "id": "sc-26825-korean-linen-shirts",
    "name": "Korean Linen Shirt \u2013 Mint Green \u2013 Size S to L",
    "category": "shirts",
    "subcategory": "korean-linen-shirts",
    "subcategoryLabel": "Korean Linen Shirts",
    "price": 289,
    "mrp": 599,
    "rating": 4.8,
    "reviews": 119,
    "tag": "",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "description": "Premium Korean Linen Shirts from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/4b9f72caa0e6.webp"
      },
      {
        "color": "Style 2",
        "image": "assets/img/products/aa120085a4c7.webp"
      }
    ]
  },
  {
    "id": "sc-26824-korean-linen-shirts",
    "name": "Korean Linen Shirt \u2013 Dark Pink / Magenta \u2013 Size S to L",
    "category": "shirts",
    "subcategory": "korean-linen-shirts",
    "subcategoryLabel": "Korean Linen Shirts",
    "price": 289,
    "mrp": 599,
    "rating": 4.9,
    "reviews": 118,
    "tag": "",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "description": "Premium Korean Linen Shirts from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/52d21ee0a81d.webp"
      },
      {
        "color": "Style 2",
        "image": "assets/img/products/aa120085a4c7.webp"
      }
    ]
  },
  {
    "id": "sc-26823-korean-linen-shirts",
    "name": "Korean Linen Shirt \u2013 Lavender Purple \u2013 Size S to L",
    "category": "shirts",
    "subcategory": "korean-linen-shirts",
    "subcategoryLabel": "Korean Linen Shirts",
    "price": 289,
    "mrp": 599,
    "rating": 4.6,
    "reviews": 117,
    "tag": "",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "description": "Premium Korean Linen Shirts from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/9afd6cdc4a9c.webp"
      },
      {
        "color": "Style 2",
        "image": "assets/img/products/aa120085a4c7.webp"
      }
    ]
  },
  {
    "id": "sc-26822-korean-linen-shirts",
    "name": "Korean Linen Shirt \u2013 Dark Brown \u2013 Size S to L",
    "category": "shirts",
    "subcategory": "korean-linen-shirts",
    "subcategoryLabel": "Korean Linen Shirts",
    "price": 289,
    "mrp": 599,
    "rating": 4.7,
    "reviews": 116,
    "tag": "",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "description": "Premium Korean Linen Shirts from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/2e824d3d19ab.webp"
      },
      {
        "color": "Style 2",
        "image": "assets/img/products/aa120085a4c7.webp"
      }
    ]
  },
  {
    "id": "sc-26821-korean-linen-shirts",
    "name": "Korean Linen Shirt \u2013 Rose Pink \u2013 Size S to L",
    "category": "shirts",
    "subcategory": "korean-linen-shirts",
    "subcategoryLabel": "Korean Linen Shirts",
    "price": 289,
    "mrp": 599,
    "rating": 4.8,
    "reviews": 115,
    "tag": "",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "description": "Premium Korean Linen Shirts from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/9f83b672485f.webp"
      },
      {
        "color": "Style 2",
        "image": "assets/img/products/8fda0e7513d3.webp"
      },
      {
        "color": "Style 3",
        "image": "assets/img/products/aa120085a4c7.webp"
      }
    ]
  },
  {
    "id": "sc-26789-korean-linen-shirts",
    "name": "Korean Linen Shirt \u2013 Sky Blue \u2013 Size S to L",
    "category": "shirts",
    "subcategory": "korean-linen-shirts",
    "subcategoryLabel": "Korean Linen Shirts",
    "price": 289,
    "mrp": 599,
    "rating": 4.9,
    "reviews": 273,
    "tag": "",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "description": "Premium Korean Linen Shirts from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/45b48b36e46d.webp"
      },
      {
        "color": "Style 2",
        "image": "assets/img/products/aa120085a4c7.webp"
      }
    ]
  },
  {
    "id": "sc-25153-oxford-shirts",
    "name": "Oxford Shirt \u2013 Dusty Pink",
    "category": "shirts",
    "subcategory": "oxford-shirts",
    "subcategoryLabel": "Oxford Shirts",
    "price": 289,
    "mrp": 599,
    "rating": 4.6,
    "reviews": 157,
    "tag": "NEW",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "description": "Premium Oxford Shirts from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/9981e9b0a286.webp"
      },
      {
        "color": "Style 2",
        "image": "assets/img/products/57eac48e6372.webp"
      }
    ]
  },
  {
    "id": "sc-25152-oxford-shirts",
    "name": "Oxford Shirt \u2013 Off White",
    "category": "shirts",
    "subcategory": "oxford-shirts",
    "subcategoryLabel": "Oxford Shirts",
    "price": 289,
    "mrp": 599,
    "rating": 4.7,
    "reviews": 156,
    "tag": "BESTSELLER",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "description": "Premium Oxford Shirts from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/327fd4a6f3ed.webp"
      }
    ]
  },
  {
    "id": "sc-25151-oxford-shirts",
    "name": "Oxford Shirt \u2013 Light Yellow",
    "category": "shirts",
    "subcategory": "oxford-shirts",
    "subcategoryLabel": "Oxford Shirts",
    "price": 289,
    "mrp": 599,
    "rating": 4.8,
    "reviews": 155,
    "tag": "",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "description": "Premium Oxford Shirts from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/947e0985c307.webp"
      },
      {
        "color": "Style 2",
        "image": "assets/img/products/57eac48e6372.webp"
      }
    ]
  },
  {
    "id": "sc-25150-oxford-shirts",
    "name": "Oxford Shirt \u2013 Mint Green",
    "category": "shirts",
    "subcategory": "oxford-shirts",
    "subcategoryLabel": "Oxford Shirts",
    "price": 289,
    "mrp": 599,
    "rating": 4.9,
    "reviews": 154,
    "tag": "",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "description": "Premium Oxford Shirts from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/6e9d00578e82.webp"
      },
      {
        "color": "Style 2",
        "image": "assets/img/products/57eac48e6372.webp"
      }
    ]
  },
  {
    "id": "sc-25149-oxford-shirts",
    "name": "Oxford Shirt \u2013 Sage Green",
    "category": "shirts",
    "subcategory": "oxford-shirts",
    "subcategoryLabel": "Oxford Shirts",
    "price": 289,
    "mrp": 599,
    "rating": 4.6,
    "reviews": 153,
    "tag": "",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "description": "Premium Oxford Shirts from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/3b037d415b25.webp"
      },
      {
        "color": "Style 2",
        "image": "assets/img/products/57eac48e6372.webp"
      }
    ]
  },
  {
    "id": "sc-25148-oxford-shirts",
    "name": "Oxford Shirt \u2013 Lavender",
    "category": "shirts",
    "subcategory": "oxford-shirts",
    "subcategoryLabel": "Oxford Shirts",
    "price": 289,
    "mrp": 599,
    "rating": 4.7,
    "reviews": 152,
    "tag": "",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "description": "Premium Oxford Shirts from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/658c6107128d.webp"
      },
      {
        "color": "Style 2",
        "image": "assets/img/products/57eac48e6372.webp"
      }
    ]
  },
  {
    "id": "sc-25147-oxford-shirts",
    "name": "Oxford Shirt \u2013 Cream / Beige",
    "category": "shirts",
    "subcategory": "oxford-shirts",
    "subcategoryLabel": "Oxford Shirts",
    "price": 289,
    "mrp": 599,
    "rating": 4.8,
    "reviews": 151,
    "tag": "",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "description": "Premium Oxford Shirts from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/7b0d3e9d7162.webp"
      },
      {
        "color": "Style 2",
        "image": "assets/img/products/57eac48e6372.webp"
      }
    ]
  },
  {
    "id": "sc-23189-stripe-shirts",
    "name": "Stripe Shirt \u2013 Light Pink Stripe",
    "category": "shirts",
    "subcategory": "stripe-shirts",
    "subcategoryLabel": "Stripe Shirts",
    "price": 349,
    "mrp": 699,
    "rating": 4.6,
    "reviews": 93,
    "tag": "NEW",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "description": "Premium Stripe Shirts from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/ef51e2af48e9.webp"
      },
      {
        "color": "Style 2",
        "image": "assets/img/products/7344eacb7975.webp"
      }
    ]
  },
  {
    "id": "sc-23188-stripe-shirts",
    "name": "Stripe Shirt \u2013 Sea Green Stripe",
    "category": "shirts",
    "subcategory": "stripe-shirts",
    "subcategoryLabel": "Stripe Shirts",
    "price": 349,
    "mrp": 699,
    "rating": 4.7,
    "reviews": 92,
    "tag": "BESTSELLER",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "description": "Premium Stripe Shirts from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/e1c7e3837455.webp"
      },
      {
        "color": "Style 2",
        "image": "assets/img/products/7344eacb7975.webp"
      }
    ]
  },
  {
    "id": "sc-23187-stripe-shirts",
    "name": "Stripe Shirt \u2013 Cream Beige Stripe",
    "category": "shirts",
    "subcategory": "stripe-shirts",
    "subcategoryLabel": "Stripe Shirts",
    "price": 349,
    "mrp": 699,
    "rating": 4.8,
    "reviews": 91,
    "tag": "",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "description": "Premium Stripe Shirts from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/042a82668e23.webp"
      },
      {
        "color": "Style 2",
        "image": "assets/img/products/7344eacb7975.webp"
      }
    ]
  },
  {
    "id": "sc-23186-stripe-shirts",
    "name": "Stripe Shirt \u2013 Sky Blue Stripe",
    "category": "shirts",
    "subcategory": "stripe-shirts",
    "subcategoryLabel": "Stripe Shirts",
    "price": 349,
    "mrp": 699,
    "rating": 4.9,
    "reviews": 90,
    "tag": "",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "description": "Premium Stripe Shirts from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/a96cc10ffd3f.webp"
      },
      {
        "color": "Style 2",
        "image": "assets/img/products/7344eacb7975.webp"
      }
    ]
  },
  {
    "id": "sc-23155-stripe-shirts",
    "name": "Stripe Shirt \u2013 Golden Beige Stripe",
    "category": "shirts",
    "subcategory": "stripe-shirts",
    "subcategoryLabel": "Stripe Shirts",
    "price": 349,
    "mrp": 699,
    "rating": 4.6,
    "reviews": 249,
    "tag": "",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "description": "Premium Stripe Shirts from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/76284089918b.webp"
      },
      {
        "color": "Style 2",
        "image": "assets/img/products/7344eacb7975.webp"
      }
    ]
  },
  {
    "id": "sc-23154-stripe-shirts",
    "name": "Stripe Shirt \u2013 Mint Green Stripe",
    "category": "shirts",
    "subcategory": "stripe-shirts",
    "subcategoryLabel": "Stripe Shirts",
    "price": 349,
    "mrp": 699,
    "rating": 4.7,
    "reviews": 248,
    "tag": "",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "description": "Premium Stripe Shirts from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/6f1c1d2a86a4.webp"
      },
      {
        "color": "Style 2",
        "image": "assets/img/products/7344eacb7975.webp"
      }
    ]
  },
  {
    "id": "sc-23153-stripe-shirts",
    "name": "Stripe Shirt \u2013 Taupe Brown Stripe",
    "category": "shirts",
    "subcategory": "stripe-shirts",
    "subcategoryLabel": "Stripe Shirts",
    "price": 349,
    "mrp": 699,
    "rating": 4.8,
    "reviews": 247,
    "tag": "",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "description": "Premium Stripe Shirts from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/8c32890476b2.webp"
      },
      {
        "color": "Style 2",
        "image": "assets/img/products/7344eacb7975.webp"
      }
    ]
  },
  {
    "id": "sc-23152-stripe-shirts",
    "name": "Stripe Shirt \u2013 Grey Stripe",
    "category": "shirts",
    "subcategory": "stripe-shirts",
    "subcategoryLabel": "Stripe Shirts",
    "price": 349,
    "mrp": 699,
    "rating": 4.9,
    "reviews": 246,
    "tag": "",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "description": "Premium Stripe Shirts from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/b94f5b7e7949.webp"
      },
      {
        "color": "Style 2",
        "image": "assets/img/products/7344eacb7975.webp"
      }
    ]
  },
  {
    "id": "sc-13647-cargo-pants",
    "name": "Cargo Pant \u2013 Black",
    "category": "pants",
    "subcategory": "cargo-pants",
    "subcategoryLabel": "Cargo Pants",
    "price": 549,
    "mrp": 999,
    "rating": 4.6,
    "reviews": 241,
    "tag": "NEW",
    "sizes": [
      "30",
      "32",
      "34",
      "36"
    ],
    "description": "Premium Cargo Pants from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/38c65b5550c7.webp"
      }
    ]
  },
  {
    "id": "sc-13646-cargo-pants",
    "name": "Cargo Pant \u2013 Dark Olive",
    "category": "pants",
    "subcategory": "cargo-pants",
    "subcategoryLabel": "Cargo Pants",
    "price": 549,
    "mrp": 999,
    "rating": 4.7,
    "reviews": 240,
    "tag": "BESTSELLER",
    "sizes": [
      "30",
      "32",
      "34",
      "36"
    ],
    "description": "Premium Cargo Pants from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/a5f63b5e7afd.webp"
      }
    ]
  },
  {
    "id": "sc-13645-cargo-pants",
    "name": "Cargo Pant \u2013 Light Grey",
    "category": "pants",
    "subcategory": "cargo-pants",
    "subcategoryLabel": "Cargo Pants",
    "price": 549,
    "mrp": 999,
    "rating": 4.8,
    "reviews": 239,
    "tag": "",
    "sizes": [
      "30",
      "32",
      "34",
      "36"
    ],
    "description": "Premium Cargo Pants from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/cb13cd63ce01.webp"
      }
    ]
  },
  {
    "id": "sc-13614-cargo-pants",
    "name": "Cargo Pant \u2013 Off White",
    "category": "pants",
    "subcategory": "cargo-pants",
    "subcategoryLabel": "Cargo Pants",
    "price": 549,
    "mrp": 999,
    "rating": 4.9,
    "reviews": 208,
    "tag": "",
    "sizes": [
      "30",
      "32",
      "34",
      "36"
    ],
    "description": "Premium Cargo Pants from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/f2a5fbcb83d2.webp"
      }
    ]
  },
  {
    "id": "sc-13613-cargo-pants",
    "name": "Cargo Pant \u2013 Ivory",
    "category": "pants",
    "subcategory": "cargo-pants",
    "subcategoryLabel": "Cargo Pants",
    "price": 549,
    "mrp": 999,
    "rating": 4.6,
    "reviews": 207,
    "tag": "",
    "sizes": [
      "30",
      "32",
      "34",
      "36"
    ],
    "description": "Premium Cargo Pants from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/4cee81a4dabc.webp"
      }
    ]
  },
  {
    "id": "sc-13612-cargo-pants",
    "name": "Cargo Pant \u2013 Dusty Lavender",
    "category": "pants",
    "subcategory": "cargo-pants",
    "subcategoryLabel": "Cargo Pants",
    "price": 549,
    "mrp": 999,
    "rating": 4.7,
    "reviews": 206,
    "tag": "",
    "sizes": [
      "30",
      "32",
      "34",
      "36"
    ],
    "description": "Premium Cargo Pants from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/4d1d3ca5cff4.webp"
      }
    ]
  },
  {
    "id": "sc-13611-cargo-pants",
    "name": "Cargo Pant \u2013 Sage Green",
    "category": "pants",
    "subcategory": "cargo-pants",
    "subcategoryLabel": "Cargo Pants",
    "price": 549,
    "mrp": 999,
    "rating": 4.8,
    "reviews": 205,
    "tag": "",
    "sizes": [
      "30",
      "32",
      "34",
      "36"
    ],
    "description": "Premium Cargo Pants from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/8871c0f252b7.webp"
      }
    ]
  },
  {
    "id": "sc-13580-cargo-pants",
    "name": "Cargo Pant \u2013 Camel Brown",
    "category": "pants",
    "subcategory": "cargo-pants",
    "subcategoryLabel": "Cargo Pants",
    "price": 549,
    "mrp": 999,
    "rating": 4.9,
    "reviews": 174,
    "tag": "",
    "sizes": [
      "30",
      "32",
      "34",
      "36"
    ],
    "description": "Premium Cargo Pants from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/57ddd6336ee8.webp"
      }
    ]
  },
  {
    "id": "sc-8294-jeans-pant",
    "name": "Jeans Pant \u2013 Dusty Beige",
    "category": "pants",
    "subcategory": "jeans-pant",
    "subcategoryLabel": "Jeans Pant",
    "price": 599,
    "mrp": 1499,
    "rating": 4.6,
    "reviews": 208,
    "tag": "NEW",
    "sizes": [
      "30",
      "32",
      "34",
      "36"
    ],
    "description": "Premium Jeans Pant from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/ebfc5d17e980.webp"
      }
    ]
  },
  {
    "id": "sc-8263-jeans-pant",
    "name": "Jeans Pant \u2013 Light Blue",
    "category": "pants",
    "subcategory": "jeans-pant",
    "subcategoryLabel": "Jeans Pant",
    "price": 599,
    "mrp": 1499,
    "rating": 4.7,
    "reviews": 177,
    "tag": "BESTSELLER",
    "sizes": [
      "30",
      "32",
      "34",
      "36"
    ],
    "description": "Premium Jeans Pant from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/c3f69430db17.webp"
      }
    ]
  },
  {
    "id": "sc-8262-jeans-pant",
    "name": "Jeans Pant \u2013 Pearl Grey",
    "category": "pants",
    "subcategory": "jeans-pant",
    "subcategoryLabel": "Jeans Pant",
    "price": 599,
    "mrp": 1499,
    "rating": 4.8,
    "reviews": 176,
    "tag": "",
    "sizes": [
      "30",
      "32",
      "34",
      "36"
    ],
    "description": "Premium Jeans Pant from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/34dfa93df0de.webp"
      }
    ]
  },
  {
    "id": "sc-8261-jeans-pant",
    "name": "Jeans Pant \u2013 Baby Blue",
    "category": "pants",
    "subcategory": "jeans-pant",
    "subcategoryLabel": "Jeans Pant",
    "price": 599,
    "mrp": 1499,
    "rating": 4.9,
    "reviews": 175,
    "tag": "",
    "sizes": [
      "30",
      "32",
      "34",
      "36"
    ],
    "description": "Premium Jeans Pant from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/1209a1bcbc27.webp"
      }
    ]
  },
  {
    "id": "sc-8260-jeans-pant",
    "name": "Jeans Pant \u2013 Stone Beige",
    "category": "pants",
    "subcategory": "jeans-pant",
    "subcategoryLabel": "Jeans Pant",
    "price": 599,
    "mrp": 1499,
    "rating": 4.6,
    "reviews": 174,
    "tag": "",
    "sizes": [
      "30",
      "32",
      "34",
      "36"
    ],
    "description": "Premium Jeans Pant from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/aa990cf247ae.webp"
      }
    ]
  },
  {
    "id": "sc-8259-jeans-pant",
    "name": "Jeans Pant \u2013 Sky Blue",
    "category": "pants",
    "subcategory": "jeans-pant",
    "subcategoryLabel": "Jeans Pant",
    "price": 599,
    "mrp": 1499,
    "rating": 4.7,
    "reviews": 173,
    "tag": "",
    "sizes": [
      "30",
      "32",
      "34",
      "36"
    ],
    "description": "Premium Jeans Pant from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/18b20d87e57b.webp"
      }
    ]
  },
  {
    "id": "sc-8228-jeans-pant",
    "name": "Jeans Pant \u2013 Olive Green",
    "category": "pants",
    "subcategory": "jeans-pant",
    "subcategoryLabel": "Jeans Pant",
    "price": 599,
    "mrp": 1499,
    "rating": 4.8,
    "reviews": 142,
    "tag": "",
    "sizes": [
      "30",
      "32",
      "34",
      "36"
    ],
    "description": "Premium Jeans Pant from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/a851039fe733.webp"
      }
    ]
  },
  {
    "id": "sc-8227-jeans-pant",
    "name": "Jeans Pant \u2013 Denim Blue",
    "category": "pants",
    "subcategory": "jeans-pant",
    "subcategoryLabel": "Jeans Pant",
    "price": 599,
    "mrp": 1499,
    "rating": 4.9,
    "reviews": 141,
    "tag": "",
    "sizes": [
      "30",
      "32",
      "34",
      "36"
    ],
    "description": "Premium Jeans Pant from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/b6dd00f6ddc7.webp"
      }
    ]
  },
  {
    "id": "sc-22643-bootcut-pants",
    "name": "Bootcut Pant \u2013 Light Beige",
    "category": "pants",
    "subcategory": "bootcut-pants",
    "subcategoryLabel": "Bootcut Pants",
    "price": 599,
    "mrp": 999,
    "rating": 4.6,
    "reviews": 117,
    "tag": "NEW",
    "sizes": [
      "30",
      "32",
      "34",
      "36"
    ],
    "description": "Premium Bootcut Pants from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/49e7cbc4dd60.webp"
      },
      {
        "color": "Style 2",
        "image": "assets/img/products/4c4dbb81770e.webp"
      }
    ]
  },
  {
    "id": "sc-22642-bootcut-pants",
    "name": "Bootcut Pant \u2013 Charcoal Grey",
    "category": "pants",
    "subcategory": "bootcut-pants",
    "subcategoryLabel": "Bootcut Pants",
    "price": 599,
    "mrp": 999,
    "rating": 4.7,
    "reviews": 116,
    "tag": "BESTSELLER",
    "sizes": [
      "30",
      "32",
      "34",
      "36"
    ],
    "description": "Premium Bootcut Pants from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/9293d25f5b38.webp"
      },
      {
        "color": "Style 2",
        "image": "assets/img/products/4c4dbb81770e.webp"
      }
    ]
  },
  {
    "id": "sc-22611-bootcut-pants",
    "name": "Bootcut Pant \u2013 Bottle Green",
    "category": "pants",
    "subcategory": "bootcut-pants",
    "subcategoryLabel": "Bootcut Pants",
    "price": 599,
    "mrp": 999,
    "rating": 4.8,
    "reviews": 85,
    "tag": "",
    "sizes": [
      "30",
      "32",
      "34",
      "36"
    ],
    "description": "Premium Bootcut Pants from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/d218dbc22c2d.webp"
      },
      {
        "color": "Style 2",
        "image": "assets/img/products/4c4dbb81770e.webp"
      }
    ]
  },
  {
    "id": "sc-22610-bootcut-pants",
    "name": "Bootcut Pant \u2013 Off White",
    "category": "pants",
    "subcategory": "bootcut-pants",
    "subcategoryLabel": "Bootcut Pants",
    "price": 599,
    "mrp": 999,
    "rating": 4.9,
    "reviews": 84,
    "tag": "",
    "sizes": [
      "30",
      "32",
      "34",
      "36"
    ],
    "description": "Premium Bootcut Pants from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/c50fd3efadbf.webp"
      },
      {
        "color": "Style 2",
        "image": "assets/img/products/4c4dbb81770e.webp"
      }
    ]
  },
  {
    "id": "sc-22609-bootcut-pants",
    "name": "Bootcut Pant \u2013 Olive Brown",
    "category": "pants",
    "subcategory": "bootcut-pants",
    "subcategoryLabel": "Bootcut Pants",
    "price": 599,
    "mrp": 999,
    "rating": 4.6,
    "reviews": 273,
    "tag": "",
    "sizes": [
      "30",
      "32",
      "34",
      "36"
    ],
    "description": "Premium Bootcut Pants from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/9414d194c05c.webp"
      },
      {
        "color": "Style 2",
        "image": "assets/img/products/4c4dbb81770e.webp"
      }
    ]
  },
  {
    "id": "sc-22608-bootcut-pants",
    "name": "Bootcut Pant \u2013 Wine Maroon",
    "category": "pants",
    "subcategory": "bootcut-pants",
    "subcategoryLabel": "Bootcut Pants",
    "price": 599,
    "mrp": 999,
    "rating": 4.7,
    "reviews": 272,
    "tag": "",
    "sizes": [
      "30",
      "32",
      "34",
      "36"
    ],
    "description": "Premium Bootcut Pants from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/2ab2382cd974.webp"
      },
      {
        "color": "Style 2",
        "image": "assets/img/products/4c4dbb81770e.webp"
      }
    ]
  },
  {
    "id": "sc-22607-bootcut-pants",
    "name": "Bootcut Pant \u2013 White",
    "category": "pants",
    "subcategory": "bootcut-pants",
    "subcategoryLabel": "Bootcut Pants",
    "price": 599,
    "mrp": 999,
    "rating": 4.8,
    "reviews": 271,
    "tag": "",
    "sizes": [
      "30",
      "32",
      "34",
      "36"
    ],
    "description": "Premium Bootcut Pants from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/2d3f21bec7e9.webp"
      },
      {
        "color": "Style 2",
        "image": "assets/img/products/4c4dbb81770e.webp"
      }
    ]
  },
  {
    "id": "sc-22430-linen-pants",
    "name": "Linen Pant \u2013 Olive Green",
    "category": "pants",
    "subcategory": "linen-pants",
    "subcategoryLabel": "Linen Pants",
    "price": 549,
    "mrp": 799,
    "rating": 4.6,
    "reviews": 94,
    "tag": "NEW",
    "sizes": [
      "30",
      "32",
      "34",
      "36"
    ],
    "description": "Premium Linen Pants from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/fe63d323d9ad.webp"
      },
      {
        "color": "Style 2",
        "image": "assets/img/products/378901d6bff5.webp"
      }
    ]
  },
  {
    "id": "sc-22429-linen-pants",
    "name": "Linen Pant \u2013 Light Grey",
    "category": "pants",
    "subcategory": "linen-pants",
    "subcategoryLabel": "Linen Pants",
    "price": 549,
    "mrp": 799,
    "rating": 4.7,
    "reviews": 93,
    "tag": "BESTSELLER",
    "sizes": [
      "30",
      "32",
      "34",
      "36"
    ],
    "description": "Premium Linen Pants from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/e44fdfb47701.webp"
      },
      {
        "color": "Style 2",
        "image": "assets/img/products/378901d6bff5.webp"
      }
    ]
  },
  {
    "id": "sc-22398-linen-pants",
    "name": "Linen Pant \u2013 Navy Blue",
    "category": "pants",
    "subcategory": "linen-pants",
    "subcategoryLabel": "Linen Pants",
    "price": 549,
    "mrp": 799,
    "rating": 4.8,
    "reviews": 252,
    "tag": "",
    "sizes": [
      "30",
      "32",
      "34",
      "36"
    ],
    "description": "Premium Linen Pants from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/f4174eaf84e2.webp"
      },
      {
        "color": "Style 2",
        "image": "assets/img/products/378901d6bff5.webp"
      }
    ]
  },
  {
    "id": "sc-22396-linen-pants",
    "name": "Linen Pant \u2013 Silver Grey",
    "category": "pants",
    "subcategory": "linen-pants",
    "subcategoryLabel": "Linen Pants",
    "price": 549,
    "mrp": 799,
    "rating": 4.9,
    "reviews": 250,
    "tag": "",
    "sizes": [
      "30",
      "32",
      "34",
      "36"
    ],
    "description": "Premium Linen Pants from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/ab930f80e89c.webp"
      },
      {
        "color": "Style 2",
        "image": "assets/img/products/378901d6bff5.webp"
      }
    ]
  },
  {
    "id": "sc-22365-linen-pants",
    "name": "Linen Pant \u2013 Dark Charcoal Grey",
    "category": "pants",
    "subcategory": "linen-pants",
    "subcategoryLabel": "Linen Pants",
    "price": 549,
    "mrp": 799,
    "rating": 4.6,
    "reviews": 219,
    "tag": "",
    "sizes": [
      "30",
      "32",
      "34",
      "36"
    ],
    "description": "Premium Linen Pants from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/62ea6fae8392.webp"
      },
      {
        "color": "Style 2",
        "image": "assets/img/products/378901d6bff5.webp"
      }
    ]
  },
  {
    "id": "sc-22364-linen-pants",
    "name": "Linen Pant \u2013 Black",
    "category": "pants",
    "subcategory": "linen-pants",
    "subcategoryLabel": "Linen Pants",
    "price": 549,
    "mrp": 799,
    "rating": 4.7,
    "reviews": 218,
    "tag": "",
    "sizes": [
      "30",
      "32",
      "34",
      "36"
    ],
    "description": "Premium Linen Pants from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/945a0864c895.webp"
      },
      {
        "color": "Style 2",
        "image": "assets/img/products/378901d6bff5.webp"
      }
    ]
  },
  {
    "id": "sc-22362-linen-pants",
    "name": "Linen Pant \u2013 Cream",
    "category": "pants",
    "subcategory": "linen-pants",
    "subcategoryLabel": "Linen Pants",
    "price": 549,
    "mrp": 799,
    "rating": 4.8,
    "reviews": 216,
    "tag": "",
    "sizes": [
      "30",
      "32",
      "34",
      "36"
    ],
    "description": "Premium Linen Pants from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/269df298f2e1.webp"
      },
      {
        "color": "Style 2",
        "image": "assets/img/products/378901d6bff5.webp"
      }
    ]
  },
  {
    "id": "sc-19677-mom-fit-pant",
    "name": "Mom Fit Pant \u2013 Off White",
    "category": "pants",
    "subcategory": "mom-fit-pant",
    "subcategoryLabel": "Mom Fit Pants",
    "price": 599,
    "mrp": 999,
    "rating": 4.6,
    "reviews": 191,
    "tag": "NEW",
    "sizes": [
      "30",
      "32",
      "34",
      "36"
    ],
    "description": "Premium Mom Fit Pants from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/3130ae82e4c9.webp"
      },
      {
        "color": "Style 2",
        "image": "assets/img/products/f7da1d074873.webp"
      }
    ]
  },
  {
    "id": "sc-19676-mom-fit-pant",
    "name": "Mom Fit Pant \u2013 Cream",
    "category": "pants",
    "subcategory": "mom-fit-pant",
    "subcategoryLabel": "Mom Fit Pants",
    "price": 599,
    "mrp": 999,
    "rating": 4.7,
    "reviews": 190,
    "tag": "BESTSELLER",
    "sizes": [
      "30",
      "32",
      "34",
      "36"
    ],
    "description": "Premium Mom Fit Pants from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/467339fc5e7f.webp"
      },
      {
        "color": "Style 2",
        "image": "assets/img/products/f7da1d074873.webp"
      }
    ]
  },
  {
    "id": "sc-19675-mom-fit-pant",
    "name": "Mom Fit Pant \u2013 Light Grey",
    "category": "pants",
    "subcategory": "mom-fit-pant",
    "subcategoryLabel": "Mom Fit Pants",
    "price": 599,
    "mrp": 999,
    "rating": 4.8,
    "reviews": 189,
    "tag": "",
    "sizes": [
      "30",
      "32",
      "34",
      "36"
    ],
    "description": "Premium Mom Fit Pants from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/e825019e519a.webp"
      },
      {
        "color": "Style 2",
        "image": "assets/img/products/f7da1d074873.webp"
      }
    ]
  },
  {
    "id": "sc-19674-mom-fit-pant",
    "name": "Mom Fit Pant \u2013 Sage Green",
    "category": "pants",
    "subcategory": "mom-fit-pant",
    "subcategoryLabel": "Mom Fit Pants",
    "price": 599,
    "mrp": 999,
    "rating": 4.9,
    "reviews": 188,
    "tag": "",
    "sizes": [
      "30",
      "32",
      "34",
      "36"
    ],
    "description": "Premium Mom Fit Pants from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/a80e4bc19ca9.webp"
      },
      {
        "color": "Style 2",
        "image": "assets/img/products/f7da1d074873.webp"
      }
    ]
  },
  {
    "id": "sc-19643-mom-fit-pant",
    "name": "Mom Fit Pant \u2013 Jet Black",
    "category": "pants",
    "subcategory": "mom-fit-pant",
    "subcategoryLabel": "Mom Fit Pants",
    "price": 599,
    "mrp": 999,
    "rating": 4.6,
    "reviews": 157,
    "tag": "",
    "sizes": [
      "30",
      "32",
      "34",
      "36"
    ],
    "description": "Premium Mom Fit Pants from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/8e6d1611be04.webp"
      },
      {
        "color": "Style 2",
        "image": "assets/img/products/f7da1d074873.webp"
      }
    ]
  },
  {
    "id": "sc-19642-mom-fit-pant",
    "name": "Mom Fit Pant \u2013 Navy Blue",
    "category": "pants",
    "subcategory": "mom-fit-pant",
    "subcategoryLabel": "Mom Fit Pants",
    "price": 599,
    "mrp": 999,
    "rating": 4.7,
    "reviews": 156,
    "tag": "",
    "sizes": [
      "30",
      "32",
      "34",
      "36"
    ],
    "description": "Premium Mom Fit Pants from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/d6a6e85c26d3.webp"
      },
      {
        "color": "Style 2",
        "image": "assets/img/products/f7da1d074873.webp"
      }
    ]
  },
  {
    "id": "sc-19641-mom-fit-pant",
    "name": "Mom Fit Pant \u2013 Pearl Grey",
    "category": "pants",
    "subcategory": "mom-fit-pant",
    "subcategoryLabel": "Mom Fit Pants",
    "price": 599,
    "mrp": 999,
    "rating": 4.8,
    "reviews": 155,
    "tag": "",
    "sizes": [
      "30",
      "32",
      "34",
      "36"
    ],
    "description": "Premium Mom Fit Pants from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/59a2c8ac1034.webp"
      },
      {
        "color": "Style 2",
        "image": "assets/img/products/f7da1d074873.webp"
      }
    ]
  },
  {
    "id": "sc-19640-mom-fit-pant",
    "name": "Mom Fit Pant \u2013 Olive Green",
    "category": "pants",
    "subcategory": "mom-fit-pant",
    "subcategoryLabel": "Mom Fit Pants",
    "price": 599,
    "mrp": 999,
    "rating": 4.9,
    "reviews": 154,
    "tag": "",
    "sizes": [
      "30",
      "32",
      "34",
      "36"
    ],
    "description": "Premium Mom Fit Pants from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/9e4d53617410.webp"
      },
      {
        "color": "Style 2",
        "image": "assets/img/products/f7da1d074873.webp"
      }
    ]
  },
  {
    "id": "sc-25742-traveller-pant",
    "name": "Traveler Pant \u2013 Navy Blue",
    "category": "pants",
    "subcategory": "traveller-pant",
    "subcategoryLabel": "Traveller Pants",
    "price": 549,
    "mrp": 699,
    "rating": 4.6,
    "reviews": 176,
    "tag": "NEW",
    "sizes": [
      "30",
      "32",
      "34",
      "36"
    ],
    "description": "Premium Traveller Pants from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/de0676b21bc6.webp"
      }
    ]
  },
  {
    "id": "sc-25741-traveller-pant",
    "name": "Traveler Pant \u2013 Dark Olive Brown",
    "category": "pants",
    "subcategory": "traveller-pant",
    "subcategoryLabel": "Traveller Pants",
    "price": 549,
    "mrp": 699,
    "rating": 4.7,
    "reviews": 175,
    "tag": "BESTSELLER",
    "sizes": [
      "30",
      "32",
      "34",
      "36"
    ],
    "description": "Premium Traveller Pants from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/c108ae74f51d.webp"
      }
    ]
  },
  {
    "id": "sc-25740-traveller-pant",
    "name": "Traveler Pant \u2013 Steel Blue Grey",
    "category": "pants",
    "subcategory": "traveller-pant",
    "subcategoryLabel": "Traveller Pants",
    "price": 549,
    "mrp": 699,
    "rating": 4.8,
    "reviews": 174,
    "tag": "",
    "sizes": [
      "30",
      "32",
      "34",
      "36"
    ],
    "description": "Premium Traveller Pants from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/8ad8f981b53c.webp"
      }
    ]
  },
  {
    "id": "sc-25709-traveller-pant",
    "name": "Traveler Pant \u2013 Beige (Cream)",
    "category": "pants",
    "subcategory": "traveller-pant",
    "subcategoryLabel": "Traveller Pants",
    "price": 549,
    "mrp": 699,
    "rating": 4.9,
    "reviews": 143,
    "tag": "",
    "sizes": [
      "30",
      "32",
      "34",
      "36"
    ],
    "description": "Premium Traveller Pants from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/94b6d15b0d20.webp"
      }
    ]
  },
  {
    "id": "sc-25708-traveller-pant",
    "name": "Traveler Pant \u2013 Light Olive Green",
    "category": "pants",
    "subcategory": "traveller-pant",
    "subcategoryLabel": "Traveller Pants",
    "price": 549,
    "mrp": 699,
    "rating": 4.6,
    "reviews": 142,
    "tag": "",
    "sizes": [
      "30",
      "32",
      "34",
      "36"
    ],
    "description": "Premium Traveller Pants from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/dfe70e2d0985.webp"
      }
    ]
  },
  {
    "id": "sc-25707-traveller-pant",
    "name": "Traveler Pant \u2013 Taupe Grey",
    "category": "pants",
    "subcategory": "traveller-pant",
    "subcategoryLabel": "Traveller Pants",
    "price": 549,
    "mrp": 699,
    "rating": 4.7,
    "reviews": 141,
    "tag": "",
    "sizes": [
      "30",
      "32",
      "34",
      "36"
    ],
    "description": "Premium Traveller Pants from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/364685f5b7ca.webp"
      }
    ]
  },
  {
    "id": "sc-25706-traveller-pant",
    "name": "Traveler Pant \u2013 Light Grey (Ash Grey)",
    "category": "pants",
    "subcategory": "traveller-pant",
    "subcategoryLabel": "Traveller Pants",
    "price": 549,
    "mrp": 699,
    "rating": 4.8,
    "reviews": 140,
    "tag": "",
    "sizes": [
      "30",
      "32",
      "34",
      "36"
    ],
    "description": "Premium Traveller Pants from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/9d485f5c3a58.webp"
      }
    ]
  },
  {
    "id": "sc-25705-traveller-pant",
    "name": "Traveler Pant \u2013 Black",
    "category": "pants",
    "subcategory": "traveller-pant",
    "subcategoryLabel": "Traveller Pants",
    "price": 549,
    "mrp": 699,
    "rating": 4.9,
    "reviews": 139,
    "tag": "",
    "sizes": [
      "30",
      "32",
      "34",
      "36"
    ],
    "description": "Premium Traveller Pants from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/0a87ca3f8cf4.webp"
      }
    ]
  },
  {
    "id": "sc-20896-acid-wash-tees",
    "name": "Acid Wash T Shirt \u2013 Sky Blue",
    "category": "tshirts",
    "subcategory": "acid-wash-tees",
    "subcategoryLabel": "Acid Wash T-Shirts",
    "price": 199,
    "mrp": 599,
    "rating": 4.6,
    "reviews": 270,
    "tag": "NEW",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "description": "Premium Acid Wash T-Shirts from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/303d5f1799bb.webp"
      },
      {
        "color": "Style 2",
        "image": "assets/img/products/78bdd19a8981.webp"
      }
    ]
  },
  {
    "id": "sc-20895-acid-wash-tees",
    "name": "Acid Wash T Shirt \u2013 Coffee Brown",
    "category": "tshirts",
    "subcategory": "acid-wash-tees",
    "subcategoryLabel": "Acid Wash T-Shirts",
    "price": 199,
    "mrp": 599,
    "rating": 4.7,
    "reviews": 269,
    "tag": "BESTSELLER",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "description": "Premium Acid Wash T-Shirts from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/db9b94d22927.webp"
      },
      {
        "color": "Style 2",
        "image": "assets/img/products/78bdd19a8981.webp"
      }
    ]
  },
  {
    "id": "sc-20894-acid-wash-tees",
    "name": "Acid Wash T Shirt \u2013 Dark Brown",
    "category": "tshirts",
    "subcategory": "acid-wash-tees",
    "subcategoryLabel": "Acid Wash T-Shirts",
    "price": 199,
    "mrp": 599,
    "rating": 4.8,
    "reviews": 268,
    "tag": "",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "description": "Premium Acid Wash T-Shirts from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/f4cccd61c0ed.webp"
      },
      {
        "color": "Style 2",
        "image": "assets/img/products/78bdd19a8981.webp"
      }
    ]
  },
  {
    "id": "sc-20893-acid-wash-tees",
    "name": "Acid Wash T Shirt \u2013 Light Olive Green",
    "category": "tshirts",
    "subcategory": "acid-wash-tees",
    "subcategoryLabel": "Acid Wash T-Shirts",
    "price": 199,
    "mrp": 599,
    "rating": 4.9,
    "reviews": 267,
    "tag": "",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "description": "Premium Acid Wash T-Shirts from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/3240099c38aa.webp"
      },
      {
        "color": "Style 2",
        "image": "assets/img/products/78bdd19a8981.webp"
      }
    ]
  },
  {
    "id": "sc-20859-acid-wash-tees",
    "name": "Acid Wash T Shirt \u2013 Light Blue",
    "category": "tshirts",
    "subcategory": "acid-wash-tees",
    "subcategoryLabel": "Acid Wash T-Shirts",
    "price": 199,
    "mrp": 599,
    "rating": 4.6,
    "reviews": 233,
    "tag": "",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "description": "Premium Acid Wash T-Shirts from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/e7c87912ca15.webp"
      },
      {
        "color": "Style 2",
        "image": "assets/img/products/78bdd19a8981.webp"
      }
    ]
  },
  {
    "id": "sc-24961-polo-tees",
    "name": "Polo T-Shirt \u2013 Sky Blue",
    "category": "tshirts",
    "subcategory": "polo-tees",
    "subcategoryLabel": "Polo T-Shirts",
    "price": 199,
    "mrp": 499,
    "rating": 4.6,
    "reviews": 155,
    "tag": "NEW",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "description": "Polo T-Shirt",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/00e46dd3d704.webp"
      },
      {
        "color": "Style 2",
        "image": "assets/img/products/db69a168c984.webp"
      }
    ]
  },
  {
    "id": "sc-24960-polo-tees",
    "name": "Polo T-Shirt \u2013 Light Grey",
    "category": "tshirts",
    "subcategory": "polo-tees",
    "subcategoryLabel": "Polo T-Shirts",
    "price": 199,
    "mrp": 499,
    "rating": 4.7,
    "reviews": 154,
    "tag": "BESTSELLER",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "description": "Polo T-Shirt",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/7362eea73cc3.webp"
      },
      {
        "color": "Style 2",
        "image": "assets/img/products/db69a168c984.webp"
      }
    ]
  },
  {
    "id": "sc-24959-polo-tees",
    "name": "Polo T-Shirt \u2013 Turquoise Blue",
    "category": "tshirts",
    "subcategory": "polo-tees",
    "subcategoryLabel": "Polo T-Shirts",
    "price": 199,
    "mrp": 499,
    "rating": 4.8,
    "reviews": 153,
    "tag": "",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "description": "Polo T-Shirt",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/1cf645875d6b.webp"
      },
      {
        "color": "Style 2",
        "image": "assets/img/products/db69a168c984.webp"
      }
    ]
  },
  {
    "id": "sc-24928-polo-tees",
    "name": "Polo T-Shirt \u2013 Maroon",
    "category": "tshirts",
    "subcategory": "polo-tees",
    "subcategoryLabel": "Polo T-Shirts",
    "price": 199,
    "mrp": 499,
    "rating": 4.9,
    "reviews": 122,
    "tag": "",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "description": "Polo T-Shirt",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/570b23c1d255.webp"
      },
      {
        "color": "Style 2",
        "image": "assets/img/products/db69a168c984.webp"
      }
    ]
  },
  {
    "id": "sc-24927-polo-tees",
    "name": "Polo T-Shirt \u2013 Light Beige",
    "category": "tshirts",
    "subcategory": "polo-tees",
    "subcategoryLabel": "Polo T-Shirts",
    "price": 199,
    "mrp": 499,
    "rating": 4.6,
    "reviews": 121,
    "tag": "",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "description": "Polo T-Shirt",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/8879ae8aa471.webp"
      },
      {
        "color": "Style 2",
        "image": "assets/img/products/db69a168c984.webp"
      }
    ]
  },
  {
    "id": "sc-24926-polo-tees",
    "name": "Polo T-Shirt \u2013 Navy Blue",
    "category": "tshirts",
    "subcategory": "polo-tees",
    "subcategoryLabel": "Polo T-Shirts",
    "price": 199,
    "mrp": 499,
    "rating": 4.7,
    "reviews": 120,
    "tag": "",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "description": "Polo T-Shirt",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/e8d190dc2178.webp"
      },
      {
        "color": "Style 2",
        "image": "assets/img/products/db69a168c984.webp"
      }
    ]
  },
  {
    "id": "sc-24925-polo-tees",
    "name": "Polo T-Shirt \u2013 Lemon Yellow",
    "category": "tshirts",
    "subcategory": "polo-tees",
    "subcategoryLabel": "Polo T-Shirts",
    "price": 199,
    "mrp": 499,
    "rating": 4.8,
    "reviews": 119,
    "tag": "",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "description": "Polo T-Shirt",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/54522428d065.webp"
      },
      {
        "color": "Style 2",
        "image": "assets/img/products/db69a168c984.webp"
      }
    ]
  },
  {
    "id": "sc-24924-polo-tees",
    "name": "Polo T-Shirt \u2013 Baby Pink",
    "category": "tshirts",
    "subcategory": "polo-tees",
    "subcategoryLabel": "Polo T-Shirts",
    "price": 199,
    "mrp": 499,
    "rating": 4.9,
    "reviews": 118,
    "tag": "",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "description": "Polo T-Shirt",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/25bb6e118c35.webp"
      },
      {
        "color": "Style 2",
        "image": "assets/img/products/db69a168c984.webp"
      }
    ]
  },
  {
    "id": "sc-27571-full-hand-tees",
    "name": "Full Hand T Shirt \u2013 Black + White",
    "category": "tshirts",
    "subcategory": "full-hand-tees",
    "subcategoryLabel": "Full Hand T-Shirts",
    "price": 369,
    "mrp": 599,
    "rating": 4.6,
    "reviews": 105,
    "tag": "NEW",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "description": "Premium Full Hand T-Shirts from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/546a361f2559.webp"
      },
      {
        "color": "Style 2",
        "image": "assets/img/products/8a967c6836af.webp"
      }
    ]
  },
  {
    "id": "sc-27570-full-hand-tees",
    "name": "Full Hand T Shirt \u2013 Sky Blue + White & Red",
    "category": "tshirts",
    "subcategory": "full-hand-tees",
    "subcategoryLabel": "Full Hand T-Shirts",
    "price": 369,
    "mrp": 599,
    "rating": 4.7,
    "reviews": 104,
    "tag": "BESTSELLER",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "description": "Premium Full Hand T-Shirts from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/d392e2979e8f.webp"
      },
      {
        "color": "Style 2",
        "image": "assets/img/products/8a967c6836af.webp"
      }
    ]
  },
  {
    "id": "sc-27539-full-hand-tees",
    "name": "Full Hand T Shirt \u2013 Teal Green + White & Red",
    "category": "tshirts",
    "subcategory": "full-hand-tees",
    "subcategoryLabel": "Full Hand T-Shirts",
    "price": 369,
    "mrp": 599,
    "rating": 4.8,
    "reviews": 263,
    "tag": "",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "description": "Premium Full Hand T-Shirts from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/27a6af7ef520.webp"
      },
      {
        "color": "Style 2",
        "image": "assets/img/products/8a967c6836af.webp"
      }
    ]
  },
  {
    "id": "sc-27538-full-hand-tees",
    "name": "Full Hand T Shirt \u2013 Royal Blue + White & Red",
    "category": "tshirts",
    "subcategory": "full-hand-tees",
    "subcategoryLabel": "Full Hand T-Shirts",
    "price": 369,
    "mrp": 599,
    "rating": 4.9,
    "reviews": 262,
    "tag": "",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "description": "Premium Full Hand T-Shirts from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/a06030674f07.webp"
      },
      {
        "color": "Style 2",
        "image": "assets/img/products/8a967c6836af.webp"
      }
    ]
  },
  {
    "id": "sc-27537-full-hand-tees",
    "name": "Full Hand T Shirt \u2013 Dark Grey + White & Red",
    "category": "tshirts",
    "subcategory": "full-hand-tees",
    "subcategoryLabel": "Full Hand T-Shirts",
    "price": 369,
    "mrp": 599,
    "rating": 4.6,
    "reviews": 261,
    "tag": "",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "description": "Premium Full Hand T-Shirts from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/fc88889a99f3.webp"
      },
      {
        "color": "Style 2",
        "image": "assets/img/products/8a967c6836af.webp"
      }
    ]
  },
  {
    "id": "sc-27536-full-hand-tees",
    "name": "Full Hand T Shirt \u2013 Light Grey + White & Red",
    "category": "tshirts",
    "subcategory": "full-hand-tees",
    "subcategoryLabel": "Full Hand T-Shirts",
    "price": 369,
    "mrp": 599,
    "rating": 4.7,
    "reviews": 260,
    "tag": "",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "description": "Premium Full Hand T-Shirts from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/2771cddaeb49.webp"
      },
      {
        "color": "Style 2",
        "image": "assets/img/products/8a967c6836af.webp"
      }
    ]
  },
  {
    "id": "sc-27535-full-hand-tees",
    "name": "Full Hand T Shirt \u2013 Chocolate Brown + White",
    "category": "tshirts",
    "subcategory": "full-hand-tees",
    "subcategoryLabel": "Full Hand T-Shirts",
    "price": 369,
    "mrp": 599,
    "rating": 4.8,
    "reviews": 259,
    "tag": "",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "description": "Premium Full Hand T-Shirts from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/9b25d5387dad.webp"
      },
      {
        "color": "Style 2",
        "image": "assets/img/products/8a967c6836af.webp"
      }
    ]
  },
  {
    "id": "sc-27534-full-hand-tees",
    "name": "Full Hand T Shirt \u2013 Off White + Red",
    "category": "tshirts",
    "subcategory": "full-hand-tees",
    "subcategoryLabel": "Full Hand T-Shirts",
    "price": 369,
    "mrp": 599,
    "rating": 4.9,
    "reviews": 258,
    "tag": "",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "description": "Premium Full Hand T-Shirts from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/1ad530a86105.webp"
      },
      {
        "color": "Style 2",
        "image": "assets/img/products/8a967c6836af.webp"
      }
    ]
  },
  {
    "id": "sc-25846-collar-tees",
    "name": "Collar T Shirt \u2013 Lavender Purple",
    "category": "tshirts",
    "subcategory": "collar-tees",
    "subcategoryLabel": "Collar T-Shirts",
    "price": 199,
    "mrp": 499,
    "rating": 4.6,
    "reviews": 90,
    "tag": "NEW",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "description": "Premium Collar T-Shirts from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/0a6bdcba610a.webp"
      },
      {
        "color": "Style 2",
        "image": "assets/img/products/33f71336fa0f.webp"
      }
    ]
  },
  {
    "id": "sc-25845-collar-tees",
    "name": "Collar T Shirt \u2013 Black",
    "category": "tshirts",
    "subcategory": "collar-tees",
    "subcategoryLabel": "Collar T-Shirts",
    "price": 199,
    "mrp": 499,
    "rating": 4.7,
    "reviews": 89,
    "tag": "BESTSELLER",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "description": "Premium Collar T-Shirts from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/65d7d16e169d.webp"
      },
      {
        "color": "Style 2",
        "image": "assets/img/products/33f71336fa0f.webp"
      }
    ]
  },
  {
    "id": "sc-25844-collar-tees",
    "name": "Collar T Shirt \u2013 Sky Blue",
    "category": "tshirts",
    "subcategory": "collar-tees",
    "subcategoryLabel": "Collar T-Shirts",
    "price": 199,
    "mrp": 499,
    "rating": 4.8,
    "reviews": 88,
    "tag": "",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "description": "Premium Collar T-Shirts from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/750ece2f6033.webp"
      },
      {
        "color": "Style 2",
        "image": "assets/img/products/33f71336fa0f.webp"
      }
    ]
  },
  {
    "id": "sc-25842-collar-tees",
    "name": "Collar T Shirt \u2013 Pastel Yellow",
    "category": "tshirts",
    "subcategory": "collar-tees",
    "subcategoryLabel": "Collar T-Shirts",
    "price": 199,
    "mrp": 499,
    "rating": 4.9,
    "reviews": 86,
    "tag": "",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "description": "Premium Collar T-Shirts from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/c757597f534b.webp"
      },
      {
        "color": "Style 2",
        "image": "assets/img/products/33f71336fa0f.webp"
      }
    ]
  },
  {
    "id": "sc-25841-collar-tees",
    "name": "Collar T Shirt \u2013 Light Grey (Silver Grey)",
    "category": "tshirts",
    "subcategory": "collar-tees",
    "subcategoryLabel": "Collar T-Shirts",
    "price": 199,
    "mrp": 499,
    "rating": 4.6,
    "reviews": 85,
    "tag": "",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "description": "Premium Collar T-Shirts from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/91b162058702.webp"
      },
      {
        "color": "Style 2",
        "image": "assets/img/products/33f71336fa0f.webp"
      }
    ]
  },
  {
    "id": "sc-25810-collar-tees",
    "name": "Collar T Shirt \u2013 Crimson Red",
    "category": "tshirts",
    "subcategory": "collar-tees",
    "subcategoryLabel": "Collar T-Shirts",
    "price": 199,
    "mrp": 499,
    "rating": 4.7,
    "reviews": 244,
    "tag": "",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "description": "Premium Collar T-Shirts from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/a913b4fae728.webp"
      },
      {
        "color": "Style 2",
        "image": "assets/img/products/33f71336fa0f.webp"
      }
    ]
  },
  {
    "id": "sc-25809-collar-tees",
    "name": "Collar T Shirt \u2013 Navy Blue",
    "category": "tshirts",
    "subcategory": "collar-tees",
    "subcategoryLabel": "Collar T-Shirts",
    "price": 199,
    "mrp": 499,
    "rating": 4.8,
    "reviews": 243,
    "tag": "",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "description": "Premium Collar T-Shirts from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/f570b7bc6d59.webp"
      },
      {
        "color": "Style 2",
        "image": "assets/img/products/33f71336fa0f.webp"
      }
    ]
  },
  {
    "id": "sc-25808-collar-tees",
    "name": "Collar T Shirt \u2013 Medium Grey",
    "category": "tshirts",
    "subcategory": "collar-tees",
    "subcategoryLabel": "Collar T-Shirts",
    "price": 199,
    "mrp": 499,
    "rating": 4.9,
    "reviews": 242,
    "tag": "",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "description": "Premium Collar T-Shirts from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/6d19762f0ffe.webp"
      },
      {
        "color": "Style 2",
        "image": "assets/img/products/33f71336fa0f.webp"
      }
    ]
  },
  {
    "id": "sc-27069-stripe-tees",
    "name": "Stripe T Shirt \u2013 Sky Blue",
    "category": "tshirts",
    "subcategory": "stripe-tees",
    "subcategoryLabel": "Stripe T-Shirts",
    "price": 199,
    "mrp": 499,
    "rating": 4.6,
    "reviews": 173,
    "tag": "NEW",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "description": "Premium Stripe T-Shirts from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/ef5093a72f35.webp"
      },
      {
        "color": "Style 2",
        "image": "assets/img/products/244b3a14eab7.webp"
      }
    ]
  },
  {
    "id": "sc-27068-stripe-tees",
    "name": "Stripe T Shirt \u2013 Black",
    "category": "tshirts",
    "subcategory": "stripe-tees",
    "subcategoryLabel": "Stripe T-Shirts",
    "price": 199,
    "mrp": 499,
    "rating": 4.7,
    "reviews": 172,
    "tag": "BESTSELLER",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "description": "Premium Stripe T-Shirts from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/3884d49f73cf.webp"
      },
      {
        "color": "Style 2",
        "image": "assets/img/products/244b3a14eab7.webp"
      }
    ]
  },
  {
    "id": "sc-27067-stripe-tees",
    "name": "Stripe T Shirt \u2013 Rose Pink",
    "category": "tshirts",
    "subcategory": "stripe-tees",
    "subcategoryLabel": "Stripe T-Shirts",
    "price": 199,
    "mrp": 499,
    "rating": 4.8,
    "reviews": 171,
    "tag": "",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "description": "Premium Stripe T-Shirts from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/8d96bafa1560.webp"
      },
      {
        "color": "Style 2",
        "image": "assets/img/products/244b3a14eab7.webp"
      }
    ]
  },
  {
    "id": "sc-27066-stripe-tees",
    "name": "Stripe T Shirt \u2013 Dark Navy Blue",
    "category": "tshirts",
    "subcategory": "stripe-tees",
    "subcategoryLabel": "Stripe T-Shirts",
    "price": 199,
    "mrp": 499,
    "rating": 4.9,
    "reviews": 170,
    "tag": "",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "description": "Premium Stripe T-Shirts from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/8102acbece90.webp"
      },
      {
        "color": "Style 2",
        "image": "assets/img/products/244b3a14eab7.webp"
      }
    ]
  },
  {
    "id": "sc-27065-stripe-tees",
    "name": "Stripe T Shirt \u2013 Navy Blue",
    "category": "tshirts",
    "subcategory": "stripe-tees",
    "subcategoryLabel": "Stripe T-Shirts",
    "price": 199,
    "mrp": 499,
    "rating": 4.6,
    "reviews": 169,
    "tag": "",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "description": "Premium Stripe T-Shirts from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/12a59c3cf18e.webp"
      },
      {
        "color": "Style 2",
        "image": "assets/img/products/244b3a14eab7.webp"
      }
    ]
  },
  {
    "id": "sc-27034-stripe-tees",
    "name": "Stripe T Shirt \u2013 Dusty Pink",
    "category": "tshirts",
    "subcategory": "stripe-tees",
    "subcategoryLabel": "Stripe T-Shirts",
    "price": 199,
    "mrp": 499,
    "rating": 4.7,
    "reviews": 138,
    "tag": "",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "description": "Premium Stripe T-Shirts from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/11b07a89dec0.webp"
      },
      {
        "color": "Style 2",
        "image": "assets/img/products/244b3a14eab7.webp"
      }
    ]
  },
  {
    "id": "sc-27033-stripe-tees",
    "name": "Stripe T Shirt \u2013 Chocolate Brown",
    "category": "tshirts",
    "subcategory": "stripe-tees",
    "subcategoryLabel": "Stripe T-Shirts",
    "price": 199,
    "mrp": 499,
    "rating": 4.8,
    "reviews": 137,
    "tag": "",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "description": "Premium Stripe T-Shirts from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/68dc36b17b07.webp"
      },
      {
        "color": "Style 2",
        "image": "assets/img/products/244b3a14eab7.webp"
      }
    ]
  },
  {
    "id": "sc-27032-stripe-tees",
    "name": "Stripe T Shirt \u2013 Mint Green",
    "category": "tshirts",
    "subcategory": "stripe-tees",
    "subcategoryLabel": "Stripe T-Shirts",
    "price": 199,
    "mrp": 499,
    "rating": 4.9,
    "reviews": 136,
    "tag": "",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "description": "Premium Stripe T-Shirts from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/cf3b0f8aa347.webp"
      },
      {
        "color": "Style 2",
        "image": "assets/img/products/244b3a14eab7.webp"
      }
    ]
  },
  {
    "id": "sc-25276-printed-tees",
    "name": "Printed T-Shirt \u2013 Maroon",
    "category": "tshirts",
    "subcategory": "printed-tees",
    "subcategoryLabel": "Printed T-Shirts",
    "price": 189,
    "mrp": 499,
    "rating": 4.6,
    "reviews": 90,
    "tag": "NEW",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "description": "Premium Printed T-Shirts from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/2c8eef8cbe7a.webp"
      },
      {
        "color": "Style 2",
        "image": "assets/img/products/7120d89936fd.webp"
      }
    ]
  },
  {
    "id": "sc-25245-printed-tees",
    "name": "Printed T-Shirt \u2013 White & Aqua Blue",
    "category": "tshirts",
    "subcategory": "printed-tees",
    "subcategoryLabel": "Printed T-Shirts",
    "price": 189,
    "mrp": 499,
    "rating": 4.7,
    "reviews": 249,
    "tag": "BESTSELLER",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "description": "Premium Printed T-Shirts from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/7a527744b10b.webp"
      },
      {
        "color": "Style 2",
        "image": "assets/img/products/7120d89936fd.webp"
      }
    ]
  },
  {
    "id": "sc-25244-printed-tees",
    "name": "Printed T-Shirt \u2013 Sky Blue",
    "category": "tshirts",
    "subcategory": "printed-tees",
    "subcategoryLabel": "Printed T-Shirts",
    "price": 189,
    "mrp": 499,
    "rating": 4.8,
    "reviews": 248,
    "tag": "",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "description": "Premium Printed T-Shirts from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/f1a41d4f454b.webp"
      },
      {
        "color": "Style 2",
        "image": "assets/img/products/7120d89936fd.webp"
      }
    ]
  },
  {
    "id": "sc-25243-printed-tees",
    "name": "Printed T-Shirt \u2013 White & Yellow",
    "category": "tshirts",
    "subcategory": "printed-tees",
    "subcategoryLabel": "Printed T-Shirts",
    "price": 189,
    "mrp": 499,
    "rating": 4.9,
    "reviews": 247,
    "tag": "",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "description": "Premium Printed T-Shirts from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/cf447b07f5a9.webp"
      }
    ]
  },
  {
    "id": "sc-25242-printed-tees",
    "name": "Printed T-Shirt \u2013 Beige",
    "category": "tshirts",
    "subcategory": "printed-tees",
    "subcategoryLabel": "Printed T-Shirts",
    "price": 189,
    "mrp": 499,
    "rating": 4.6,
    "reviews": 246,
    "tag": "",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "description": "Premium Printed T-Shirts from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/d0d84d14705c.webp"
      },
      {
        "color": "Style 2",
        "image": "assets/img/products/7120d89936fd.webp"
      }
    ]
  },
  {
    "id": "sc-25241-printed-tees",
    "name": "Printed T-Shirt \u2013 Navy Blue",
    "category": "tshirts",
    "subcategory": "printed-tees",
    "subcategoryLabel": "Printed T-Shirts",
    "price": 189,
    "mrp": 499,
    "rating": 4.7,
    "reviews": 245,
    "tag": "",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "description": "Premium Printed T-Shirts from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/df0677271026.webp"
      },
      {
        "color": "Style 2",
        "image": "assets/img/products/7120d89936fd.webp"
      }
    ]
  },
  {
    "id": "sc-25240-printed-tees",
    "name": "Printed T-Shirt \u2013 Black & Grey",
    "category": "tshirts",
    "subcategory": "printed-tees",
    "subcategoryLabel": "Printed T-Shirts",
    "price": 189,
    "mrp": 499,
    "rating": 4.8,
    "reviews": 244,
    "tag": "",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "description": "Premium Printed T-Shirts from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/29a8a3fd8513.webp"
      },
      {
        "color": "Style 2",
        "image": "assets/img/products/7120d89936fd.webp"
      }
    ]
  },
  {
    "id": "sc-16173-zipper-tees",
    "name": "Zipper T Shirt \u2013 Ice Grey (M-XL)",
    "category": "tshirts",
    "subcategory": "zipper-tees",
    "subcategoryLabel": "Zipper T-Shirts",
    "price": 219,
    "mrp": 499,
    "rating": 4.6,
    "reviews": 107,
    "tag": "NEW",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "description": "Premium Zipper T-Shirts from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/f1cf8bd4fff5.webp"
      },
      {
        "color": "Style 2",
        "image": "assets/img/products/9f975a57f2b7.webp"
      }
    ]
  },
  {
    "id": "sc-16172-zipper-tees",
    "name": "Zipper T Shirt \u2013 Teal Green (M-XL)",
    "category": "tshirts",
    "subcategory": "zipper-tees",
    "subcategoryLabel": "Zipper T-Shirts",
    "price": 219,
    "mrp": 499,
    "rating": 4.7,
    "reviews": 106,
    "tag": "BESTSELLER",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "description": "Premium Zipper T-Shirts from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/80df315dd55c.webp"
      },
      {
        "color": "Style 2",
        "image": "assets/img/products/9f975a57f2b7.webp"
      }
    ]
  },
  {
    "id": "sc-16171-zipper-tees",
    "name": "Zipper T Shirt \u2013 Silver Grey (M-XL)",
    "category": "tshirts",
    "subcategory": "zipper-tees",
    "subcategoryLabel": "Zipper T-Shirts",
    "price": 219,
    "mrp": 499,
    "rating": 4.8,
    "reviews": 105,
    "tag": "",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "description": "Premium Zipper T-Shirts from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/dbdacc324acb.webp"
      },
      {
        "color": "Style 2",
        "image": "assets/img/products/9f975a57f2b7.webp"
      }
    ]
  },
  {
    "id": "sc-16170-zipper-tees",
    "name": "Zipper T Shirt \u2013 Jet Black (M-XL)",
    "category": "tshirts",
    "subcategory": "zipper-tees",
    "subcategoryLabel": "Zipper T-Shirts",
    "price": 219,
    "mrp": 499,
    "rating": 4.9,
    "reviews": 104,
    "tag": "",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "description": "Premium Zipper T-Shirts from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/1ad52ca2b496.webp"
      },
      {
        "color": "Style 2",
        "image": "assets/img/products/9f975a57f2b7.webp"
      }
    ]
  },
  {
    "id": "sc-16169-zipper-tees",
    "name": "Zipper T Shirt \u2013 Dusty Rose (M-XL)",
    "category": "tshirts",
    "subcategory": "zipper-tees",
    "subcategoryLabel": "Zipper T-Shirts",
    "price": 219,
    "mrp": 499,
    "rating": 4.6,
    "reviews": 103,
    "tag": "",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "description": "Premium Zipper T-Shirts from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/91d8b4a068aa.webp"
      },
      {
        "color": "Style 2",
        "image": "assets/img/products/9f975a57f2b7.webp"
      }
    ]
  },
  {
    "id": "sc-16168-zipper-tees",
    "name": "Zipper T Shirt \u2013 Navy Blue (M-XL)",
    "category": "tshirts",
    "subcategory": "zipper-tees",
    "subcategoryLabel": "Zipper T-Shirts",
    "price": 219,
    "mrp": 499,
    "rating": 4.7,
    "reviews": 102,
    "tag": "",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "description": "Premium Zipper T-Shirts from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/68b247cb252c.webp"
      },
      {
        "color": "Style 2",
        "image": "assets/img/products/9f975a57f2b7.webp"
      }
    ]
  },
  {
    "id": "sc-16167-zipper-tees",
    "name": "Zipper T Shirt \u2013 Sand Beige (M-XL)",
    "category": "tshirts",
    "subcategory": "zipper-tees",
    "subcategoryLabel": "Zipper T-Shirts",
    "price": 219,
    "mrp": 499,
    "rating": 4.8,
    "reviews": 101,
    "tag": "",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "description": "Premium Zipper T-Shirts from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/2dac46fac529.webp"
      },
      {
        "color": "Style 2",
        "image": "assets/img/products/9f975a57f2b7.webp"
      }
    ]
  },
  {
    "id": "sc-27311-fifa-tees",
    "name": "FIFA T Shirt \u2013 Germany \u2013 Black",
    "category": "tshirts",
    "subcategory": "fifa-tees",
    "subcategoryLabel": "FIFA T-Shirts",
    "price": 139,
    "mrp": 499,
    "rating": 4.6,
    "reviews": 225,
    "tag": "NEW",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "description": "Premium FIFA T-Shirts from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/83ccc7482f61.webp"
      }
    ]
  },
  {
    "id": "sc-27310-fifa-tees",
    "name": "FIFA T Shirt \u2013 Brasil \u2013 Yellow / Brazil Yellow",
    "category": "tshirts",
    "subcategory": "fifa-tees",
    "subcategoryLabel": "FIFA T-Shirts",
    "price": 139,
    "mrp": 499,
    "rating": 4.7,
    "reviews": 224,
    "tag": "BESTSELLER",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "description": "Premium FIFA T-Shirts from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/d413c9fbd149.webp"
      }
    ]
  },
  {
    "id": "sc-27309-fifa-tees",
    "name": "FIFA T Shirt \u2013 Mexico \u2013 Green",
    "category": "tshirts",
    "subcategory": "fifa-tees",
    "subcategoryLabel": "FIFA T-Shirts",
    "price": 139,
    "mrp": 499,
    "rating": 4.8,
    "reviews": 223,
    "tag": "",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "description": "Premium FIFA T-Shirts from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/c92a89e425d3.webp"
      }
    ]
  },
  {
    "id": "sc-27308-fifa-tees",
    "name": "FIFA T Shirt \u2013 Portugal \u2013 Maroon / Burgundy",
    "category": "tshirts",
    "subcategory": "fifa-tees",
    "subcategoryLabel": "FIFA T-Shirts",
    "price": 139,
    "mrp": 499,
    "rating": 4.9,
    "reviews": 222,
    "tag": "",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "description": "Premium FIFA T-Shirts from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/3c604bbc95dc.webp"
      }
    ]
  },
  {
    "id": "sc-27276-fifa-tees",
    "name": "FIFA T Shirt \u2013 Canada 26 \u2013 Bright Red",
    "category": "tshirts",
    "subcategory": "fifa-tees",
    "subcategoryLabel": "FIFA T-Shirts",
    "price": 139,
    "mrp": 499,
    "rating": 4.6,
    "reviews": 190,
    "tag": "",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "description": "Premium FIFA T-Shirts from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/58756a3e9fc0.webp"
      }
    ]
  },
  {
    "id": "sc-27275-fifa-tees",
    "name": "FIFA T Shirt \u2013 Italia \u2013 Royal Blue",
    "category": "tshirts",
    "subcategory": "fifa-tees",
    "subcategoryLabel": "FIFA T-Shirts",
    "price": 139,
    "mrp": 499,
    "rating": 4.7,
    "reviews": 189,
    "tag": "",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "description": "Premium FIFA T-Shirts from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/f441915ae61d.webp"
      }
    ]
  },
  {
    "id": "sc-27274-fifa-tees",
    "name": "FIFA T Shirt \u2013 Netherlands \u2013 Orange",
    "category": "tshirts",
    "subcategory": "fifa-tees",
    "subcategoryLabel": "FIFA T-Shirts",
    "price": 139,
    "mrp": 499,
    "rating": 4.8,
    "reviews": 188,
    "tag": "",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "description": "Premium FIFA T-Shirts from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/d9849181a798.webp"
      }
    ]
  },
  {
    "id": "sc-27273-fifa-tees",
    "name": "FIFA T Shirt \u2013 Canada \u2013 Red",
    "category": "tshirts",
    "subcategory": "fifa-tees",
    "subcategoryLabel": "FIFA T-Shirts",
    "price": 139,
    "mrp": 499,
    "rating": 4.9,
    "reviews": 187,
    "tag": "",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "description": "Premium FIFA T-Shirts from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/9ea0d7d69035.webp"
      }
    ]
  },
  {
    "id": "sc-4283-cargo-track-pants",
    "name": "cargo track (lime green)",
    "category": "trackpants",
    "subcategory": "cargo-track-pants",
    "subcategoryLabel": "Cargo Track Pants",
    "price": 189,
    "mrp": 599,
    "rating": 4.6,
    "reviews": 187,
    "tag": "NEW",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "description": "IMG_1180",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/0255af4068fc.webp"
      },
      {
        "color": "Style 2",
        "image": "assets/img/products/0255af4068fc.webp"
      }
    ]
  },
  {
    "id": "sc-1778-cargo-track-pants",
    "name": "cargo track light grey",
    "category": "trackpants",
    "subcategory": "cargo-track-pants",
    "subcategoryLabel": "Cargo Track Pants",
    "price": 189,
    "mrp": 299,
    "rating": 4.7,
    "reviews": 152,
    "tag": "BESTSELLER",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "description": "Premium Cargo Track Pants from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/449f1f92b4ce.webp"
      },
      {
        "color": "Style 2",
        "image": "assets/img/products/7436fadcff4e.webp"
      }
    ]
  },
  {
    "id": "sc-1773-cargo-track-pants",
    "name": "cargo track dark grey",
    "category": "trackpants",
    "subcategory": "cargo-track-pants",
    "subcategoryLabel": "Cargo Track Pants",
    "price": 189,
    "mrp": 299,
    "rating": 4.8,
    "reviews": 147,
    "tag": "",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "description": "Premium Cargo Track Pants from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/041e974df215.webp"
      },
      {
        "color": "Style 2",
        "image": "assets/img/products/001d5cd48556.webp"
      }
    ]
  },
  {
    "id": "sc-1768-cargo-track-pants",
    "name": "cargo track navy blue",
    "category": "trackpants",
    "subcategory": "cargo-track-pants",
    "subcategoryLabel": "Cargo Track Pants",
    "price": 189,
    "mrp": 299,
    "rating": 4.9,
    "reviews": 142,
    "tag": "",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "description": "Premium Cargo Track Pants from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/a18c45277e33.webp"
      },
      {
        "color": "Style 2",
        "image": "assets/img/products/c43d04be8f0f.webp"
      }
    ]
  },
  {
    "id": "sc-1763-cargo-track-pants",
    "name": "cargo track green",
    "category": "trackpants",
    "subcategory": "cargo-track-pants",
    "subcategoryLabel": "Cargo Track Pants",
    "price": 189,
    "mrp": 299,
    "rating": 4.6,
    "reviews": 137,
    "tag": "",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "description": "Premium Cargo Track Pants from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/cfb13dcbd68d.webp"
      },
      {
        "color": "Style 2",
        "image": "assets/img/products/34ec0a1d3aba.webp"
      }
    ]
  },
  {
    "id": "sc-1747-cargo-track-pants",
    "name": "cargo track black",
    "category": "trackpants",
    "subcategory": "cargo-track-pants",
    "subcategoryLabel": "Cargo Track Pants",
    "price": 189,
    "mrp": 299,
    "rating": 4.7,
    "reviews": 121,
    "tag": "",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "description": "Premium Cargo Track Pants from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/7588f919c893.webp"
      },
      {
        "color": "Style 2",
        "image": "assets/img/products/b1fd7185689e.webp"
      }
    ]
  },
  {
    "id": "sc-24569-lycra-track-pant",
    "name": "Lycra Track Pant \u2013 Jet Black",
    "category": "trackpants",
    "subcategory": "lycra-track-pant",
    "subcategoryLabel": "Lycra Track Pants",
    "price": 299,
    "mrp": 599,
    "rating": 4.6,
    "reviews": 143,
    "tag": "NEW",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "description": "Lycra Track Pant",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/2367af63038a.webp"
      },
      {
        "color": "Style 2",
        "image": "assets/img/products/0d0aa972fd62.webp"
      }
    ]
  },
  {
    "id": "sc-24568-lycra-track-pant",
    "name": "Lycra Track Pant \u2013 Royal Blue",
    "category": "trackpants",
    "subcategory": "lycra-track-pant",
    "subcategoryLabel": "Lycra Track Pants",
    "price": 299,
    "mrp": 599,
    "rating": 4.7,
    "reviews": 142,
    "tag": "BESTSELLER",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "description": "Lycra Track Pant",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/231d706b0836.webp"
      },
      {
        "color": "Style 2",
        "image": "assets/img/products/0d0aa972fd62.webp"
      }
    ]
  },
  {
    "id": "sc-24567-lycra-track-pant",
    "name": "Lycra Track Pant \u2013 Midnight Blue",
    "category": "trackpants",
    "subcategory": "lycra-track-pant",
    "subcategoryLabel": "Lycra Track Pants",
    "price": 299,
    "mrp": 599,
    "rating": 4.8,
    "reviews": 141,
    "tag": "",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "description": "Lycra Track Pant",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/edfe55ffb22a.webp"
      },
      {
        "color": "Style 2",
        "image": "assets/img/products/0d0aa972fd62.webp"
      }
    ]
  },
  {
    "id": "sc-24566-lycra-track-pant",
    "name": "Lycra Track Pant \u2013 Navy Blue",
    "category": "trackpants",
    "subcategory": "lycra-track-pant",
    "subcategoryLabel": "Lycra Track Pants",
    "price": 299,
    "mrp": 599,
    "rating": 4.9,
    "reviews": 140,
    "tag": "",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "description": "Lycra Track Pant",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/6249125847f8.webp"
      },
      {
        "color": "Style 2",
        "image": "assets/img/products/0d0aa972fd62.webp"
      }
    ]
  },
  {
    "id": "sc-24565-lycra-track-pant",
    "name": "Lycra Track Pant \u2013 Light Grey",
    "category": "trackpants",
    "subcategory": "lycra-track-pant",
    "subcategoryLabel": "Lycra Track Pants",
    "price": 299,
    "mrp": 599,
    "rating": 4.6,
    "reviews": 139,
    "tag": "",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "description": "Lycra Track Pant",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/3708f19f89dc.webp"
      },
      {
        "color": "Style 2",
        "image": "assets/img/products/0d0aa972fd62.webp"
      }
    ]
  },
  {
    "id": "sc-24635-lycra-track-pant",
    "name": "Cargo Track \u2013 Charcoal Grey",
    "category": "trackpants",
    "subcategory": "lycra-track-pant",
    "subcategoryLabel": "Lycra Track Pants",
    "price": 399,
    "mrp": 699,
    "rating": 4.7,
    "reviews": 209,
    "tag": "",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "description": "Cargo Track",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/4b9dc740a5b3.webp"
      },
      {
        "color": "Style 2",
        "image": "assets/img/products/a326fbc5c41c.webp"
      }
    ]
  },
  {
    "id": "sc-24634-lycra-track-pant",
    "name": "Cargo Track \u2013 Olive Green",
    "category": "trackpants",
    "subcategory": "lycra-track-pant",
    "subcategoryLabel": "Lycra Track Pants",
    "price": 399,
    "mrp": 699,
    "rating": 4.8,
    "reviews": 208,
    "tag": "",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "description": "Cargo Track",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/4b979f72fa88.webp"
      },
      {
        "color": "Style 2",
        "image": "assets/img/products/a326fbc5c41c.webp"
      }
    ]
  },
  {
    "id": "sc-24633-lycra-track-pant",
    "name": "Cargo Track \u2013 Light Grey",
    "category": "trackpants",
    "subcategory": "lycra-track-pant",
    "subcategoryLabel": "Lycra Track Pants",
    "price": 399,
    "mrp": 699,
    "rating": 4.9,
    "reviews": 207,
    "tag": "",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "description": "Cargo Track",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/21586facd221.webp"
      },
      {
        "color": "Style 2",
        "image": "assets/img/products/a326fbc5c41c.webp"
      }
    ]
  },
  {
    "id": "sc-25961-popcorn-track-pant",
    "name": "Popcorn Track Pant \u2013 Camel Beige",
    "category": "trackpants",
    "subcategory": "popcorn-track-pant",
    "subcategoryLabel": "Popcorn Track Pants",
    "price": 199,
    "mrp": 499,
    "rating": 4.6,
    "reviews": 205,
    "tag": "NEW",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "description": "Premium Popcorn Track Pants from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/a79f4a35ae51.webp"
      },
      {
        "color": "Style 2",
        "image": "assets/img/products/f4d7b04d2272.webp"
      }
    ]
  },
  {
    "id": "sc-25943-popcorn-track-pant",
    "name": "Popcorn Track Pant \u2013 Dark Chocolate Brown",
    "category": "trackpants",
    "subcategory": "popcorn-track-pant",
    "subcategoryLabel": "Popcorn Track Pants",
    "price": 199,
    "mrp": 499,
    "rating": 4.7,
    "reviews": 187,
    "tag": "BESTSELLER",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "description": "Premium Popcorn Track Pants from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/937fe9fad76b.webp"
      },
      {
        "color": "Style 2",
        "image": "assets/img/products/f4d7b04d2272.webp"
      }
    ]
  },
  {
    "id": "sc-25942-popcorn-track-pant",
    "name": "Popcorn Track Pant \u2013 Black",
    "category": "trackpants",
    "subcategory": "popcorn-track-pant",
    "subcategoryLabel": "Popcorn Track Pants",
    "price": 199,
    "mrp": 499,
    "rating": 4.8,
    "reviews": 186,
    "tag": "",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "description": "Premium Popcorn Track Pants from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/a0d55a10c353.webp"
      },
      {
        "color": "Style 2",
        "image": "assets/img/products/f4d7b04d2272.webp"
      }
    ]
  },
  {
    "id": "sc-25941-popcorn-track-pant",
    "name": "Popcorn Track Pant \u2013 Charcoal Grey",
    "category": "trackpants",
    "subcategory": "popcorn-track-pant",
    "subcategoryLabel": "Popcorn Track Pants",
    "price": 199,
    "mrp": 499,
    "rating": 4.9,
    "reviews": 185,
    "tag": "",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "description": "Premium Popcorn Track Pants from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/a693f48805ab.webp"
      },
      {
        "color": "Style 2",
        "image": "assets/img/products/f4d7b04d2272.webp"
      }
    ]
  },
  {
    "id": "sc-25940-popcorn-track-pant",
    "name": "Popcorn Track Pant \u2013 Navy Blue",
    "category": "trackpants",
    "subcategory": "popcorn-track-pant",
    "subcategoryLabel": "Popcorn Track Pants",
    "price": 199,
    "mrp": 499,
    "rating": 4.6,
    "reviews": 184,
    "tag": "",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "description": "Premium Popcorn Track Pants from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/75750eab40d3.webp"
      },
      {
        "color": "Style 2",
        "image": "assets/img/products/f4d7b04d2272.webp"
      }
    ]
  },
  {
    "id": "sc-18220-popcorn-track-pant",
    "name": "Baggy Track Pant \u2013 Navy blue",
    "category": "trackpants",
    "subcategory": "popcorn-track-pant",
    "subcategoryLabel": "Popcorn Track Pants",
    "price": 199,
    "mrp": 499,
    "rating": 4.7,
    "reviews": 254,
    "tag": "",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "description": "Premium Popcorn Track Pants from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/399bbc048371.webp"
      },
      {
        "color": "Style 2",
        "image": "assets/img/products/90da0d8c2c0c.webp"
      }
    ]
  },
  {
    "id": "sc-18175-popcorn-track-pant",
    "name": "Baggy Track Pant \u2013 Black",
    "category": "trackpants",
    "subcategory": "popcorn-track-pant",
    "subcategoryLabel": "Popcorn Track Pants",
    "price": 199,
    "mrp": 499,
    "rating": 4.8,
    "reviews": 209,
    "tag": "",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "description": "Premium Popcorn Track Pants from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/4ae713754c23.webp"
      },
      {
        "color": "Style 2",
        "image": "assets/img/products/90da0d8c2c0c.webp"
      }
    ]
  },
  {
    "id": "sc-18220-baggy-track-pants",
    "name": "Baggy Track Pant \u2013 Navy blue",
    "category": "trackpants",
    "subcategory": "baggy-track-pants",
    "subcategoryLabel": "Baggy Track Pants",
    "price": 199,
    "mrp": 499,
    "rating": 4.6,
    "reviews": 254,
    "tag": "NEW",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "description": "Premium Baggy Track Pants from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/399bbc048371.webp"
      },
      {
        "color": "Style 2",
        "image": "assets/img/products/90da0d8c2c0c.webp"
      }
    ]
  },
  {
    "id": "sc-18175-baggy-track-pants",
    "name": "Baggy Track Pant \u2013 Black",
    "category": "trackpants",
    "subcategory": "baggy-track-pants",
    "subcategoryLabel": "Baggy Track Pants",
    "price": 199,
    "mrp": 499,
    "rating": 4.7,
    "reviews": 209,
    "tag": "BESTSELLER",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "description": "Premium Baggy Track Pants from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/4ae713754c23.webp"
      },
      {
        "color": "Style 2",
        "image": "assets/img/products/90da0d8c2c0c.webp"
      }
    ]
  },
  {
    "id": "sc-24635-baggy-track-pants",
    "name": "Cargo Track \u2013 Charcoal Grey",
    "category": "trackpants",
    "subcategory": "baggy-track-pants",
    "subcategoryLabel": "Baggy Track Pants",
    "price": 399,
    "mrp": 699,
    "rating": 4.8,
    "reviews": 209,
    "tag": "",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "description": "Cargo Track",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/4b9dc740a5b3.webp"
      },
      {
        "color": "Style 2",
        "image": "assets/img/products/a326fbc5c41c.webp"
      }
    ]
  },
  {
    "id": "sc-24634-baggy-track-pants",
    "name": "Cargo Track \u2013 Olive Green",
    "category": "trackpants",
    "subcategory": "baggy-track-pants",
    "subcategoryLabel": "Baggy Track Pants",
    "price": 399,
    "mrp": 699,
    "rating": 4.9,
    "reviews": 208,
    "tag": "",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "description": "Cargo Track",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/4b979f72fa88.webp"
      },
      {
        "color": "Style 2",
        "image": "assets/img/products/a326fbc5c41c.webp"
      }
    ]
  },
  {
    "id": "sc-24633-baggy-track-pants",
    "name": "Cargo Track \u2013 Light Grey",
    "category": "trackpants",
    "subcategory": "baggy-track-pants",
    "subcategoryLabel": "Baggy Track Pants",
    "price": 399,
    "mrp": 699,
    "rating": 4.6,
    "reviews": 207,
    "tag": "",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "description": "Cargo Track",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/21586facd221.webp"
      },
      {
        "color": "Style 2",
        "image": "assets/img/products/a326fbc5c41c.webp"
      }
    ]
  },
  {
    "id": "sc-24632-baggy-track-pants",
    "name": "Cargo Track \u2013 Jet Black",
    "category": "trackpants",
    "subcategory": "baggy-track-pants",
    "subcategoryLabel": "Baggy Track Pants",
    "price": 399,
    "mrp": 699,
    "rating": 4.7,
    "reviews": 206,
    "tag": "",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "description": "Cargo Track",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/1a07045c6ec8.webp"
      },
      {
        "color": "Style 2",
        "image": "assets/img/products/a326fbc5c41c.webp"
      }
    ]
  },
  {
    "id": "sc-24631-baggy-track-pants",
    "name": "Cargo Track \u2013 Navy Blue",
    "category": "trackpants",
    "subcategory": "baggy-track-pants",
    "subcategoryLabel": "Baggy Track Pants",
    "price": 399,
    "mrp": 699,
    "rating": 4.8,
    "reviews": 205,
    "tag": "",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "description": "Cargo Track",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/a5f9523c5233.webp"
      },
      {
        "color": "Style 2",
        "image": "assets/img/products/a326fbc5c41c.webp"
      }
    ]
  },
  {
    "id": "sc-26533-classic-hoodies",
    "name": "Hoody \u2013 Royal Blue & Navy Blue \u2013 L",
    "category": "hoodies",
    "subcategory": "classic-hoodies",
    "subcategoryLabel": "Classic Hoodies",
    "price": 199,
    "mrp": 499,
    "rating": 4.6,
    "reviews": 207,
    "tag": "NEW",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "description": "Premium Classic Hoodies from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/1885e3416ce0.webp"
      }
    ]
  },
  {
    "id": "sc-26532-classic-hoodies",
    "name": "Hoody \u2013 Royal Blue & Navy Blue \u2013 S",
    "category": "hoodies",
    "subcategory": "classic-hoodies",
    "subcategoryLabel": "Classic Hoodies",
    "price": 199,
    "mrp": 499,
    "rating": 4.7,
    "reviews": 206,
    "tag": "BESTSELLER",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "description": "Premium Classic Hoodies from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/1885e3416ce0.webp"
      }
    ]
  },
  {
    "id": "sc-26528-classic-hoodies",
    "name": "Hoody \u2013 Light Heather Grey \u2013 6XL",
    "category": "hoodies",
    "subcategory": "classic-hoodies",
    "subcategoryLabel": "Classic Hoodies",
    "price": 199,
    "mrp": 499,
    "rating": 4.8,
    "reviews": 202,
    "tag": "",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "description": "Premium Classic Hoodies from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/304c0ebc5fbe.webp"
      },
      {
        "color": "Style 2",
        "image": "assets/img/products/ced493dfdca6.webp"
      }
    ]
  },
  {
    "id": "sc-26527-classic-hoodies",
    "name": "Hoody \u2013 Light Heather Grey \u2013 5XL",
    "category": "hoodies",
    "subcategory": "classic-hoodies",
    "subcategoryLabel": "Classic Hoodies",
    "price": 199,
    "mrp": 499,
    "rating": 4.9,
    "reviews": 201,
    "tag": "",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "description": "Premium Classic Hoodies from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/304c0ebc5fbe.webp"
      },
      {
        "color": "Style 2",
        "image": "assets/img/products/ced493dfdca6.webp"
      }
    ]
  },
  {
    "id": "sc-26526-classic-hoodies",
    "name": "Hoody \u2013 Light Heather Grey \u2013 4XL",
    "category": "hoodies",
    "subcategory": "classic-hoodies",
    "subcategoryLabel": "Classic Hoodies",
    "price": 199,
    "mrp": 499,
    "rating": 4.6,
    "reviews": 200,
    "tag": "",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "description": "Premium Classic Hoodies from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/304c0ebc5fbe.webp"
      },
      {
        "color": "Style 2",
        "image": "assets/img/products/ced493dfdca6.webp"
      }
    ]
  },
  {
    "id": "sc-26523-classic-hoodies",
    "name": "Hoody \u2013 Maroon / Burgundy \u2013 L",
    "category": "hoodies",
    "subcategory": "classic-hoodies",
    "subcategoryLabel": "Classic Hoodies",
    "price": 199,
    "mrp": 499,
    "rating": 4.7,
    "reviews": 197,
    "tag": "",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "description": "Premium Classic Hoodies from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/aef3a8c7bb66.webp"
      }
    ]
  },
  {
    "id": "sc-26522-classic-hoodies",
    "name": "Hoody \u2013 Maroon / Burgundy \u2013 M",
    "category": "hoodies",
    "subcategory": "classic-hoodies",
    "subcategoryLabel": "Classic Hoodies",
    "price": 199,
    "mrp": 499,
    "rating": 4.8,
    "reviews": 196,
    "tag": "",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "description": "Premium Classic Hoodies from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/aef3a8c7bb66.webp"
      },
      {
        "color": "Style 2",
        "image": "assets/img/products/9a1a06e5a843.webp"
      }
    ]
  },
  {
    "id": "sc-26520-classic-hoodies",
    "name": "Hoody \u2013 Black with Yellow Star \u2013 S",
    "category": "hoodies",
    "subcategory": "classic-hoodies",
    "subcategoryLabel": "Classic Hoodies",
    "price": 199,
    "mrp": 499,
    "rating": 4.9,
    "reviews": 194,
    "tag": "",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "description": "Premium Classic Hoodies from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/275b7f89d027.webp"
      }
    ]
  },
  {
    "id": "sc-27634-fifa-hoodies",
    "name": "FIFA Hoody \u2013 Brazil \u2013 Bright Green",
    "category": "hoodies",
    "subcategory": "fifa-hoodies",
    "subcategoryLabel": "FIFA Hoodies",
    "price": 219,
    "mrp": 899,
    "rating": 4.6,
    "reviews": 168,
    "tag": "NEW",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "description": "Premium FIFA Hoodies from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/5c387d5224be.webp"
      },
      {
        "color": "Style 2",
        "image": "assets/img/products/9fe8ff4f210d.webp"
      }
    ]
  },
  {
    "id": "sc-13100-max-shorts",
    "name": "Max Shorts Blue",
    "category": "shorts",
    "subcategory": "max-shorts",
    "subcategoryLabel": "Max Shorts",
    "price": 119,
    "mrp": 399,
    "rating": 4.6,
    "reviews": 264,
    "tag": "NEW",
    "sizes": [
      "30",
      "32",
      "34",
      "36"
    ],
    "description": "Premium Max Shorts from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/eb8992b97e6c.webp"
      },
      {
        "color": "Style 2",
        "image": "assets/img/products/bcf8bfd0dfc2.webp"
      }
    ]
  },
  {
    "id": "sc-13095-max-shorts",
    "name": "Max Shorts Maroon",
    "category": "shorts",
    "subcategory": "max-shorts",
    "subcategoryLabel": "Max Shorts",
    "price": 119,
    "mrp": 399,
    "rating": 4.7,
    "reviews": 259,
    "tag": "BESTSELLER",
    "sizes": [
      "30",
      "32",
      "34",
      "36"
    ],
    "description": "Premium Max Shorts from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/0516c090aebe.webp"
      },
      {
        "color": "Style 2",
        "image": "assets/img/products/bcf8bfd0dfc2.webp"
      }
    ]
  },
  {
    "id": "sc-13085-max-shorts",
    "name": "Max Shorts Black",
    "category": "shorts",
    "subcategory": "max-shorts",
    "subcategoryLabel": "Max Shorts",
    "price": 119,
    "mrp": 399,
    "rating": 4.8,
    "reviews": 249,
    "tag": "",
    "sizes": [
      "30",
      "32",
      "34",
      "36"
    ],
    "description": "Premium Max Shorts from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/d8aba5e6d7bd.webp"
      },
      {
        "color": "Style 2",
        "image": "assets/img/products/bcf8bfd0dfc2.webp"
      }
    ]
  },
  {
    "id": "sc-25345-max-shorts",
    "name": "Lycra Shorts",
    "category": "shorts",
    "subcategory": "max-shorts",
    "subcategoryLabel": "Max Shorts",
    "price": 149,
    "mrp": 399,
    "rating": 4.9,
    "reviews": 159,
    "tag": "",
    "sizes": [
      "30",
      "32",
      "34",
      "36"
    ],
    "description": "Premium Max Shorts from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/0007174bc156.webp"
      },
      {
        "color": "Style 2",
        "image": "assets/img/products/689dbb2db7e2.webp"
      }
    ]
  },
  {
    "id": "sc-25345-lycra-shorts",
    "name": "Lycra Shorts",
    "category": "shorts",
    "subcategory": "lycra-shorts",
    "subcategoryLabel": "Lycra Shorts",
    "price": 149,
    "mrp": 399,
    "rating": 4.6,
    "reviews": 159,
    "tag": "NEW",
    "sizes": [
      "30",
      "32",
      "34",
      "36"
    ],
    "description": "Premium Lycra Shorts from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/0007174bc156.webp"
      },
      {
        "color": "Style 2",
        "image": "assets/img/products/689dbb2db7e2.webp"
      }
    ]
  },
  {
    "id": "sc-13100-lycra-shorts",
    "name": "Max Shorts Blue",
    "category": "shorts",
    "subcategory": "lycra-shorts",
    "subcategoryLabel": "Lycra Shorts",
    "price": 119,
    "mrp": 399,
    "rating": 4.7,
    "reviews": 264,
    "tag": "BESTSELLER",
    "sizes": [
      "30",
      "32",
      "34",
      "36"
    ],
    "description": "Premium Lycra Shorts from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/eb8992b97e6c.webp"
      },
      {
        "color": "Style 2",
        "image": "assets/img/products/bcf8bfd0dfc2.webp"
      }
    ]
  },
  {
    "id": "sc-13095-lycra-shorts",
    "name": "Max Shorts Maroon",
    "category": "shorts",
    "subcategory": "lycra-shorts",
    "subcategoryLabel": "Lycra Shorts",
    "price": 119,
    "mrp": 399,
    "rating": 4.8,
    "reviews": 259,
    "tag": "",
    "sizes": [
      "30",
      "32",
      "34",
      "36"
    ],
    "description": "Premium Lycra Shorts from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/0516c090aebe.webp"
      },
      {
        "color": "Style 2",
        "image": "assets/img/products/bcf8bfd0dfc2.webp"
      }
    ]
  },
  {
    "id": "sc-13085-lycra-shorts",
    "name": "Max Shorts Black",
    "category": "shorts",
    "subcategory": "lycra-shorts",
    "subcategoryLabel": "Lycra Shorts",
    "price": 119,
    "mrp": 399,
    "rating": 4.9,
    "reviews": 249,
    "tag": "",
    "sizes": [
      "30",
      "32",
      "34",
      "36"
    ],
    "description": "Premium Lycra Shorts from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/d8aba5e6d7bd.webp"
      },
      {
        "color": "Style 2",
        "image": "assets/img/products/bcf8bfd0dfc2.webp"
      }
    ]
  },
  {
    "id": "sc-27448-winter-caps",
    "name": "Winter Cap \u2013 Black + Grey + black",
    "category": "winter-rain",
    "subcategory": "winter-caps",
    "subcategoryLabel": "Winter Caps",
    "price": 149,
    "mrp": 449,
    "rating": 4.6,
    "reviews": 172,
    "tag": "NEW",
    "sizes": [
      "Free Size"
    ],
    "description": "Premium Winter Caps from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/e08f54dab7d0.webp"
      }
    ]
  },
  {
    "id": "sc-27447-winter-caps",
    "name": "Winter Cap \u2013 Black + Olive Green + Black",
    "category": "winter-rain",
    "subcategory": "winter-caps",
    "subcategoryLabel": "Winter Caps",
    "price": 149,
    "mrp": 449,
    "rating": 4.7,
    "reviews": 171,
    "tag": "BESTSELLER",
    "sizes": [
      "Free Size"
    ],
    "description": "Premium Winter Caps from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/5873fcbc3dad.webp"
      }
    ]
  },
  {
    "id": "sc-27446-winter-caps",
    "name": "Winter Cap \u2013 Black + Brown + black",
    "category": "winter-rain",
    "subcategory": "winter-caps",
    "subcategoryLabel": "Winter Caps",
    "price": 149,
    "mrp": 449,
    "rating": 4.8,
    "reviews": 170,
    "tag": "",
    "sizes": [
      "Free Size"
    ],
    "description": "Premium Winter Caps from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/779c473d5923.webp"
      }
    ]
  },
  {
    "id": "sc-27445-winter-caps",
    "name": "Winter Cap \u2013 Black + Black + Black",
    "category": "winter-rain",
    "subcategory": "winter-caps",
    "subcategoryLabel": "Winter Caps",
    "price": 149,
    "mrp": 449,
    "rating": 4.9,
    "reviews": 169,
    "tag": "",
    "sizes": [
      "Free Size"
    ],
    "description": "Premium Winter Caps from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/2960b4166111.webp"
      }
    ]
  },
  {
    "id": "sc-27444-winter-caps",
    "name": "Winter Cap \u2013 Brown + Olive Green + Black",
    "category": "winter-rain",
    "subcategory": "winter-caps",
    "subcategoryLabel": "Winter Caps",
    "price": 149,
    "mrp": 449,
    "rating": 4.6,
    "reviews": 168,
    "tag": "",
    "sizes": [
      "Free Size"
    ],
    "description": "Premium Winter Caps from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/9c659d297be0.webp"
      }
    ]
  },
  {
    "id": "sc-27443-winter-caps",
    "name": "Winter Cap \u2013 Dark Brown + Black + Grey",
    "category": "winter-rain",
    "subcategory": "winter-caps",
    "subcategoryLabel": "Winter Caps",
    "price": 149,
    "mrp": 449,
    "rating": 4.7,
    "reviews": 167,
    "tag": "",
    "sizes": [
      "Free Size"
    ],
    "description": "Premium Winter Caps from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/89e63ec9c06e.webp"
      }
    ]
  },
  {
    "id": "sc-26040-rain-coats",
    "name": "Rain Coat \u2013 Yellow",
    "category": "winter-rain",
    "subcategory": "rain-coats",
    "subcategoryLabel": "Rain Coats",
    "price": 99,
    "mrp": 299,
    "rating": 4.6,
    "reviews": 94,
    "tag": "NEW",
    "sizes": [
      "Free Size"
    ],
    "description": "Premium Rain Coats from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/f8d5c26bf761.webp"
      }
    ]
  },
  {
    "id": "sc-26029-rain-coats",
    "name": "Rain Coat \u2013 Purple",
    "category": "winter-rain",
    "subcategory": "rain-coats",
    "subcategoryLabel": "Rain Coats",
    "price": 99,
    "mrp": 299,
    "rating": 4.7,
    "reviews": 273,
    "tag": "BESTSELLER",
    "sizes": [
      "Free Size"
    ],
    "description": "Premium Rain Coats from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/aa5293073001.webp"
      }
    ]
  },
  {
    "id": "sc-26028-rain-coats",
    "name": "Rain Coat \u2013 Transparent Grey",
    "category": "winter-rain",
    "subcategory": "rain-coats",
    "subcategoryLabel": "Rain Coats",
    "price": 99,
    "mrp": 299,
    "rating": 4.8,
    "reviews": 272,
    "tag": "",
    "sizes": [
      "Free Size"
    ],
    "description": "Premium Rain Coats from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/c1f0896ecaf5.webp"
      }
    ]
  },
  {
    "id": "sc-26027-rain-coats",
    "name": "Rain Coat \u2013 Blue",
    "category": "winter-rain",
    "subcategory": "rain-coats",
    "subcategoryLabel": "Rain Coats",
    "price": 99,
    "mrp": 299,
    "rating": 4.9,
    "reviews": 271,
    "tag": "",
    "sizes": [
      "Free Size"
    ],
    "description": "Premium Rain Coats from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/655cb9eea23a.webp"
      }
    ]
  },
  {
    "id": "sc-26026-rain-coats",
    "name": "Rain Coat \u2013 Pink",
    "category": "winter-rain",
    "subcategory": "rain-coats",
    "subcategoryLabel": "Rain Coats",
    "price": 99,
    "mrp": 299,
    "rating": 4.6,
    "reviews": 270,
    "tag": "",
    "sizes": [
      "Free Size"
    ],
    "description": "Premium Rain Coats from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "assets/img/products/8bcdfdf54435.webp"
      }
    ]
  }
];

const DEFAULT_COUPONS = [
  { code: "SUPER10", type: "percent", value: 10, label: "10% OFF" },
  { code: "WELCOME100", type: "flat", value: 100, label: "\u20B9100 OFF" },
  { code: "FESTIVE20", type: "percent", value: 20, label: "20% OFF" }
];

// LocalStorage Backend Layer (until WordPress + WooCommerce Phase 2)
const DB_KEYS = {
  HERO: "sc_hero_slides_v9",
  CATEGORIES: "sc_categories_v9",
  PRODUCTS: "sc_products_v9",
  COUPONS: "sc_coupons_v9",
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
