import { Product } from '../types/product';

// OWNER NOTE: edit names, prices, sizes, colours, availability and descriptions here.
// Add real photos with `images: ['./products/xyz.jpg']` (files in /public/products). Without images an SVG illustration is shown.
// grade / pressure / ratings / material are SAMPLE values – replace with your verified product information.
export const products: Product[] = [
  {
    "id": "knee-high-stockings",
    "slug": "knee-high-stockings",
    "name": "Knee High Compression Stockings",
    "category": "stockings",
    "shape": "leg",
    "price": 1499,
    "mrp": 1999,
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      {
        "name": "Beige",
        "hex": "#E8CDB5"
      },
      {
        "name": "Black",
        "hex": "#1F2937"
      },
      {
        "name": "Navy",
        "hex": "#1E3A5F"
      }
    ],
    "compressionLevels": [
      "Grade 1",
      "Grade 2"
    ],
    "grade": "Grade 2",
    "pressure": "20–30 mmHg",
    "bestFor": "Long days on your feet",
    "details": [
      "Two-way stretch knit that moves with you",
      "Comfortable, non-restrictive top band",
      "Closed toe with seamless finish"
    ],
    "description": "Soft, breathable knee-length stockings with a comfortable top band for all-day wear.",
    "specs": [
      [
        "Type",
        "Knee High Compression Stockings"
      ],
      [
        "Fit",
        "True to size – see size guide"
      ],
      [
        "Availability",
        "Sample data"
      ]
    ],
    "material": "Knit blend (sample – replace with verified material information)",
    "care": [
      "Hand wash in lukewarm water with mild soap",
      "Do not bleach or wring",
      "Dry flat away from direct heat",
      "Do not iron"
    ],
    "inStock": true,
    "addedOn": "2026-09-20",
    "bestSeller": true,
    "rating": 4.6,
    "ratingCount": 128
  },
  {
    "id": "thigh-high-stockings",
    "slug": "thigh-high-stockings",
    "name": "Thigh High Compression Stockings",
    "category": "stockings",
    "shape": "leg",
    "price": 1999,
    "mrp": 2599,
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      {
        "name": "Beige",
        "hex": "#E8CDB5"
      },
      {
        "name": "Black",
        "hex": "#1F2937"
      }
    ],
    "compressionLevels": [
      "Grade 1",
      "Grade 2"
    ],
    "grade": "Grade 2",
    "pressure": "20–30 mmHg",
    "bestFor": "Full-leg support through the day",
    "details": [
      "Full-leg length with secure top band",
      "Smooth, lightweight knit",
      "Wears neatly under clothing"
    ],
    "description": "Thigh-length stockings with a secure top band designed for comfort.",
    "specs": [
      [
        "Type",
        "Thigh High Compression Stockings"
      ],
      [
        "Fit",
        "True to size – see size guide"
      ],
      [
        "Availability",
        "Sample data"
      ]
    ],
    "material": "Knit blend (sample – replace with verified material information)",
    "care": [
      "Hand wash in lukewarm water with mild soap",
      "Do not bleach or wring",
      "Dry flat away from direct heat",
      "Do not iron"
    ],
    "inStock": true,
    "addedOn": "2026-09-12",
    "bestSeller": true,
    "rating": 4.5,
    "ratingCount": 96
  },
  {
    "id": "open-toe-stockings",
    "slug": "open-toe-stockings",
    "name": "Open Toe Compression Stockings",
    "category": "stockings",
    "shape": "leg",
    "price": 1599,
    "mrp": 1999,
    "sizes": [
      "S",
      "M",
      "L"
    ],
    "colors": [
      {
        "name": "Beige",
        "hex": "#E8CDB5"
      },
      {
        "name": "Black",
        "hex": "#1F2937"
      }
    ],
    "compressionLevels": [
      "Grade 1",
      "Grade 2"
    ],
    "grade": "Grade 2",
    "pressure": "20–30 mmHg",
    "bestFor": "Warm days and easy dressing",
    "details": [
      "Open toe for ventilation and easy wear",
      "Soft, flat seams",
      "Available in knee high length"
    ],
    "description": "Open-toe style for easy wear and ventilation, in a smooth knit.",
    "specs": [
      [
        "Type",
        "Open Toe Compression Stockings"
      ],
      [
        "Fit",
        "True to size – see size guide"
      ],
      [
        "Availability",
        "Sample data"
      ]
    ],
    "material": "Knit blend (sample – replace with verified material information)",
    "care": [
      "Hand wash in lukewarm water with mild soap",
      "Do not bleach or wring",
      "Dry flat away from direct heat",
      "Do not iron"
    ],
    "inStock": true,
    "addedOn": "2026-10-02",
    "bestSeller": false,
    "rating": 4.4,
    "ratingCount": 74
  },
  {
    "id": "compression-pantyhose",
    "slug": "compression-pantyhose",
    "name": "Compression Pantyhose",
    "category": "stockings",
    "shape": "pantyhose",
    "price": 2399,
    "mrp": 2999,
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      {
        "name": "Beige",
        "hex": "#E8CDB5"
      },
      {
        "name": "Black",
        "hex": "#1F2937"
      }
    ],
    "compressionLevels": [
      "Grade 1",
      "Grade 2"
    ],
    "grade": "Grade 2",
    "pressure": "20–30 mmHg",
    "bestFor": "Waist-high support under clothing",
    "details": [
      "Waist-high with comfortable waistband",
      "Smooth, sheer-look finish",
      "Even support from ankle upwards"
    ],
    "description": "Waist-high pantyhose with a smooth finish that sits well under clothing.",
    "specs": [
      [
        "Type",
        "Compression Pantyhose"
      ],
      [
        "Fit",
        "True to size – see size guide"
      ],
      [
        "Availability",
        "Sample data"
      ]
    ],
    "material": "Knit blend (sample – replace with verified material information)",
    "care": [
      "Hand wash in lukewarm water with mild soap",
      "Do not bleach or wring",
      "Dry flat away from direct heat",
      "Do not iron"
    ],
    "inStock": true,
    "addedOn": "2026-10-10",
    "bestSeller": true,
    "rating": 4.7,
    "ratingCount": 112
  },
  {
    "id": "travel-socks",
    "slug": "travel-socks",
    "name": "Travel Compression Socks",
    "category": "stockings",
    "shape": "leg",
    "price": 799,
    "mrp": 999,
    "sizes": [
      "S/M",
      "L/XL"
    ],
    "colors": [
      {
        "name": "White",
        "hex": "#F1F5F9"
      },
      {
        "name": "Black",
        "hex": "#1F2937"
      },
      {
        "name": "Sky",
        "hex": "#7DD3FC"
      }
    ],
    "grade": "Grade 1",
    "pressure": "15–20 mmHg",
    "bestFor": "Flights, road trips and daily walking",
    "details": [
      "Light and breathable knit",
      "Cushioned foot for walking comfort",
      "Easy to pull on and off"
    ],
    "description": "Light, breathable socks for flights, long journeys and comfortable everyday walking.",
    "specs": [
      [
        "Type",
        "Travel Compression Socks"
      ],
      [
        "Fit",
        "True to size – see size guide"
      ],
      [
        "Availability",
        "Sample data"
      ]
    ],
    "material": "Knit blend (sample – replace with verified material information)",
    "care": [
      "Hand wash in lukewarm water with mild soap",
      "Do not bleach or wring",
      "Dry flat away from direct heat",
      "Do not iron"
    ],
    "inStock": true,
    "addedOn": "2026-10-18",
    "bestSeller": true,
    "rating": 4.3,
    "ratingCount": 203
  },
  {
    "id": "closed-toe-stockings",
    "slug": "closed-toe-stockings",
    "name": "Closed Toe Compression Stockings",
    "category": "stockings",
    "shape": "leg",
    "price": 1549,
    "mrp": 1949,
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      {
        "name": "Beige",
        "hex": "#E8CDB5"
      },
      {
        "name": "Black",
        "hex": "#1F2937"
      },
      {
        "name": "Navy",
        "hex": "#1E3A5F"
      }
    ],
    "compressionLevels": [
      "Grade 1",
      "Grade 2"
    ],
    "grade": "Grade 2",
    "pressure": "20–30 mmHg",
    "bestFor": "Everyday wear",
    "details": [
      "Seamless toe for comfort in shoes",
      "Breathable, soft fabric",
      "Easy care knit (see care guide)"
    ],
    "description": "Classic closed-toe knee-length stockings with a seamless toe.",
    "specs": [
      [
        "Type",
        "Closed Toe Compression Stockings"
      ],
      [
        "Fit",
        "True to size – see size guide"
      ],
      [
        "Availability",
        "Sample data"
      ]
    ],
    "material": "Knit blend (sample – replace with verified material information)",
    "care": [
      "Hand wash in lukewarm water with mild soap",
      "Do not bleach or wring",
      "Dry flat away from direct heat",
      "Do not iron"
    ],
    "inStock": true,
    "addedOn": "2026-08-25",
    "bestSeller": false,
    "rating": 4.5,
    "ratingCount": 81
  },
  {
    "id": "full-arm-sleeve",
    "slug": "full-arm-sleeve",
    "name": "Full Arm Compression Sleeve",
    "category": "sleeves-gloves",
    "shape": "sleeve",
    "price": 1299,
    "mrp": 1699,
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      {
        "name": "Beige",
        "hex": "#E8CDB5"
      },
      {
        "name": "Black",
        "hex": "#1F2937"
      }
    ],
    "grade": "Grade 1",
    "pressure": "15–20 mmHg",
    "bestFor": "Support for the whole arm",
    "details": [
      "Full arm length with soft top band",
      "Stretches in both directions",
      "Light enough to wear under sleeves"
    ],
    "description": "Full-length arm sleeve with a soft, stretchy knit and a comfortable upper band.",
    "specs": [
      [
        "Type",
        "Full Arm Compression Sleeve"
      ],
      [
        "Fit",
        "True to size – see size guide"
      ],
      [
        "Availability",
        "Sample data"
      ]
    ],
    "material": "Knit blend (sample – replace with verified material information)",
    "care": [
      "Hand wash in lukewarm water with mild soap",
      "Do not bleach or wring",
      "Dry flat away from direct heat",
      "Do not iron"
    ],
    "inStock": true,
    "addedOn": "2026-10-12",
    "bestSeller": true,
    "rating": 4.5,
    "ratingCount": 64
  },
  {
    "id": "compression-gloves",
    "slug": "compression-gloves",
    "name": "Compression Gloves",
    "category": "sleeves-gloves",
    "shape": "sleeve",
    "price": 899,
    "mrp": 1199,
    "sizes": [
      "S",
      "M",
      "L"
    ],
    "colors": [
      {
        "name": "Beige",
        "hex": "#E8CDB5"
      },
      {
        "name": "Black",
        "hex": "#1F2937"
      }
    ],
    "grade": "Grade 1",
    "pressure": "15–20 mmHg",
    "bestFor": "Hand comfort and light support",
    "details": [
      "Snug, flexible fit",
      "Open fingertips for easy use",
      "Breathable fabric"
    ],
    "description": "Soft knit gloves that give gentle support through the hand.",
    "specs": [
      [
        "Type",
        "Compression Gloves"
      ],
      [
        "Fit",
        "True to size – see size guide"
      ],
      [
        "Availability",
        "Sample data"
      ]
    ],
    "material": "Knit blend (sample – replace with verified material information)",
    "care": [
      "Hand wash in lukewarm water with mild soap",
      "Do not bleach or wring",
      "Dry flat away from direct heat",
      "Do not iron"
    ],
    "inStock": true,
    "addedOn": "2026-10-30",
    "bestSeller": false,
    "rating": 4.2,
    "ratingCount": 38
  },
  {
    "id": "abdominal-binder",
    "slug": "abdominal-binder",
    "name": "Abdominal Binder",
    "category": "binders-supports",
    "shape": "garment",
    "price": 1799,
    "mrp": 2299,
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "colors": [
      {
        "name": "Beige",
        "hex": "#E8CDB5"
      },
      {
        "name": "White",
        "hex": "#F1F5F9"
      }
    ],
    "bestFor": "Adjustable support for the abdomen",
    "details": [
      "Adjustable hook-and-loop closure",
      "Soft inner lining",
      "Wide panel for even support"
    ],
    "description": "Wide, adjustable abdominal binder with a soft inner lining and hook-and-loop closure.",
    "specs": [
      [
        "Type",
        "Abdominal Binder"
      ],
      [
        "Fit",
        "True to size – see size guide"
      ],
      [
        "Availability",
        "Sample data"
      ]
    ],
    "material": "Knit blend (sample – replace with verified material information)",
    "care": [
      "Hand wash in lukewarm water with mild soap",
      "Do not bleach or wring",
      "Dry flat away from direct heat",
      "Do not iron"
    ],
    "inStock": true,
    "addedOn": "2026-10-25",
    "bestSeller": true,
    "rating": 4.6,
    "ratingCount": 58
  },
  {
    "id": "abdominal-support-belt",
    "slug": "abdominal-support-belt",
    "name": "Abdominal Support Belt",
    "category": "binders-supports",
    "shape": "garment",
    "price": 1299,
    "mrp": 1699,
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "colors": [
      {
        "name": "Beige",
        "hex": "#E8CDB5"
      },
      {
        "name": "Black",
        "hex": "#1F2937"
      }
    ],
    "bestFor": "Everyday waist and abdominal support",
    "details": [
      "Lightweight and low-profile",
      "Easy adjustment",
      "Breathable panel"
    ],
    "description": "Lighter support belt for everyday use, with an easy-to-adjust fit.",
    "specs": [
      [
        "Type",
        "Abdominal Support Belt"
      ],
      [
        "Fit",
        "True to size – see size guide"
      ],
      [
        "Availability",
        "Sample data"
      ]
    ],
    "material": "Knit blend (sample – replace with verified material information)",
    "care": [
      "Hand wash in lukewarm water with mild soap",
      "Do not bleach or wring",
      "Dry flat away from direct heat",
      "Do not iron"
    ],
    "inStock": true,
    "addedOn": "2026-11-05",
    "bestSeller": false,
    "rating": 4.3,
    "ratingCount": 44
  },
  {
    "id": "liposuction-garment",
    "slug": "liposuction-garment",
    "name": "Liposuction Compression Garment",
    "category": "liposuction",
    "shape": "garment",
    "price": 3499,
    "mrp": 4399,
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "colors": [
      {
        "name": "Beige",
        "hex": "#E8CDB5"
      },
      {
        "name": "Black",
        "hex": "#1F2937"
      }
    ],
    "grade": "Grade 2",
    "pressure": "20–30 mmHg",
    "bestFor": "Post-procedure wear (as advised by your doctor)",
    "details": [
      "Full-coverage design",
      "Soft, stretchy knit for comfort",
      "Front closure for easier dressing"
    ],
    "description": "Full-coverage body garment made for post-procedure wear, with a soft, stretchy knit.",
    "specs": [
      [
        "Type",
        "Liposuction Compression Garment"
      ],
      [
        "Fit",
        "True to size – see size guide"
      ],
      [
        "Availability",
        "Sample data"
      ]
    ],
    "material": "Knit blend (sample – replace with verified material information)",
    "care": [
      "Hand wash in lukewarm water with mild soap",
      "Do not bleach or wring",
      "Dry flat away from direct heat",
      "Do not iron"
    ],
    "inStock": true,
    "addedOn": "2026-11-08",
    "bestSeller": false,
    "rating": 4.4,
    "ratingCount": 29
  },
  {
    "id": "compression-vest",
    "slug": "compression-vest",
    "name": "Compression Vest",
    "category": "liposuction",
    "shape": "garment",
    "price": 2599,
    "mrp": 3299,
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "colors": [
      {
        "name": "Beige",
        "hex": "#E8CDB5"
      },
      {
        "name": "Black",
        "hex": "#1F2937"
      }
    ],
    "grade": "Grade 2",
    "pressure": "20–30 mmHg",
    "bestFor": "Upper-body support",
    "details": [
      "Sleeveless, smooth finish",
      "Secure front closure",
      "Wears discreetly under clothing"
    ],
    "description": "Sleeveless compression vest with a smooth finish and secure front closure.",
    "specs": [
      [
        "Type",
        "Compression Vest"
      ],
      [
        "Fit",
        "True to size – see size guide"
      ],
      [
        "Availability",
        "Sample data"
      ]
    ],
    "material": "Knit blend (sample – replace with verified material information)",
    "care": [
      "Hand wash in lukewarm water with mild soap",
      "Do not bleach or wring",
      "Dry flat away from direct heat",
      "Do not iron"
    ],
    "inStock": true,
    "addedOn": "2026-11-12",
    "bestSeller": false,
    "rating": 4.3,
    "ratingCount": 31
  },
  {
    "id": "facial-compression-mask",
    "slug": "facial-compression-mask",
    "name": "Facial Compression Mask",
    "category": "face-stump",
    "shape": "garment",
    "price": 1999,
    "mrp": 2499,
    "sizes": [
      "S",
      "M",
      "L"
    ],
    "colors": [
      {
        "name": "Beige",
        "hex": "#E8CDB5"
      },
      {
        "name": "White",
        "hex": "#F1F5F9"
      }
    ],
    "bestFor": "Post-procedure facial support (as advised by your doctor)",
    "details": [
      "Soft knit with adjustable fit",
      "Skin-friendly feel",
      "Breathable fabric"
    ],
    "description": "Soft, adjustable facial garment designed for comfortable wear.",
    "specs": [
      [
        "Type",
        "Facial Compression Mask"
      ],
      [
        "Fit",
        "True to size – see size guide"
      ],
      [
        "Availability",
        "Sample data"
      ]
    ],
    "material": "Knit blend (sample – replace with verified material information)",
    "care": [
      "Hand wash in lukewarm water with mild soap",
      "Do not bleach or wring",
      "Dry flat away from direct heat",
      "Do not iron"
    ],
    "inStock": true,
    "addedOn": "2026-11-15",
    "bestSeller": false,
    "rating": 4.2,
    "ratingCount": 18
  },
  {
    "id": "stump-shrinker",
    "slug": "stump-shrinker",
    "name": "Stump Shrinker Sock",
    "category": "face-stump",
    "shape": "leg",
    "price": 1699,
    "mrp": 2199,
    "sizes": [
      "S",
      "M",
      "L"
    ],
    "colors": [
      {
        "name": "Beige",
        "hex": "#E8CDB5"
      },
      {
        "name": "Black",
        "hex": "#1F2937"
      }
    ],
    "bestFor": "Residual limb support (as advised by your clinician)",
    "details": [
      "Stretchy, smooth knit",
      "Seamless inner surface",
      "Easy to put on"
    ],
    "description": "Stretchy shrinker sock for comfortable residual limb support.",
    "specs": [
      [
        "Type",
        "Stump Shrinker Sock"
      ],
      [
        "Fit",
        "True to size – see size guide"
      ],
      [
        "Availability",
        "Sample data"
      ]
    ],
    "material": "Knit blend (sample – replace with verified material information)",
    "care": [
      "Hand wash in lukewarm water with mild soap",
      "Do not bleach or wring",
      "Dry flat away from direct heat",
      "Do not iron"
    ],
    "inStock": true,
    "addedOn": "2026-11-18",
    "bestSeller": false,
    "rating": 4.1,
    "ratingCount": 16
  },
  {
    "id": "silicone-gel-sheet",
    "slug": "silicone-gel-sheet",
    "name": "Silicone Gel Sheet",
    "category": "silicone-gel",
    "shape": "sheet",
    "price": 699,
    "mrp": 899,
    "sizes": [
      "Small",
      "Large"
    ],
    "colors": [
      {
        "name": "Clear",
        "hex": "#DCE6F2"
      }
    ],
    "bestFor": "Scar care routines (follow your doctor’s advice)",
    "details": [
      "Soft and flexible",
      "Washable and reusable",
      "Adheres gently without stitching"
    ],
    "description": "Soft, reusable silicone sheet that can be washed and used again.",
    "specs": [
      [
        "Type",
        "Silicone Gel Sheet"
      ],
      [
        "Fit",
        "True to size – see size guide"
      ],
      [
        "Availability",
        "Sample data"
      ]
    ],
    "material": "Knit blend (sample – replace with verified material information)",
    "care": [
      "Hand wash in lukewarm water with mild soap",
      "Do not bleach or wring",
      "Dry flat away from direct heat",
      "Do not iron"
    ],
    "inStock": true,
    "addedOn": "2026-11-20",
    "bestSeller": true,
    "rating": 4.4,
    "ratingCount": 47
  }
];

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);
