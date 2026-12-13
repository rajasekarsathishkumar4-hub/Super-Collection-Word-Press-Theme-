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
    "image": "assets/img/products/da38664c34a4.webp"
  },
  {
    "id": "slide-shirts-2",
    "badge": "TRENDING",
    "verticalTag": "Chava Shirts",
    "title": "Chava Shirts",
    "startPrice": 349,
    "category": "shirts",
    "subcategory": "chava-shirts",
    "image": "assets/img/products/ee6a2d107edc.webp"
  },
  {
    "id": "slide-pants",
    "badge": "NEW",
    "verticalTag": "Super Collections",
    "title": "Pants",
    "startPrice": 549,
    "category": "pants",
    "image": "assets/img/products/38c65b5550c7.webp"
  },
  {
    "id": "slide-pants-2",
    "badge": "TRENDING",
    "verticalTag": "Jeans Pant",
    "title": "Jeans Pant",
    "startPrice": 599,
    "category": "pants",
    "subcategory": "jeans-pant",
    "image": "assets/img/products/ebfc5d17e980.webp"
  },
  {
    "id": "slide-tshirts",
    "badge": "NEW",
    "verticalTag": "Super Collections",
    "title": "T-Shirts",
    "startPrice": 199,
    "category": "tshirts",
    "image": "assets/img/products/303d5f1799bb.webp"
  },
  {
    "id": "slide-tshirts-2",
    "badge": "TRENDING",
    "verticalTag": "Polo T-Shirts",
    "title": "Polo T-Shirts",
    "startPrice": 199,
    "category": "tshirts",
    "subcategory": "polo-tees",
    "image": "assets/img/products/00e46dd3d704.webp"
  },
  {
    "id": "slide-trackpants",
    "badge": "NEW",
    "verticalTag": "Super Collections",
    "title": "Track Pants",
    "startPrice": 189,
    "category": "trackpants",
    "image": "assets/img/products/0255af4068fc.webp"
  },
  {
    "id": "slide-trackpants-2",
    "badge": "TRENDING",
    "verticalTag": "Lycra Track Pants",
    "title": "Lycra Track Pants",
    "startPrice": 299,
    "category": "trackpants",
    "subcategory": "lycra-track-pant",
    "image": "assets/img/products/2367af63038a.webp"
  },
  {
    "id": "slide-shorts",
    "badge": "NEW",
    "verticalTag": "Super Collections",
    "title": "Shorts",
    "startPrice": 119,
    "category": "shorts",
    "image": "assets/img/products/eb8992b97e6c.webp"
  },
  {
    "id": "slide-shorts-2",
    "badge": "TRENDING",
    "verticalTag": "Lycra Shorts",
    "title": "Lycra Shorts",
    "startPrice": 119,
    "category": "shorts",
    "subcategory": "lycra-shorts",
    "image": "assets/img/products/0007174bc156.webp"
  }
];

const DEFAULT_CATEGORIES = [
  {
    "id": "shirts",
    "name": "Shirts",
    "image": "assets/img/products/da38664c34a4.webp",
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
    "description": "Premium Chinese Collar Shirt from Super Collections. Comfortable fabric and tailored fit.",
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
    "description": "Premium Chinese Collar Shirt from Super Collections. Comfortable fabric and tailored fit.",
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
    "description": "Premium Chinese Collar Shirt from Super Collections. Comfortable fabric and tailored fit.",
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
    "description": "Premium Chinese Collar Shirt from Super Collections. Comfortable fabric and tailored fit.",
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
    "description": "Premium Chinese Collar Shirt from Super Collections. Comfortable fabric and tailored fit.",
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
    "description": "Premium Chinese Collar Shirt from Super Collections. Comfortable fabric and tailored fit.",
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
    "id": "sc-23690-double-pocket-shirt",
    "name": "Denim Shirt \u2013 Royal Blue",
    "category": "shirts",
    "subcategory": "double-pocket-shirt",
    "subcategoryLabel": "Double Pocket Shirts",
    "price": 399,
    "mrp": 699,
    "rating": 4.7,
    "reviews": 214,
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
        "image": "assets/img/products/088a20787820.webp"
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
    "id": "sc-20862-acid-wash-tees",
    "name": "Acid Wash T Shirt \u2013 Stone Grey",
    "category": "tshirts",
    "subcategory": "acid-wash-tees",
    "subcategoryLabel": "Acid Wash T-Shirts",
    "price": 199,
    "mrp": 599,
    "rating": 4.6,
    "reviews": 236,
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
        "image": "assets/img/products/53637fbc3fd5.webp"
      },
      {
        "color": "Style 2",
        "image": "assets/img/products/78bdd19a8981.webp"
      }
    ]
  },
  {
    "id": "sc-20861-acid-wash-tees",
    "name": "Acid Wash T Shirt \u2013 Olive Green",
    "category": "tshirts",
    "subcategory": "acid-wash-tees",
    "subcategoryLabel": "Acid Wash T-Shirts",
    "price": 199,
    "mrp": 599,
    "rating": 4.7,
    "reviews": 235,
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
        "image": "assets/img/products/f1457435458e.webp"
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
  }
];

const DEFAULT_COUPONS = [
  { code: "SUPER10", type: "percent", value: 10, label: "10% OFF" },
  { code: "WELCOME100", type: "flat", value: 100, label: "\u20B9100 OFF" },
  { code: "FESTIVE20", type: "percent", value: 20, label: "20% OFF" }
];

// LocalStorage Backend Layer (until WordPress + WooCommerce Phase 2)
const DB_KEYS = {
  HERO: "sc_hero_slides_v7",
  CATEGORIES: "sc_categories_v7",
  PRODUCTS: "sc_products_v7",
  COUPONS: "sc_coupons_v7",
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
