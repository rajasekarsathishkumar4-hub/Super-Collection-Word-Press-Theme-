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
    "image": "https://www.supercollections.in/wp-content/uploads/2026/10/WhatsApp-Image-2026-10-28-at-12.00.58-AM.jpeg"
  },
  {
    "id": "slide-shirts-2",
    "badge": "TRENDING",
    "verticalTag": "Chava Shirts",
    "title": "Chava Shirts",
    "startPrice": 349,
    "category": "shirts",
    "image": "https://www.supercollections.in/wp-content/uploads/2026/10/WhatsApp-Image-2026-10-17-at-12.19.36-AM.jpeg"
  },
  {
    "id": "slide-pants",
    "badge": "NEW",
    "verticalTag": "Super Collections",
    "title": "Pants",
    "startPrice": 549,
    "category": "pants",
    "image": "https://www.supercollections.in/wp-content/uploads/2026/08/WhatsApp-Image-2026-08-25-at-6.55.47-AM.jpeg"
  },
  {
    "id": "slide-pants-2",
    "badge": "TRENDING",
    "verticalTag": "Jeans Pant",
    "title": "Jeans Pant",
    "startPrice": 599,
    "category": "pants",
    "image": "https://www.supercollections.in/wp-content/uploads/2026/07/WhatsApp-Image-2026-07-23-at-6.44.07-AM.jpeg"
  },
  {
    "id": "slide-tshirts",
    "badge": "NEW",
    "verticalTag": "Super Collections",
    "title": "T-Shirts",
    "startPrice": 199,
    "category": "tshirts",
    "image": "https://www.supercollections.in/wp-content/uploads/2026/10/Stonewashed-Blue-Super-Collection-Tee.png"
  },
  {
    "id": "slide-tshirts-2",
    "badge": "TRENDING",
    "verticalTag": "Polo T-Shirts",
    "title": "Polo T-Shirts",
    "startPrice": 199,
    "category": "tshirts",
    "image": "https://www.supercollections.in/wp-content/uploads/2026/11/WhatsApp-Image-2026-11-18-at-6.49.44-AM.jpeg"
  },
  {
    "id": "slide-trackpants",
    "badge": "NEW",
    "verticalTag": "Super Collections",
    "title": "Track Pants",
    "startPrice": 189,
    "category": "trackpants",
    "image": "https://www.supercollections.in/wp-content/uploads/2026/06/6188025293822431961-1.jpg"
  },
  {
    "id": "slide-trackpants-2",
    "badge": "TRENDING",
    "verticalTag": "Lycra Track Pants",
    "title": "Lycra Track Pants",
    "startPrice": 299,
    "category": "trackpants",
    "image": "https://www.supercollections.in/wp-content/uploads/2026/11/WhatsApp-Image-2026-11-11-at-11.08.24-PM.jpeg"
  },
  {
    "id": "slide-shorts",
    "badge": "NEW",
    "verticalTag": "Super Collections",
    "title": "Shorts",
    "startPrice": 119,
    "category": "shorts",
    "image": "https://www.supercollections.in/wp-content/uploads/2026/08/ChatGPT-Image-Aug-21-2026-07_19_05-AM.png"
  },
  {
    "id": "slide-shorts-2",
    "badge": "TRENDING",
    "verticalTag": "Lycra Shorts",
    "title": "Lycra Shorts",
    "startPrice": 119,
    "category": "shorts",
    "image": "https://www.supercollections.in/wp-content/uploads/2026/08/WhatsApp-Image-2026-08-21-at-6.21.02-AM.jpeg"
  }
];

const DEFAULT_CATEGORIES = [
  {
    "id": "shirts",
    "name": "Shirts",
    "image": "https://www.supercollections.in/wp-content/uploads/2026/10/WhatsApp-Image-2026-10-28-at-12.00.58-AM.jpeg",
    "subcategories": [
      {
        "id": "boxy-fit",
        "name": "Boxy Fit Shirts",
        "image": "https://www.supercollections.in/wp-content/uploads/2026/10/WhatsApp-Image-2026-10-28-at-12.00.58-AM.jpeg"
      },
      {
        "id": "chava-shirts",
        "name": "Chava Shirts",
        "image": "https://www.supercollections.in/wp-content/uploads/2026/10/WhatsApp-Image-2026-10-17-at-12.19.36-AM.jpeg"
      },
      {
        "id": "double-pocket-shirt",
        "name": "Double Pocket Shirts",
        "image": "https://www.supercollections.in/wp-content/uploads/2026/12/WhatsApp-Image-2026-12-01-at-8.06.35-AM-1.jpeg"
      },
      {
        "id": "plain-shirts",
        "name": "Plain & Linen Shirts",
        "image": "https://www.supercollections.in/wp-content/uploads/2026/09/WhatsApp-Image-2026-08-31-at-11.08.08-PM-1.jpeg"
      }
    ]
  },
  {
    "id": "pants",
    "name": "Pants",
    "image": "https://www.supercollections.in/wp-content/uploads/2026/08/WhatsApp-Image-2026-08-25-at-6.55.47-AM.jpeg",
    "subcategories": [
      {
        "id": "cargo-pants",
        "name": "Cargo Pants",
        "image": "https://www.supercollections.in/wp-content/uploads/2026/08/WhatsApp-Image-2026-08-25-at-6.55.47-AM.jpeg"
      },
      {
        "id": "jeans-pant",
        "name": "Jeans Pant",
        "image": "https://www.supercollections.in/wp-content/uploads/2026/07/WhatsApp-Image-2026-07-23-at-6.44.07-AM.jpeg"
      },
      {
        "id": "bootcut-pants",
        "name": "Bootcut Pants",
        "image": "https://www.supercollections.in/wp-content/uploads/2026/10/WhatsApp-Image-2026-10-21-at-11.39.40-PM.jpeg"
      },
      {
        "id": "linen-pants",
        "name": "Linen Pants",
        "image": "https://www.supercollections.in/wp-content/uploads/2026/10/WhatsApp-Image-2026-12-03-at-7.17.04-AM.jpeg"
      }
    ]
  },
  {
    "id": "tshirts",
    "name": "T-Shirts",
    "image": "https://www.supercollections.in/wp-content/uploads/2026/10/Stonewashed-Blue-Super-Collection-Tee.png",
    "subcategories": [
      {
        "id": "acid-wash-tees",
        "name": "Acid Wash T-Shirts",
        "image": "https://www.supercollections.in/wp-content/uploads/2026/10/Stonewashed-Blue-Super-Collection-Tee.png"
      },
      {
        "id": "polo-tees",
        "name": "Polo T-Shirts",
        "image": "https://www.supercollections.in/wp-content/uploads/2026/11/WhatsApp-Image-2026-11-18-at-6.49.44-AM.jpeg"
      },
      {
        "id": "full-hand-tees",
        "name": "Full Hand T-Shirts",
        "image": "https://www.supercollections.in/wp-content/uploads/2026/12/WhatsApp-Image-2026-12-11-at-6.53.14-AM.jpeg"
      }
    ]
  },
  {
    "id": "trackpants",
    "name": "Track Pants",
    "image": "https://www.supercollections.in/wp-content/uploads/2026/06/6188025293822431961-1.jpg",
    "subcategories": [
      {
        "id": "cargo-track-pants",
        "name": "Cargo Track Pants",
        "image": "https://www.supercollections.in/wp-content/uploads/2026/06/6188025293822431961-1.jpg"
      },
      {
        "id": "lycra-track-pant",
        "name": "Lycra Track Pants",
        "image": "https://www.supercollections.in/wp-content/uploads/2026/11/WhatsApp-Image-2026-11-11-at-11.08.24-PM.jpeg"
      },
      {
        "id": "popcorn-track-pant",
        "name": "Popcorn Track Pants",
        "image": "https://www.supercollections.in/wp-content/uploads/2026/11/WhatsApp-Image-2026-11-26-at-10.00.18-PM-3.jpeg"
      },
      {
        "id": "baggy-track-pants",
        "name": "Baggy Track Pants",
        "image": "https://www.supercollections.in/wp-content/uploads/2026/09/IMG-20260927-WA0000.jpg"
      }
    ]
  },
  {
    "id": "shorts",
    "name": "Shorts",
    "image": "https://www.supercollections.in/wp-content/uploads/2026/08/ChatGPT-Image-Aug-21-2026-07_19_05-AM.png",
    "subcategories": [
      {
        "id": "max-shorts",
        "name": "Max Shorts",
        "image": "https://www.supercollections.in/wp-content/uploads/2026/08/ChatGPT-Image-Aug-21-2026-07_19_05-AM.png"
      },
      {
        "id": "lycra-shorts",
        "name": "Lycra Shorts",
        "image": "https://www.supercollections.in/wp-content/uploads/2026/11/WhatsApp-Image-2026-11-22-at-8.42.23-AM-2.jpeg"
      }
    ]
  }
];

const DEFAULT_PRODUCTS = [
  {
    "id": "sc-23486-boxy-fit",
    "name": "Boxy Fit \u2013 Red Black White Check",
    "category": "shirts",
    "subcategory": "boxy-fit",
    "subcategoryLabel": "Boxy Fit Shirts",
    "price": 399,
    "mrp": 699,
    "rating": 4.6,
    "reviews": 200,
    "tag": "NEW",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "description": "Premium Boxy Fit Shirts from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "https://www.supercollections.in/wp-content/uploads/2026/10/WhatsApp-Image-2026-10-28-at-12.00.58-AM.jpeg"
      },
      {
        "color": "Style 2",
        "image": "https://www.supercollections.in/wp-content/uploads/2026/10/Boxy-Fit-Back-Print-Shirt.png"
      }
    ]
  },
  {
    "id": "sc-23485-boxy-fit",
    "name": "Boxy Fit \u2013 Black White Big Check",
    "category": "shirts",
    "subcategory": "boxy-fit",
    "subcategoryLabel": "Boxy Fit Shirts",
    "price": 399,
    "mrp": 699,
    "rating": 4.7,
    "reviews": 199,
    "tag": "BESTSELLER",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "description": "Premium Boxy Fit Shirts from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "https://www.supercollections.in/wp-content/uploads/2026/10/WhatsApp-Image-2026-10-28-at-12.00.57-AM.jpeg"
      },
      {
        "color": "Style 2",
        "image": "https://www.supercollections.in/wp-content/uploads/2026/10/WhatsApp-Image-2026-10-28-at-10.43.40-AM.jpeg"
      }
    ]
  },
  {
    "id": "sc-23484-boxy-fit",
    "name": "Boxy Fit \u2013 Coffee Brown Beige Check",
    "category": "shirts",
    "subcategory": "boxy-fit",
    "subcategoryLabel": "Boxy Fit Shirts",
    "price": 399,
    "mrp": 699,
    "rating": 4.8,
    "reviews": 198,
    "tag": "",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "description": "Premium Boxy Fit Shirts from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "https://www.supercollections.in/wp-content/uploads/2026/10/WhatsApp-Image-2026-10-28-at-12.00.57-AM-2.jpeg"
      },
      {
        "color": "Style 2",
        "image": "https://www.supercollections.in/wp-content/uploads/2026/10/WhatsApp-Image-2026-10-28-at-10.43.40-AM.jpeg"
      }
    ]
  },
  {
    "id": "sc-23483-boxy-fit",
    "name": "Boxy Fit \u2013 Teal Green White Check",
    "category": "shirts",
    "subcategory": "boxy-fit",
    "subcategoryLabel": "Boxy Fit Shirts",
    "price": 399,
    "mrp": 699,
    "rating": 4.9,
    "reviews": 197,
    "tag": "",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "description": "Premium Boxy Fit Shirts from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "https://www.supercollections.in/wp-content/uploads/2026/10/WhatsApp-Image-2026-10-28-at-12.00.55-AM.jpeg"
      },
      {
        "color": "Style 2",
        "image": "https://www.supercollections.in/wp-content/uploads/2026/10/WhatsApp-Image-2026-10-28-at-10.43.40-AM.jpeg"
      }
    ]
  },
  {
    "id": "sc-23482-boxy-fit",
    "name": "Boxy Fit \u2013 Black White Check",
    "category": "shirts",
    "subcategory": "boxy-fit",
    "subcategoryLabel": "Boxy Fit Shirts",
    "price": 399,
    "mrp": 699,
    "rating": 4.6,
    "reviews": 196,
    "tag": "",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "description": "Premium Boxy Fit Shirts from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "https://www.supercollections.in/wp-content/uploads/2026/10/WhatsApp-Image-2026-10-28-at-12.00.56-AM.jpeg"
      },
      {
        "color": "Style 2",
        "image": "https://www.supercollections.in/wp-content/uploads/2026/10/WhatsApp-Image-2026-10-28-at-10.43.40-AM.jpeg"
      }
    ]
  },
  {
    "id": "sc-23481-boxy-fit",
    "name": "Boxy Fit \u2013 Green Black Check",
    "category": "shirts",
    "subcategory": "boxy-fit",
    "subcategoryLabel": "Boxy Fit Shirts",
    "price": 399,
    "mrp": 699,
    "rating": 4.7,
    "reviews": 195,
    "tag": "",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "description": "Premium Boxy Fit Shirts from Super Collections. Comfortable fabric and modern fit.",
    "variants": [
      {
        "color": "Primary",
        "image": "https://www.supercollections.in/wp-content/uploads/2026/10/WhatsApp-Image-2026-10-28-at-12.00.57-AM-1.jpeg"
      },
      {
        "color": "Style 2",
        "image": "https://www.supercollections.in/wp-content/uploads/2026/10/WhatsApp-Image-2026-10-28-at-10.43.40-AM.jpeg"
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
        "image": "https://www.supercollections.in/wp-content/uploads/2026/10/WhatsApp-Image-2026-10-17-at-12.19.36-AM.jpeg"
      },
      {
        "color": "Style 2",
        "image": "https://www.supercollections.in/wp-content/uploads/2026/10/Chava-Shirt-Size-Chart-Poster.png"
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
        "image": "https://www.supercollections.in/wp-content/uploads/2026/10/WhatsApp-Image-2026-10-17-at-12.19.36-AM-2.jpeg"
      },
      {
        "color": "Style 2",
        "image": "https://www.supercollections.in/wp-content/uploads/2026/10/Chava-Shirt-Size-Chart-Poster.png"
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
        "image": "https://www.supercollections.in/wp-content/uploads/2026/10/WhatsApp-Image-2026-10-17-at-12.19.36-AM-1.jpeg"
      },
      {
        "color": "Style 2",
        "image": "https://www.supercollections.in/wp-content/uploads/2026/10/Chava-Shirt-Size-Chart-Poster.png"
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
        "image": "https://www.supercollections.in/wp-content/uploads/2026/10/WhatsApp-Image-2026-10-17-at-12.19.35-AM.jpeg"
      },
      {
        "color": "Style 2",
        "image": "https://www.supercollections.in/wp-content/uploads/2026/10/Chava-Shirt-Size-Chart-Poster.png"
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
        "image": "https://www.supercollections.in/wp-content/uploads/2026/10/WhatsApp-Image-2026-10-17-at-12.19.35-AM-2.jpeg"
      },
      {
        "color": "Style 2",
        "image": "https://www.supercollections.in/wp-content/uploads/2026/10/Chava-Shirt-Size-Chart-Poster.png"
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
        "image": "https://www.supercollections.in/wp-content/uploads/2026/10/WhatsApp-Image-2026-10-17-at-12.19.35-AM-1.jpeg"
      },
      {
        "color": "Style 2",
        "image": "https://www.supercollections.in/wp-content/uploads/2026/10/Chava-Shirt-Size-Chart-Poster.png"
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
        "image": "https://www.supercollections.in/wp-content/uploads/2026/12/WhatsApp-Image-2026-12-01-at-8.06.35-AM-1.jpeg"
      },
      {
        "color": "Style 2",
        "image": "https://www.supercollections.in/wp-content/uploads/2026/12/Double-Pocket-Shirt-Size-Guide.png"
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
        "image": "https://www.supercollections.in/wp-content/uploads/2026/12/WhatsApp-Image-2026-12-01-at-8.06.33-AM.jpeg"
      },
      {
        "color": "Style 2",
        "image": "https://www.supercollections.in/wp-content/uploads/2026/12/Double-Pocket-Shirt-Size-Guide-1.png"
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
        "image": "https://www.supercollections.in/wp-content/uploads/2026/12/WhatsApp-Image-2026-12-01-at-8.06.34-AM.jpeg"
      },
      {
        "color": "Style 2",
        "image": "https://www.supercollections.in/wp-content/uploads/2026/12/Double-Pocket-Shirt-Size-Guide-1.png"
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
        "image": "https://www.supercollections.in/wp-content/uploads/2026/12/WhatsApp-Image-2026-12-01-at-8.06.34-AM-3.jpeg"
      },
      {
        "color": "Style 2",
        "image": "https://www.supercollections.in/wp-content/uploads/2026/12/Double-Pocket-Shirt-Size-Guide-1.png"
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
        "image": "https://www.supercollections.in/wp-content/uploads/2026/12/WhatsApp-Image-2026-12-01-at-8.06.35-AM.jpeg"
      },
      {
        "color": "Style 2",
        "image": "https://www.supercollections.in/wp-content/uploads/2026/12/Double-Pocket-Shirt-Size-Guide-1.png"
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
        "image": "https://www.supercollections.in/wp-content/uploads/2026/10/WhatsApp-Image-2026-10-29-at-11.03.59-PM.jpeg"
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
        "image": "https://www.supercollections.in/wp-content/uploads/2026/09/WhatsApp-Image-2026-08-31-at-11.08.08-PM-1.jpeg"
      },
      {
        "color": "Style 2",
        "image": "https://www.supercollections.in/wp-content/uploads/2026/09/ChatGPT-Image-Sep-1-2026-10_20_30-AM.png"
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
        "image": "https://www.supercollections.in/wp-content/uploads/2026/09/WhatsApp-Image-2026-08-31-at-11.08.06-PM-2.jpeg"
      },
      {
        "color": "Style 2",
        "image": "https://www.supercollections.in/wp-content/uploads/2026/09/ChatGPT-Image-Sep-1-2026-10_20_30-AM.png"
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
        "image": "https://www.supercollections.in/wp-content/uploads/2026/09/WhatsApp-Image-2026-08-31-at-11.08.06-PM-1.jpeg"
      },
      {
        "color": "Style 2",
        "image": "https://www.supercollections.in/wp-content/uploads/2026/09/ChatGPT-Image-Sep-1-2026-10_20_30-AM.png"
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
        "image": "https://www.supercollections.in/wp-content/uploads/2026/09/WhatsApp-Image-2026-08-31-at-11.08.02-PM-1.jpeg"
      },
      {
        "color": "Style 2",
        "image": "https://www.supercollections.in/wp-content/uploads/2026/09/ChatGPT-Image-Sep-1-2026-10_20_30-AM.png"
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
        "image": "https://www.supercollections.in/wp-content/uploads/2026/09/WhatsApp-Image-2026-08-31-at-11.08.04-PM.jpeg"
      },
      {
        "color": "Style 2",
        "image": "https://www.supercollections.in/wp-content/uploads/2026/09/ChatGPT-Image-Sep-1-2026-10_20_30-AM.png"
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
        "image": "https://www.supercollections.in/wp-content/uploads/2026/07/WhatsApp-Image-2026-07-17-at-11.02.46-PM.jpeg"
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
        "image": "https://www.supercollections.in/wp-content/uploads/2026/08/WhatsApp-Image-2026-08-25-at-6.55.47-AM.jpeg"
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
        "image": "https://www.supercollections.in/wp-content/uploads/2026/08/WhatsApp-Image-2026-08-25-at-6.55.47-AM-1.jpeg"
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
        "image": "https://www.supercollections.in/wp-content/uploads/2026/08/WhatsApp-Image-2026-08-25-at-6.55.48-AM.jpeg"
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
        "image": "https://www.supercollections.in/wp-content/uploads/2026/08/WhatsApp-Image-2026-08-25-at-6.55.48-AM-1.jpeg"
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
        "image": "https://www.supercollections.in/wp-content/uploads/2026/08/WhatsApp-Image-2026-08-25-at-6.55.49-AM.jpeg"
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
        "image": "https://www.supercollections.in/wp-content/uploads/2026/08/WhatsApp-Image-2026-08-25-at-6.55.49-AM-1.jpeg"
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
        "image": "https://www.supercollections.in/wp-content/uploads/2026/07/WhatsApp-Image-2026-07-23-at-6.44.07-AM.jpeg"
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
        "image": "https://www.supercollections.in/wp-content/uploads/2026/07/WhatsApp-Image-2026-07-23-at-6.44.08-AM.jpeg"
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
        "image": "https://www.supercollections.in/wp-content/uploads/2026/07/WhatsApp-Image-2026-07-23-at-6.44.08-AM-1.jpeg"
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
        "image": "https://www.supercollections.in/wp-content/uploads/2026/07/WhatsApp-Image-2026-07-23-at-6.44.08-AM-2.jpeg"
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
        "image": "https://www.supercollections.in/wp-content/uploads/2026/07/WhatsApp-Image-2026-07-23-at-6.44.09-AM.jpeg"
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
        "image": "https://www.supercollections.in/wp-content/uploads/2026/07/WhatsApp-Image-2026-07-23-at-6.44.09-AM-1.jpeg"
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
        "image": "https://www.supercollections.in/wp-content/uploads/2026/10/WhatsApp-Image-2026-10-21-at-11.39.40-PM.jpeg"
      },
      {
        "color": "Style 2",
        "image": "https://www.supercollections.in/wp-content/uploads/2026/10/Modern-Bootcut-Pants-Size-Guide.png"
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
        "image": "https://www.supercollections.in/wp-content/uploads/2026/10/WhatsApp-Image-2026-10-21-at-11.39.41-PM.jpeg"
      },
      {
        "color": "Style 2",
        "image": "https://www.supercollections.in/wp-content/uploads/2026/10/Modern-Bootcut-Pants-Size-Guide.png"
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
        "image": "https://www.supercollections.in/wp-content/uploads/2026/10/WhatsApp-Image-2026-10-21-at-11.39.41-PM-1.jpeg"
      },
      {
        "color": "Style 2",
        "image": "https://www.supercollections.in/wp-content/uploads/2026/10/Modern-Bootcut-Pants-Size-Guide.png"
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
        "image": "https://www.supercollections.in/wp-content/uploads/2026/10/WhatsApp-Image-2026-10-21-at-11.39.41-PM-2.jpeg"
      },
      {
        "color": "Style 2",
        "image": "https://www.supercollections.in/wp-content/uploads/2026/10/Modern-Bootcut-Pants-Size-Guide.png"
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
        "image": "https://www.supercollections.in/wp-content/uploads/2026/10/WhatsApp-Image-2026-10-21-at-11.39.42-PM.jpeg"
      },
      {
        "color": "Style 2",
        "image": "https://www.supercollections.in/wp-content/uploads/2026/10/Modern-Bootcut-Pants-Size-Guide.png"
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
        "image": "https://www.supercollections.in/wp-content/uploads/2026/10/WhatsApp-Image-2026-10-21-at-11.39.42-PM-1.jpeg"
      },
      {
        "color": "Style 2",
        "image": "https://www.supercollections.in/wp-content/uploads/2026/10/Modern-Bootcut-Pants-Size-Guide.png"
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
        "image": "https://www.supercollections.in/wp-content/uploads/2026/10/WhatsApp-Image-2026-12-03-at-7.17.04-AM.jpeg"
      },
      {
        "color": "Style 2",
        "image": "https://www.supercollections.in/wp-content/uploads/2026/10/Linen-Pants-Size-Guide-Infographic.png"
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
        "image": "https://www.supercollections.in/wp-content/uploads/2026/10/WhatsApp-Image-2026-12-03-at-7.17.04-AM-1.jpeg"
      },
      {
        "color": "Style 2",
        "image": "https://www.supercollections.in/wp-content/uploads/2026/10/Linen-Pants-Size-Guide-Infographic.png"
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
        "image": "https://www.supercollections.in/wp-content/uploads/2026/10/WhatsApp-Image-2026-12-03-at-7.17.03-AM.jpeg"
      },
      {
        "color": "Style 2",
        "image": "https://www.supercollections.in/wp-content/uploads/2026/10/Linen-Pants-Size-Guide-Infographic.png"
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
        "image": "https://www.supercollections.in/wp-content/uploads/2026/10/WhatsApp-Image-2026-12-03-at-7.17.03-AM-3.jpeg"
      },
      {
        "color": "Style 2",
        "image": "https://www.supercollections.in/wp-content/uploads/2026/10/Linen-Pants-Size-Guide-Infographic.png"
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
        "image": "https://www.supercollections.in/wp-content/uploads/2026/10/WhatsApp-Image-2026-12-03-at-7.17.02-AM.jpeg"
      },
      {
        "color": "Style 2",
        "image": "https://www.supercollections.in/wp-content/uploads/2026/10/Linen-Pants-Size-Guide-Infographic.png"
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
        "image": "https://www.supercollections.in/wp-content/uploads/2026/10/WhatsApp-Image-2026-12-03-at-7.17.03-AM-2.jpeg"
      },
      {
        "color": "Style 2",
        "image": "https://www.supercollections.in/wp-content/uploads/2026/10/Linen-Pants-Size-Guide-Infographic.png"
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
        "image": "https://www.supercollections.in/wp-content/uploads/2026/10/Stonewashed-Blue-Super-Collection-Tee.png"
      },
      {
        "color": "Style 2",
        "image": "https://www.supercollections.in/wp-content/uploads/2026/10/WhatsApp-Image-2026-10-07-at-11.10.30-PM-3.jpeg"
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
        "image": "https://www.supercollections.in/wp-content/uploads/2026/10/WhatsApp-Image-2026-10-12-at-11.42.21-PM-1.jpeg"
      },
      {
        "color": "Style 2",
        "image": "https://www.supercollections.in/wp-content/uploads/2026/10/WhatsApp-Image-2026-10-07-at-11.10.30-PM-3.jpeg"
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
        "image": "https://www.supercollections.in/wp-content/uploads/2026/10/WhatsApp-Image-2026-10-12-at-11.42.20-PM.jpeg"
      },
      {
        "color": "Style 2",
        "image": "https://www.supercollections.in/wp-content/uploads/2026/10/WhatsApp-Image-2026-10-07-at-11.10.30-PM-3.jpeg"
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
        "image": "https://www.supercollections.in/wp-content/uploads/2026/10/WhatsApp-Image-2026-10-12-at-11.42.20-PM-3.jpeg"
      },
      {
        "color": "Style 2",
        "image": "https://www.supercollections.in/wp-content/uploads/2026/10/WhatsApp-Image-2026-10-07-at-11.10.30-PM-3.jpeg"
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
        "image": "https://www.supercollections.in/wp-content/uploads/2026/10/WhatsApp-Image-2026-10-12-at-11.42.20-PM-2.jpeg"
      },
      {
        "color": "Style 2",
        "image": "https://www.supercollections.in/wp-content/uploads/2026/10/WhatsApp-Image-2026-10-07-at-11.10.30-PM-3.jpeg"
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
        "image": "https://www.supercollections.in/wp-content/uploads/2026/10/WhatsApp-Image-2026-10-12-at-11.42.20-PM-1.jpeg"
      },
      {
        "color": "Style 2",
        "image": "https://www.supercollections.in/wp-content/uploads/2026/10/WhatsApp-Image-2026-10-07-at-11.10.30-PM-3.jpeg"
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
        "image": "https://www.supercollections.in/wp-content/uploads/2026/11/WhatsApp-Image-2026-11-18-at-6.49.44-AM.jpeg"
      },
      {
        "color": "Style 2",
        "image": "https://www.supercollections.in/wp-content/uploads/2026/11/364916f7a2d18f16_wa_inbound_1869592424086216.jpg"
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
        "image": "https://www.supercollections.in/wp-content/uploads/2026/11/WhatsApp-Image-2026-11-18-at-6.49.44-AM-1.jpeg"
      },
      {
        "color": "Style 2",
        "image": "https://www.supercollections.in/wp-content/uploads/2026/11/364916f7a2d18f16_wa_inbound_1869592424086216.jpg"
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
        "image": "https://www.supercollections.in/wp-content/uploads/2026/11/WhatsApp-Image-2026-11-18-at-6.49.44-AM-2.jpeg"
      },
      {
        "color": "Style 2",
        "image": "https://www.supercollections.in/wp-content/uploads/2026/11/364916f7a2d18f16_wa_inbound_1869592424086216.jpg"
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
        "image": "https://www.supercollections.in/wp-content/uploads/2026/11/WhatsApp-Image-2026-11-18-at-6.49.45-AM.jpeg"
      },
      {
        "color": "Style 2",
        "image": "https://www.supercollections.in/wp-content/uploads/2026/11/364916f7a2d18f16_wa_inbound_1869592424086216.jpg"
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
        "image": "https://www.supercollections.in/wp-content/uploads/2026/11/WhatsApp-Image-2026-11-18-at-6.49.45-AM-1.jpeg"
      },
      {
        "color": "Style 2",
        "image": "https://www.supercollections.in/wp-content/uploads/2026/11/364916f7a2d18f16_wa_inbound_1869592424086216.jpg"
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
        "image": "https://www.supercollections.in/wp-content/uploads/2026/11/WhatsApp-Image-2026-11-18-at-6.49.46-AM.jpeg"
      },
      {
        "color": "Style 2",
        "image": "https://www.supercollections.in/wp-content/uploads/2026/11/364916f7a2d18f16_wa_inbound_1869592424086216.jpg"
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
        "image": "https://www.supercollections.in/wp-content/uploads/2026/12/WhatsApp-Image-2026-12-11-at-6.53.14-AM.jpeg"
      },
      {
        "color": "Style 2",
        "image": "https://www.supercollections.in/wp-content/uploads/2026/12/WhatsApp-Image-2026-12-11-at-6.53.17-AM.jpeg"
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
        "image": "https://www.supercollections.in/wp-content/uploads/2026/12/WhatsApp-Image-2026-12-11-at-6.53.14-AM-1.jpeg"
      },
      {
        "color": "Style 2",
        "image": "https://www.supercollections.in/wp-content/uploads/2026/12/WhatsApp-Image-2026-12-11-at-6.53.17-AM.jpeg"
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
        "image": "https://www.supercollections.in/wp-content/uploads/2026/12/WhatsApp-Image-2026-12-11-at-6.53.15-AM.jpeg"
      },
      {
        "color": "Style 2",
        "image": "https://www.supercollections.in/wp-content/uploads/2026/12/WhatsApp-Image-2026-12-11-at-6.53.17-AM.jpeg"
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
        "image": "https://www.supercollections.in/wp-content/uploads/2026/12/WhatsApp-Image-2026-12-11-at-6.53.15-AM-1.jpeg"
      },
      {
        "color": "Style 2",
        "image": "https://www.supercollections.in/wp-content/uploads/2026/12/WhatsApp-Image-2026-12-11-at-6.53.17-AM.jpeg"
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
        "image": "https://www.supercollections.in/wp-content/uploads/2026/12/WhatsApp-Image-2026-12-11-at-6.53.15-AM-2.jpeg"
      },
      {
        "color": "Style 2",
        "image": "https://www.supercollections.in/wp-content/uploads/2026/12/WhatsApp-Image-2026-12-11-at-6.53.17-AM.jpeg"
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
        "image": "https://www.supercollections.in/wp-content/uploads/2026/12/WhatsApp-Image-2026-12-11-at-6.53.16-AM.jpeg"
      },
      {
        "color": "Style 2",
        "image": "https://www.supercollections.in/wp-content/uploads/2026/12/WhatsApp-Image-2026-12-11-at-6.53.17-AM.jpeg"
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
        "image": "https://www.supercollections.in/wp-content/uploads/2026/06/6188025293822431961-1.jpg"
      },
      {
        "color": "Style 2",
        "image": "https://www.supercollections.in/wp-content/uploads/2026/06/6188025293822431961-1.jpg"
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
        "image": "https://www.supercollections.in/wp-content/uploads/2026/05/6100573437484011541.jpg"
      },
      {
        "color": "Style 2",
        "image": "https://www.supercollections.in/wp-content/uploads/2026/05/6100573437484011546.jpg"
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
        "image": "https://www.supercollections.in/wp-content/uploads/2026/05/6100573437484011539.jpg"
      },
      {
        "color": "Style 2",
        "image": "https://www.supercollections.in/wp-content/uploads/2026/05/6100573437484011545.jpg"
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
        "image": "https://www.supercollections.in/wp-content/uploads/2026/05/6100573437484011542.jpg"
      },
      {
        "color": "Style 2",
        "image": "https://www.supercollections.in/wp-content/uploads/2026/05/6100573437484011543.jpg"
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
        "image": "https://www.supercollections.in/wp-content/uploads/2026/05/6100573437484011540.jpg"
      },
      {
        "color": "Style 2",
        "image": "https://www.supercollections.in/wp-content/uploads/2026/05/6100573437484011544.jpg"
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
        "image": "https://www.supercollections.in/wp-content/uploads/2026/05/6100573437484011538.jpg"
      },
      {
        "color": "Style 2",
        "image": "https://www.supercollections.in/wp-content/uploads/2026/05/6100573437484011547.jpg"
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
        "image": "https://www.supercollections.in/wp-content/uploads/2026/11/WhatsApp-Image-2026-11-11-at-11.08.24-PM.jpeg"
      },
      {
        "color": "Style 2",
        "image": "https://www.supercollections.in/wp-content/uploads/2026/11/Premium-4-Way-Lycra-Pants-Size-Chart.png"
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
        "image": "https://www.supercollections.in/wp-content/uploads/2026/11/WhatsApp-Image-2026-11-11-at-11.08.24-PM-1.jpeg"
      },
      {
        "color": "Style 2",
        "image": "https://www.supercollections.in/wp-content/uploads/2026/11/Premium-4-Way-Lycra-Pants-Size-Chart.png"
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
        "image": "https://www.supercollections.in/wp-content/uploads/2026/11/WhatsApp-Image-2026-11-11-at-11.08.25-PM.jpeg"
      },
      {
        "color": "Style 2",
        "image": "https://www.supercollections.in/wp-content/uploads/2026/11/Premium-4-Way-Lycra-Pants-Size-Chart.png"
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
        "image": "https://www.supercollections.in/wp-content/uploads/2026/11/WhatsApp-Image-2026-11-11-at-11.08.25-PM-1.jpeg"
      },
      {
        "color": "Style 2",
        "image": "https://www.supercollections.in/wp-content/uploads/2026/11/Premium-4-Way-Lycra-Pants-Size-Chart.png"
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
        "image": "https://www.supercollections.in/wp-content/uploads/2026/11/Milk-Grey-Athletic-Track-Pants-Display.png"
      },
      {
        "color": "Style 2",
        "image": "https://www.supercollections.in/wp-content/uploads/2026/11/Premium-4-Way-Lycra-Pants-Size-Chart.png"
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
        "image": "https://www.supercollections.in/wp-content/uploads/2026/11/WhatsApp-Image-2026-11-13-at-6.55.25-AM.jpeg"
      },
      {
        "color": "Style 2",
        "image": "https://www.supercollections.in/wp-content/uploads/2026/11/Cargo-Jogger-Pants-Size-Guide.png"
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
        "image": "https://www.supercollections.in/wp-content/uploads/2026/11/WhatsApp-Image-2026-11-26-at-10.00.18-PM-3.jpeg"
      },
      {
        "color": "Style 2",
        "image": "https://www.supercollections.in/wp-content/uploads/2026/11/Popcorn-Track-Pants-Size-Chart.png"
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
        "image": "https://www.supercollections.in/wp-content/uploads/2026/11/WhatsApp-Image-2026-11-26-at-10.00.17-PM.jpeg"
      },
      {
        "color": "Style 2",
        "image": "https://www.supercollections.in/wp-content/uploads/2026/11/Popcorn-Track-Pants-Size-Chart.png"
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
        "image": "https://www.supercollections.in/wp-content/uploads/2026/11/WhatsApp-Image-2026-11-26-at-10.00.18-PM.jpeg"
      },
      {
        "color": "Style 2",
        "image": "https://www.supercollections.in/wp-content/uploads/2026/11/Popcorn-Track-Pants-Size-Chart.png"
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
        "image": "https://www.supercollections.in/wp-content/uploads/2026/11/WhatsApp-Image-2026-11-26-at-10.00.18-PM-1.jpeg"
      },
      {
        "color": "Style 2",
        "image": "https://www.supercollections.in/wp-content/uploads/2026/11/Popcorn-Track-Pants-Size-Chart.png"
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
        "image": "https://www.supercollections.in/wp-content/uploads/2026/11/WhatsApp-Image-2026-11-26-at-10.00.18-PM-2.jpeg"
      },
      {
        "color": "Style 2",
        "image": "https://www.supercollections.in/wp-content/uploads/2026/11/Popcorn-Track-Pants-Size-Chart.png"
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
        "image": "https://www.supercollections.in/wp-content/uploads/2026/09/IMG-20260927-WA0000.jpg"
      },
      {
        "color": "Style 2",
        "image": "https://www.supercollections.in/wp-content/uploads/2026/09/ChatGPT-Image-Sep-27-2026-12_46_50-PM.png"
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
        "image": "https://www.supercollections.in/wp-content/uploads/2026/09/IMG-20260927-WA0000.jpg"
      },
      {
        "color": "Style 2",
        "image": "https://www.supercollections.in/wp-content/uploads/2026/09/ChatGPT-Image-Sep-27-2026-12_46_50-PM.png"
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
        "image": "https://www.supercollections.in/wp-content/uploads/2026/09/IMG-20260927-WA0001-1.jpg"
      },
      {
        "color": "Style 2",
        "image": "https://www.supercollections.in/wp-content/uploads/2026/09/ChatGPT-Image-Sep-27-2026-12_46_50-PM.png"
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
        "image": "https://www.supercollections.in/wp-content/uploads/2026/11/WhatsApp-Image-2026-11-13-at-6.55.25-AM.jpeg"
      },
      {
        "color": "Style 2",
        "image": "https://www.supercollections.in/wp-content/uploads/2026/11/Cargo-Jogger-Pants-Size-Guide.png"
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
        "image": "https://www.supercollections.in/wp-content/uploads/2026/11/WhatsApp-Image-2026-11-13-at-6.55.24-AM.jpeg"
      },
      {
        "color": "Style 2",
        "image": "https://www.supercollections.in/wp-content/uploads/2026/11/Cargo-Jogger-Pants-Size-Guide.png"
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
        "image": "https://www.supercollections.in/wp-content/uploads/2026/11/WhatsApp-Image-2026-11-13-at-6.55.25-AM-2.jpeg"
      },
      {
        "color": "Style 2",
        "image": "https://www.supercollections.in/wp-content/uploads/2026/11/Cargo-Jogger-Pants-Size-Guide.png"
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
        "image": "https://www.supercollections.in/wp-content/uploads/2026/11/WhatsApp-Image-2026-11-13-at-6.55.26-AM.jpeg"
      },
      {
        "color": "Style 2",
        "image": "https://www.supercollections.in/wp-content/uploads/2026/11/Cargo-Jogger-Pants-Size-Guide.png"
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
        "image": "https://www.supercollections.in/wp-content/uploads/2026/08/ChatGPT-Image-Aug-21-2026-07_19_05-AM.png"
      },
      {
        "color": "Style 2",
        "image": "https://www.supercollections.in/wp-content/uploads/2026/08/WhatsApp-Image-2026-08-21-at-6.21.02-AM-2.jpeg"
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
        "image": "https://www.supercollections.in/wp-content/uploads/2026/08/WhatsApp-Image-2026-08-21-at-6.21.02-AM.jpeg"
      },
      {
        "color": "Style 2",
        "image": "https://www.supercollections.in/wp-content/uploads/2026/08/WhatsApp-Image-2026-08-21-at-6.21.02-AM-2.jpeg"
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
        "image": "https://www.supercollections.in/wp-content/uploads/2026/08/WhatsApp-Image-2026-08-21-at-6.21.01-AM.jpeg"
      },
      {
        "color": "Style 2",
        "image": "https://www.supercollections.in/wp-content/uploads/2026/08/WhatsApp-Image-2026-08-21-at-6.21.02-AM-2.jpeg"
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
        "image": "https://www.supercollections.in/wp-content/uploads/2026/11/WhatsApp-Image-2026-11-22-at-8.42.23-AM-2.jpeg"
      },
      {
        "color": "Style 2",
        "image": "https://www.supercollections.in/wp-content/uploads/2026/11/Mens-Shorts-Size-Chart-Infographic.png"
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
        "image": "https://www.supercollections.in/wp-content/uploads/2026/11/WhatsApp-Image-2026-11-22-at-8.42.23-AM-2.jpeg"
      },
      {
        "color": "Style 2",
        "image": "https://www.supercollections.in/wp-content/uploads/2026/11/Mens-Shorts-Size-Chart-Infographic.png"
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
        "image": "https://www.supercollections.in/wp-content/uploads/2026/08/ChatGPT-Image-Aug-21-2026-07_19_05-AM.png"
      },
      {
        "color": "Style 2",
        "image": "https://www.supercollections.in/wp-content/uploads/2026/08/WhatsApp-Image-2026-08-21-at-6.21.02-AM-2.jpeg"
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
        "image": "https://www.supercollections.in/wp-content/uploads/2026/08/WhatsApp-Image-2026-08-21-at-6.21.02-AM.jpeg"
      },
      {
        "color": "Style 2",
        "image": "https://www.supercollections.in/wp-content/uploads/2026/08/WhatsApp-Image-2026-08-21-at-6.21.02-AM-2.jpeg"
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
        "image": "https://www.supercollections.in/wp-content/uploads/2026/08/WhatsApp-Image-2026-08-21-at-6.21.01-AM.jpeg"
      },
      {
        "color": "Style 2",
        "image": "https://www.supercollections.in/wp-content/uploads/2026/08/WhatsApp-Image-2026-08-21-at-6.21.02-AM-2.jpeg"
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
  HERO: "sc_hero_slides_v2",
  CATEGORIES: "sc_categories_v2",
  PRODUCTS: "sc_products_v2",
  COUPONS: "sc_coupons_v2",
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
