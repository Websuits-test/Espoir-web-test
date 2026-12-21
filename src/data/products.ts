import { Product } from '../types/product';

// OWNER NOTE: edit names, prices, sizes, colours, availability and descriptions here.
// Add real photos with `images: ['/products/xyz.jpg']` (files in /public/products). Without images an SVG illustration is shown.
// Ratings/review counts are SAMPLE data. Material / specs are generic placeholders – replace with verified product information.
export const products: Product[] = [
  {
    "id": "premium-knee-high",
    "slug": "premium-knee-high",
    "name": "Premium Knee High Compression Stockings",
    "category": "knee-high",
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
      "Class 1",
      "Class 2"
    ],
    "description": "Soft, breathable knee-length stockings with a comfortable top band for all-day wear.",
    "specs": [
      [
        "Type",
        "Premium Knee High Compression Stockings"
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
    "material": "Nylon & elastane blend (sample – replace with verified material information)",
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
    "id": "medical-thigh-high",
    "slug": "medical-thigh-high",
    "name": "Medical Thigh High Compression Stockings",
    "category": "thigh-high",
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
      "Class 1",
      "Class 2"
    ],
    "description": "Thigh-length stockings with a secure top band designed for comfort.",
    "specs": [
      [
        "Type",
        "Medical Thigh High Compression Stockings"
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
    "material": "Nylon & elastane blend (sample – replace with verified material information)",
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
    "category": "knee-high",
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
      "Class 1",
      "Class 2"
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
    "material": "Nylon & elastane blend (sample – replace with verified material information)",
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
    "id": "closed-toe-stockings",
    "slug": "closed-toe-stockings",
    "name": "Closed Toe Compression Stockings",
    "category": "knee-high",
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
      "Class 1",
      "Class 2"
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
    "material": "Nylon & elastane blend (sample – replace with verified material information)",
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
    "id": "medical-pantyhose",
    "slug": "medical-pantyhose",
    "name": "Medical Compression Pantyhose",
    "category": "pantyhose",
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
      "Class 1",
      "Class 2"
    ],
    "description": "Waist-high pantyhose with a smooth finish that sits well under clothing.",
    "specs": [
      [
        "Type",
        "Medical Compression Pantyhose"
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
    "material": "Nylon & elastane blend (sample – replace with verified material information)",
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
    "id": "everyday-support-socks",
    "slug": "everyday-support-socks",
    "name": "Everyday Support Compression Socks",
    "category": "travel",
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
    "description": "Light everyday socks for office days, errands and comfortable walking.",
    "specs": [
      [
        "Type",
        "Everyday Support Compression Socks"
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
    "material": "Nylon & elastane blend (sample – replace with verified material information)",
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
    "id": "travel-stockings",
    "slug": "travel-stockings",
    "name": "Travel Compression Stockings",
    "category": "travel",
    "shape": "leg",
    "price": 1199,
    "mrp": 1499,
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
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
    "compressionLevels": [
      "Class 1"
    ],
    "description": "Breathable stockings made for long flights, train journeys and road trips.",
    "specs": [
      [
        "Type",
        "Travel Compression Stockings"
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
    "material": "Nylon & elastane blend (sample – replace with verified material information)",
    "care": [
      "Hand wash in lukewarm water with mild soap",
      "Do not bleach or wring",
      "Dry flat away from direct heat",
      "Do not iron"
    ],
    "inStock": true,
    "addedOn": "2026-11-01",
    "bestSeller": false,
    "rating": 4.4,
    "ratingCount": 67
  },
  {
    "id": "premium-support-garment",
    "slug": "premium-support-garment",
    "name": "Premium Medical Support Garment",
    "category": "garments",
    "shape": "garment",
    "price": 2899,
    "mrp": 3599,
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
    "description": "Adjustable body support garment with a soft inner lining.",
    "specs": [
      [
        "Type",
        "Premium Medical Support Garment"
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
    "material": "Nylon & elastane blend (sample – replace with verified material information)",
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
    "id": "recovery-sleeve",
    "slug": "recovery-sleeve",
    "name": "Recovery Support Sleeve",
    "category": "recovery",
    "shape": "garment",
    "price": 999,
    "mrp": 1299,
    "sizes": [
      "S",
      "M",
      "L"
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
    "description": "Soft stretch sleeve for rest days and gentle recovery routines.",
    "specs": [
      [
        "Type",
        "Recovery Support Sleeve"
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
    "material": "Nylon & elastane blend (sample – replace with verified material information)",
    "care": [
      "Hand wash in lukewarm water with mild soap",
      "Do not bleach or wring",
      "Dry flat away from direct heat",
      "Do not iron"
    ],
    "inStock": true,
    "addedOn": "2026-11-10",
    "bestSeller": false,
    "rating": 4.2,
    "ratingCount": 41
  },
  {
    "id": "thigh-high-lace",
    "slug": "thigh-high-lace",
    "name": "Thigh High Stockings – Lace Band",
    "category": "thigh-high",
    "shape": "leg",
    "price": 2199,
    "mrp": 2799,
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
      "Class 1",
      "Class 2"
    ],
    "description": "Thigh-high style with a soft lace-finish top band.",
    "specs": [
      [
        "Type",
        "Thigh High Stockings – Lace Band"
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
    "material": "Nylon & elastane blend (sample – replace with verified material information)",
    "care": [
      "Hand wash in lukewarm water with mild soap",
      "Do not bleach or wring",
      "Dry flat away from direct heat",
      "Do not iron"
    ],
    "inStock": true,
    "addedOn": "2026-11-14",
    "bestSeller": false,
    "rating": 4.5,
    "ratingCount": 36
  }
];

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);
