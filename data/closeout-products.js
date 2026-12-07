/* In-stock specials fallback (used when Strapi has no value). Mirrors the visible WP specials page:
   products in WP order, WP price cells, Luxe Elite collection hidden (as on WP). Strapi is seeded by
   fmp-cms scripts/sync-wp-specials.js from the same data. */
export const closeoutCollections = [
  {
    "id": "20mil",
    "eyebrow": "20 Mil LVP",
    "title": "Luxe Botanical Collection",
    "filterLabel": "20 Mil LVP",
    "description": "Waterproof luxury vinyl plank in 14 in-stock colors — plus extra clearance shades while supplies last."
  },
  {
    "id": "22mil-wide",
    "eyebrow": "22 Mil LVP",
    "title": "Luxe Extra Wide Collection",
    "filterLabel": "Extra Wide",
    "description": "Wider planks with a more realistic wood look and attached IXPE pad."
  },
  {
    "id": "28mil",
    "eyebrow": "28 Mil LVP",
    "title": "Prestige Elite Collection",
    "filterLabel": "28 Mil LVP",
    "description": "Premium extra-long planks with a cork pad for a quieter, warmer floor."
  },
  {
    "id": "hybrid",
    "eyebrow": "Hybrid Resilient",
    "title": "Hybrid Resilient Collection",
    "filterLabel": "Hybrid",
    "description": "A rigid PVC-free core with timeless wood-look designs engineered for strength and style."
  },
  {
    "id": "laminate",
    "eyebrow": "Waterproof Laminate",
    "title": "Waterproof Laminate Collection",
    "filterLabel": "Laminate",
    "description": "Thick, waterproof laminate with attached pad — wood-look style, available while supplies last."
  },
  {
    "id": "hardwood",
    "eyebrow": "New Arrival",
    "title": "Heritage Engineered Wood",
    "filterLabel": "Engineered Wood",
    "description": "Wide-plank engineered hardwood with material and installation available.",
    "badge": "New"
  },
  {
    "id": "clearance",
    "eyebrow": "Limited Stock",
    "title": "Hurry! Almost Gone",
    "filterLabel": "Almost Gone",
    "description": "Final rolls at clearance — once they’re gone, they’re gone.",
    "urgent": true
  }
];

export const closeoutProducts = [
  {
    "id": "rotation",
    "name": "Rotation",
    "image": "/images/closeout/rotation.jpg",
    "specs": "20 MIL Waterproof 7″ × 60″ 5.5mm Attached Pad",
    "tags": [
      "20 MIL",
      "Waterproof",
      "7″ × 60″"
    ],
    "collections": [
      "20mil"
    ],
    "detailHref": "/flooring/rotation",
    "priceLines": [
      {
        "collection": "20mil",
        "value": "Call for Pricing"
      }
    ]
  },
  {
    "id": "aluminum-oxide",
    "name": "Aluminum Oxide",
    "image": "/images/closeout/aluminum-oxide.jpg",
    "specs": "20 MIL Painted Bevel 7.87″ × 60″ 6.5mm Attached Pad",
    "tags": [
      "20 MIL",
      "Painted Bevel",
      "7.87″ × 60″",
      "6.5mm",
      "Attached Pad"
    ],
    "collections": [
      "20mil"
    ],
    "priceLines": [
      {
        "collection": "20mil",
        "value": "Call for Pricing"
      }
    ]
  },
  {
    "id": "quiet-beige",
    "name": "Quiet Beige",
    "image": "/images/closeout/quiet-beige.jpg",
    "specs": "20 MIL Traditional Wood 8.9″ × 60″ 5.5mm Attached Pad",
    "tags": [
      "20 MIL",
      "Traditional Wood",
      "8.9″ × 60″",
      "5.5mm",
      "Attached Pad"
    ],
    "collections": [
      "20mil"
    ],
    "priceLines": [
      {
        "collection": "20mil",
        "value": "Call for Pricing"
      }
    ]
  },
  {
    "id": "tranquil-brown",
    "name": "Tranquil Brown",
    "image": "/images/closeout/tranquil-brown.jpg",
    "specs": "20 MIL Traditional Wood 8.9″ × 60″ 5.5mm Attached Pad",
    "tags": [
      "20 MIL",
      "Traditional Wood",
      "8.9″ × 60″",
      "5.5mm",
      "Attached Pad"
    ],
    "collections": [
      "20mil"
    ],
    "priceLines": [
      {
        "collection": "20mil",
        "value": "Call for Pricing"
      }
    ]
  },
  {
    "id": "poised-beige",
    "name": "Poised Beige",
    "image": "/images/closeout/poised-beige.jpg",
    "specs": "20 MIL Traditional Wood 8.9″ × 60″ 5.5mm Attached Pad",
    "tags": [
      "20 MIL",
      "Traditional Wood",
      "8.9″ × 60″",
      "5.5mm",
      "Attached Pad"
    ],
    "collections": [
      "20mil"
    ],
    "priceLines": [
      {
        "collection": "20mil",
        "value": "Call for Pricing"
      }
    ]
  },
  {
    "id": "hideaway-sepia",
    "name": "Hideaway Sepia",
    "image": "/images/closeout/hideaway-sepia.jpg",
    "specs": "20 MIL Traditional Wood 8.9″ × 60″ 5.5mm Attached Pad",
    "tags": [
      "20 MIL",
      "Traditional Wood",
      "8.9″ × 60″",
      "5.5mm",
      "Attached Pad"
    ],
    "collections": [
      "20mil"
    ],
    "priceLines": [
      {
        "collection": "20mil",
        "value": "Call for Pricing"
      }
    ]
  },
  {
    "id": "restful-ecru",
    "name": "Restful Ecru",
    "image": "/images/closeout/restful-ecru.jpg",
    "specs": "20 MIL Traditional Wood 8.9″ × 60″ 5.5mm Attached Pad",
    "tags": [
      "20 MIL",
      "Traditional Wood",
      "8.9″ × 60″",
      "5.5mm",
      "Attached Pad"
    ],
    "collections": [
      "20mil"
    ],
    "priceLines": [
      {
        "collection": "20mil",
        "value": "Call for Pricing"
      }
    ]
  },
  {
    "id": "woodbury",
    "name": "Woodbury",
    "image": "/images/closeout/woodbury.jpg",
    "specs": "20 MIL Waterproof 7.5″ × 48″ 5mm Attached Pad",
    "tags": [
      "20 MIL",
      "Waterproof",
      "7.5″ × 48″"
    ],
    "collections": [
      "20mil"
    ],
    "priceLines": [
      {
        "collection": "20mil",
        "value": "Call for Pricing"
      }
    ]
  },
  {
    "id": "fawn",
    "name": "Fawn",
    "image": "/images/closeout/fawn.jpg",
    "specs": "20 MIL Waterproof 4 Side Painted Bevel 7.69″ × 60″ 5mm Unilin Locking System Attached Pad",
    "tags": [
      "20 MIL",
      "Waterproof",
      "7.69″ × 60″"
    ],
    "collections": [
      "20mil"
    ],
    "priceLines": [
      {
        "collection": "20mil",
        "value": "Call for Pricing"
      }
    ]
  },
  {
    "id": "oat",
    "name": "Oat",
    "image": "/images/closeout/oat.jpg",
    "specs": "20 MIL Waterproof 4 Side Painted Bevel 7.69″ × 60″ 5mm Unilin Locking System Attached Pad",
    "tags": [
      "20 MIL",
      "Waterproof",
      "7.69″ × 60″"
    ],
    "collections": [
      "20mil"
    ],
    "priceLines": [
      {
        "collection": "20mil",
        "value": "Call for Pricing"
      }
    ]
  },
  {
    "id": "smokehouse",
    "name": "Smokehouse",
    "image": "/images/closeout/smokehouse.jpg",
    "specs": "20 MIL Waterproof 4 Side Painted Bevel 7.69″ × 60″ 5mm Unilin Locking System Attached Pad",
    "tags": [
      "20 MIL",
      "Waterproof",
      "7.69″ × 60″"
    ],
    "collections": [
      "20mil"
    ],
    "priceLines": [
      {
        "collection": "20mil",
        "value": "Call for Pricing"
      }
    ]
  },
  {
    "id": "momentum-walnut",
    "name": "Momentum Walnut",
    "image": "/images/closeout/momentum-walnut.jpg",
    "specs": "20 MIL Waterproof 4 Side Painted Bevel 7.69″ × 60″ 5mm Unilin Locking System Attached Pad",
    "tags": [
      "20 MIL",
      "Waterproof",
      "7.69″ × 60″"
    ],
    "collections": [
      "20mil"
    ],
    "priceLines": [
      {
        "collection": "20mil",
        "value": "Call for Pricing"
      }
    ]
  },
  {
    "id": "silver",
    "name": "Silver",
    "image": "/images/closeout/silver.jpg",
    "specs": "20 MIL Waterproof 4 Side Painted Bevel 7.69″ × 60″ 5mm Unilin Locking System Attached Pad",
    "tags": [
      "20 MIL",
      "Waterproof",
      "7.69″ × 60″"
    ],
    "collections": [
      "20mil"
    ],
    "priceLines": [
      {
        "collection": "20mil",
        "value": "Call for Pricing"
      }
    ]
  },
  {
    "id": "magnolia",
    "name": "Magnolia",
    "image": "/images/closeout/magnolia.jpg",
    "specs": "20 MIL Waterproof 7.5″ × 48″ 5mm Attached Pad",
    "tags": [
      "20 MIL",
      "Waterproof",
      "7.5″ × 48″"
    ],
    "collections": [
      "20mil"
    ],
    "priceLines": [
      {
        "collection": "20mil",
        "value": "Call for Pricing"
      }
    ]
  },
  {
    "id": "marigold",
    "name": "Marigold",
    "image": "/images/closeout/marigold.jpg",
    "specs": "20 MIL Waterproof 7.5″ × 48″ 5mm Attached Pad",
    "tags": [
      "20 MIL",
      "Waterproof",
      "7.5″ × 48″"
    ],
    "collections": [
      "20mil"
    ],
    "priceLines": [
      {
        "collection": "20mil",
        "value": "Call for Pricing"
      }
    ]
  },
  {
    "id": "reed",
    "name": "Reed",
    "image": "/images/closeout/reed.jpg",
    "specs": "20 MIL Waterproof 7.5″ × 48″ 5mm Attached Pad",
    "tags": [
      "20 MIL",
      "Waterproof",
      "7.5″ × 48″"
    ],
    "collections": [
      "20mil"
    ],
    "priceLines": [
      {
        "collection": "20mil",
        "value": "Call for Pricing"
      }
    ]
  },
  {
    "id": "equinox",
    "name": "Equinox",
    "image": "/images/closeout/equinox.jpg",
    "specs": "20 MIL Waterproof 7″ × 60″ 5.5mm Attached Pad",
    "tags": [
      "20 MIL",
      "Waterproof",
      "7″ × 60″"
    ],
    "collections": [
      "20mil"
    ],
    "priceLines": [
      {
        "collection": "20mil",
        "value": "Call for Pricing"
      }
    ]
  },
  {
    "id": "wyndale",
    "name": "Wyndale",
    "image": "/images/closeout/wyndale.jpg",
    "specs": "20 MIL Waterproof 7.5″ × 48″ 5mm Attached Pad",
    "tags": [
      "20 MIL",
      "Waterproof",
      "7.5″ × 48″"
    ],
    "collections": [
      "20mil"
    ],
    "priceLines": [
      {
        "collection": "20mil",
        "value": "Call for Pricing"
      }
    ]
  },
  {
    "id": "stentson",
    "name": "Stentson",
    "image": "/images/closeout/stentson.jpg",
    "specs": "20 MIL Waterproof 7″ × 48″ 5mm Attached Pad",
    "tags": [
      "20 MIL",
      "Waterproof",
      "7″ × 48″"
    ],
    "collections": [
      "20mil"
    ],
    "priceLines": [
      {
        "collection": "20mil",
        "value": "Call for Pricing"
      }
    ]
  },
  {
    "id": "spree",
    "name": "Spree",
    "image": "/images/closeout/spree.png",
    "specs": "20 MIL Waterproof 7″ × 48″ 5mm Attached Pad",
    "tags": [
      "20 MIL",
      "Waterproof",
      "7″ × 48″"
    ],
    "collections": [
      "20mil"
    ],
    "priceLines": [
      {
        "collection": "20mil",
        "value": "Call for Pricing"
      }
    ]
  },
  {
    "id": "kyoto",
    "name": "Kyoto",
    "image": "/images/closeout/kyoto.jpg",
    "specs": "12 MIL Waterproof 7″ × 48″ 6mm Attached Pad",
    "tags": [
      "12 MIL",
      "Waterproof",
      "7″ × 48″"
    ],
    "collections": [
      "clearance"
    ],
    "clearance": true,
    "priceLines": [
      {
        "collection": "clearance",
        "value": "Call for Pricing"
      }
    ]
  },
  {
    "id": "oxford",
    "name": "Oxford",
    "image": "/images/closeout/oxford.jpeg",
    "specs": "20 MIL Waterproof 7.5″ × 48″ 5mm Attached Pad",
    "tags": [
      "20 MIL",
      "Waterproof",
      "7.5″ × 48″"
    ],
    "collections": [
      "20mil",
      "clearance"
    ],
    "clearance": true,
    "priceLines": [
      {
        "collection": "20mil",
        "value": "Call for Pricing"
      },
      {
        "collection": "clearance",
        "value": "Call for Pricing"
      }
    ]
  },
  {
    "id": "avalon",
    "name": "Avalon",
    "image": "/images/closeout/avalon.jpg",
    "specs": "20 MIL Waterproof 7″ × 48″ 5mm Attached Pad",
    "tags": [
      "20 MIL",
      "Waterproof",
      "7″ × 48″"
    ],
    "collections": [
      "20mil"
    ],
    "clearance": true,
    "priceLines": [
      {
        "collection": "20mil",
        "value": "Call for Pricing"
      }
    ]
  },
  {
    "id": "canyon-lake",
    "name": "Canyon Lake",
    "image": "/images/closeout/canyon-lake.jpg",
    "specs": "20 MIL Waterproof 7″ × 48″ 5mm Attached Pad",
    "tags": [
      "20 MIL",
      "Waterproof",
      "7″ × 48″"
    ],
    "collections": [
      "20mil",
      "clearance"
    ],
    "clearance": true,
    "priceLines": [
      {
        "collection": "20mil",
        "value": "Call for Pricing"
      },
      {
        "collection": "clearance",
        "value": "Call for Pricing"
      }
    ]
  },
  {
    "id": "foxridge",
    "name": "Foxridge",
    "image": "/images/closeout/foxridge.jpeg",
    "specs": "20 MIL Waterproof 7″ × 48″ 5mm Attached Pad",
    "tags": [
      "20 MIL",
      "Waterproof",
      "7″ × 48″"
    ],
    "collections": [
      "20mil",
      "clearance"
    ],
    "clearance": true,
    "priceLines": [
      {
        "collection": "20mil",
        "value": "Call for Pricing"
      },
      {
        "collection": "clearance",
        "value": "Call for Pricing"
      }
    ]
  },
  {
    "id": "drifter",
    "name": "Drifter",
    "image": "/images/closeout/drifter.png",
    "specs": "20 MIL Waterproof 7″ × 48″ 5mm Attached Pad",
    "tags": [
      "20 MIL",
      "Waterproof",
      "7″ × 48″"
    ],
    "collections": [
      "20mil",
      "clearance"
    ],
    "clearance": true,
    "priceLines": [
      {
        "collection": "20mil",
        "value": "Call for Pricing"
      },
      {
        "collection": "clearance",
        "value": "Call for Pricing"
      }
    ]
  },
  {
    "id": "sinoper",
    "name": "Sinoper",
    "image": "/images/closeout/sinoper.png",
    "specs": "20 MIL Waterproof 7″ × 48″ 5mm Attached Pad",
    "tags": [
      "20 MIL",
      "Waterproof",
      "7″ × 48″"
    ],
    "collections": [
      "20mil",
      "clearance"
    ],
    "clearance": true,
    "priceLines": [
      {
        "collection": "20mil",
        "value": "Call for Pricing"
      },
      {
        "collection": "clearance",
        "value": "Call for Pricing"
      }
    ]
  },
  {
    "id": "sunshine",
    "name": "Sunshine",
    "image": "/images/closeout/sunshine.jpg",
    "specs": "20 MIL Waterproof 7″ × 48″ 5mm Attached Pad",
    "tags": [
      "20 MIL",
      "Waterproof",
      "7″ × 48″"
    ],
    "collections": [
      "20mil",
      "clearance"
    ],
    "clearance": true,
    "priceLines": [
      {
        "collection": "20mil",
        "value": "Call for Pricing"
      },
      {
        "collection": "clearance",
        "value": "Call for Pricing"
      }
    ]
  },
  {
    "id": "award-winner",
    "name": "Award Winner",
    "image": "/images/closeout/award-winner.jpg",
    "specs": "22 MIL Waterproof 7″ × 48″ 5.5mm 1.5mm IXPE Pad",
    "tags": [
      "22 MIL",
      "Waterproof",
      "7″ × 48″"
    ],
    "collections": [
      "22mil-elite"
    ],
    "priceLines": []
  },
  {
    "id": "bloomington-oak",
    "name": "Bloomington Oak",
    "image": "/images/closeout/bloomington-oak.png",
    "specs": "22 MIL Waterproof 9.43″ × 47.80″ 6mm 1mm IXPE Pad",
    "tags": [
      "22 MIL",
      "Waterproof",
      "9.43″ × 47.80″"
    ],
    "collections": [
      "22mil-wide"
    ],
    "priceLines": [
      {
        "collection": "22mil-wide",
        "value": "Call for Pricing"
      }
    ]
  },
  {
    "id": "renwick-oak",
    "name": "Renwick Oak",
    "image": "/images/closeout/renwick-oak.jpg",
    "specs": "22 MIL Waterproof 9.43″ × 47.80″ 6mm 1mm IXPE Pad",
    "tags": [
      "22 MIL",
      "Waterproof",
      "9.43″ × 47.80″"
    ],
    "collections": [
      "22mil-wide"
    ],
    "priceLines": [
      {
        "collection": "22mil-wide",
        "value": "Call for Pricing"
      }
    ]
  },
  {
    "id": "seville-oak",
    "name": "Seville Oak",
    "image": "/images/closeout/seville-oak.png",
    "specs": "22 MIL Waterproof 9.43″ × 47.80″ 6mm 1mm IXPE Pad",
    "tags": [
      "22 MIL",
      "Waterproof",
      "9.43″ × 47.80″"
    ],
    "collections": [
      "22mil-wide"
    ],
    "priceLines": [
      {
        "collection": "22mil-wide",
        "value": "Call for Pricing"
      }
    ]
  },
  {
    "id": "jolene-oak",
    "name": "Jolene Oak",
    "image": "/images/closeout/jolene-oak.jpg",
    "specs": "22 MIL Waterproof 9.13″ × 46.46″ 6mm 1mm IXPE Pad",
    "tags": [
      "22 MIL",
      "Waterproof",
      "9.13″ × 46.46″"
    ],
    "collections": [
      "22mil-wide"
    ],
    "priceLines": [
      {
        "collection": "22mil-wide",
        "value": "Call for Pricing"
      }
    ]
  },
  {
    "id": "caramel",
    "name": "Caramel",
    "image": "/images/closeout/caramel.jpg",
    "specs": "22 MIL Waterproof 7″ × 48″ 5.5mm 1.5mm IXPE Pad",
    "tags": [
      "22 MIL",
      "Waterproof",
      "7″ × 48″"
    ],
    "collections": [
      "22mil-elite",
      "22mil-wide"
    ],
    "priceLines": [
      {
        "collection": "22mil-wide",
        "value": "Call for Pricing"
      }
    ]
  },
  {
    "id": "northern-gray",
    "name": "Northern Gray",
    "image": "/images/closeout/northern-gray.jpg",
    "specs": "22 MIL Waterproof 7″ × 48″ 5.5mm 1.5mm IXPE Pad",
    "tags": [
      "22 MIL",
      "Waterproof",
      "7″ × 48″"
    ],
    "collections": [
      "22mil-elite",
      "clearance"
    ],
    "priceLines": [
      {
        "collection": "clearance",
        "value": "Call for Pricing"
      }
    ]
  },
  {
    "id": "peanut",
    "name": "Peanut",
    "image": "/images/closeout/peanut.jpg",
    "specs": "22 MIL Waterproof 7″ × 48″ 5.5mm 1.5mm IXPE Pad",
    "tags": [
      "22 MIL",
      "Waterproof",
      "7″ × 48″"
    ],
    "collections": [
      "22mil-elite",
      "clearance"
    ],
    "clearance": true,
    "priceLines": [
      {
        "collection": "clearance",
        "value": "Call for Pricing"
      }
    ]
  },
  {
    "id": "hometown",
    "name": "Hometown",
    "image": "/images/closeout/hometown.png",
    "specs": "20 MIL Waterproof 7″ × 48″ 5mm Attached Pad",
    "tags": [
      "20 MIL",
      "Waterproof",
      "7″ × 48″"
    ],
    "collections": [
      "clearance"
    ],
    "clearance": true,
    "priceLines": [
      {
        "collection": "clearance",
        "value": "Call for Pricing"
      }
    ]
  },
  {
    "id": "chestnut",
    "name": "Chestnut",
    "image": "/images/closeout/chestnut.jpg",
    "specs": "28 MIL Waterproof 9″ × 72″ 8mm 1.5mm Cork Pad",
    "tags": [
      "28 MIL",
      "Waterproof",
      "9″ × 72″"
    ],
    "collections": [
      "28mil"
    ],
    "priceLines": [
      {
        "collection": "28mil",
        "value": "Call for Pricing"
      }
    ]
  },
  {
    "id": "crest-oak",
    "name": "Crest Oak",
    "image": "/images/closeout/crest-oak.jpg",
    "specs": "28 MIL Waterproof 9″ × 72″ 8mm 1.5mm Cork Pad",
    "tags": [
      "28 MIL",
      "Waterproof",
      "9″ × 72″"
    ],
    "collections": [
      "28mil"
    ],
    "priceLines": [
      {
        "collection": "28mil",
        "value": "Call for Pricing"
      }
    ]
  },
  {
    "id": "walnut",
    "name": "Walnut",
    "image": "/images/closeout/walnut.jpg",
    "specs": "28 MIL Waterproof 9″ × 72″ 8mm 1.5mm Cork Pad",
    "tags": [
      "28 MIL",
      "Waterproof",
      "9″ × 72″"
    ],
    "collections": [
      "28mil"
    ],
    "priceLines": [
      {
        "collection": "28mil",
        "value": "Call for Pricing"
      }
    ]
  },
  {
    "id": "lunar",
    "name": "Lunar",
    "image": "/images/closeout/lunar.jpg",
    "specs": "28 MIL Waterproof 9″ × 60″ 8mm 1.5mm Cork Pad",
    "tags": [
      "28 MIL",
      "Waterproof",
      "9″ × 60″",
      "8mm",
      "1.5mm Cork Pad"
    ],
    "collections": [
      "28mil"
    ],
    "priceLines": [
      {
        "collection": "28mil",
        "value": "Call for Pricing"
      }
    ]
  },
  {
    "id": "dark-cocoa",
    "name": "Dark Cocoa",
    "image": "/images/closeout/dark-cocoa.jpeg",
    "specs": "20 MIL Waterproof 7.8″ × 48″ 6mm Attached Pad",
    "tags": [
      "20 MIL",
      "Waterproof",
      "7.8″ × 48″"
    ],
    "collections": [
      "hybrid"
    ],
    "priceLines": [
      {
        "collection": "hybrid",
        "value": "Call for Pricing"
      }
    ]
  },
  {
    "id": "kodiak-brown",
    "name": "Kodiak Brown",
    "image": "/images/closeout/kodiak-brown.jpeg",
    "specs": "20 MIL Waterproof 7.8″ × 48″ 6mm Attached Pad",
    "tags": [
      "20 MIL",
      "Waterproof",
      "7.8″ × 48″"
    ],
    "collections": [
      "hybrid"
    ],
    "priceLines": [
      {
        "collection": "hybrid",
        "value": "Call for Pricing"
      }
    ]
  },
  {
    "id": "stormy-night",
    "name": "Stormy Night",
    "image": "/images/closeout/stormy-night.jpeg",
    "specs": "20 MIL Waterproof 7.8″ × 48″ 6mm Attached Pad",
    "tags": [
      "20 MIL",
      "Waterproof",
      "7.8″ × 48″"
    ],
    "collections": [
      "hybrid"
    ],
    "priceLines": [
      {
        "collection": "hybrid",
        "value": "Call for Pricing"
      }
    ]
  },
  {
    "id": "iron-side-pine",
    "name": "Iron Side Pine",
    "image": "/images/closeout/iron-side-pine.jpg",
    "specs": "Waterproof 7.49″ × 47.28″ 12mm 2mm IXPE Pad",
    "tags": [
      "Waterproof",
      "12mm",
      "7.49″ × 47.28″"
    ],
    "collections": [
      "laminate"
    ],
    "priceLines": [
      {
        "collection": "laminate",
        "value": "Call for Pricing"
      }
    ]
  },
  {
    "id": "buff-maple",
    "name": "Buff Maple",
    "image": "/images/closeout/buff-maple.jpg",
    "specs": "Waterproof 7.49″ × 47.28″ 12mm 2mm IXPE Pad",
    "tags": [
      "Waterproof",
      "12mm",
      "7.49″ × 47.28″"
    ],
    "collections": [
      "laminate"
    ],
    "priceLines": [
      {
        "collection": "laminate",
        "value": "Call for Pricing"
      }
    ]
  },
  {
    "id": "chestnut-oak",
    "name": "Chestnut Oak",
    "image": "/images/closeout/chestnut-oak.png",
    "specs": "Waterproof 7.5″ × 54.34″ 12mm 2mm IXPE Pad",
    "tags": [
      "Waterproof",
      "7.5″ × 54.34″",
      "12mm",
      "2mm IXPE Pad"
    ],
    "collections": [
      "laminate"
    ],
    "priceLines": [
      {
        "collection": "laminate",
        "value": "Call for Pricing"
      }
    ]
  },
  {
    "id": "natural-oak",
    "name": "Natural Oak",
    "image": "/images/closeout/natural-oak.jpg",
    "specs": "Waterproof 7.5″ × 54.34″ 12mm 2mm IXPE Pad",
    "tags": [
      "Waterproof",
      "7.5″ × 54.34″",
      "12mm",
      "2mm IXPE Pad"
    ],
    "collections": [
      "laminate"
    ],
    "priceLines": [
      {
        "collection": "laminate",
        "value": "Call for Pricing"
      }
    ]
  },
  {
    "id": "pinnate-oak",
    "name": "Pinnate Oak",
    "image": "/images/closeout/pinnate-oak.jpg",
    "specs": "Waterproof 7.5″ × 54.34″ 12mm 2mm IXPE Pad",
    "tags": [
      "Waterproof",
      "7.5″ × 54.34″",
      "12mm",
      "2mm IXPE Pad"
    ],
    "collections": [
      "laminate"
    ],
    "priceLines": [
      {
        "collection": "laminate",
        "value": "Call for Pricing"
      }
    ]
  },
  {
    "id": "high-grove-oak",
    "name": "High Grove Oak",
    "image": "/images/closeout/high-grove-oak.jpg",
    "specs": "Waterproof 8.5″ × 47.28″ Beveled Textured 14mm",
    "tags": [
      "Waterproof",
      "14mm",
      "8.5″ × 47.28″"
    ],
    "collections": [
      "laminate"
    ],
    "priceLines": [
      {
        "collection": "laminate",
        "value": "Call for Pricing"
      }
    ]
  },
  {
    "id": "woodlake-oak",
    "name": "Woodlake Oak",
    "image": "/images/closeout/woodlake-oak.jpg",
    "specs": "Waterproof 7.49″ × 47.28″ 12mm 2mm IXPE Pad",
    "tags": [
      "Waterproof",
      "12mm",
      "7.49″ × 47.28″"
    ],
    "collections": [
      "laminate",
      "clearance"
    ],
    "clearance": true,
    "priceLines": [
      {
        "collection": "laminate",
        "value": "Call for Pricing"
      },
      {
        "collection": "clearance",
        "value": "Call for Pricing"
      }
    ]
  },
  {
    "id": "platinum-oak-white",
    "name": "Platinum Oak White",
    "image": "/images/closeout/platinum-oak-white.png",
    "specs": "Waterproof 7.49″ × 47.28″ 12mm 2mm IXPE Pad",
    "tags": [
      "Waterproof",
      "12mm",
      "7.49″ × 47.28″"
    ],
    "collections": [
      "laminate"
    ],
    "priceLines": [
      {
        "collection": "laminate",
        "value": "Call for Pricing"
      }
    ]
  },
  {
    "id": "willow-oak",
    "name": "Willow Oak",
    "image": "/images/closeout/willow-oak.webp",
    "specs": "Waterproof 7.49″ × 47.28″ 12mm 2mm IXPE Pad",
    "tags": [
      "Waterproof",
      "12mm",
      "7.49″ × 47.28″"
    ],
    "collections": [
      "laminate"
    ],
    "priceLines": [
      {
        "collection": "laminate",
        "value": "Call for Pricing"
      }
    ]
  },
  {
    "id": "alpine",
    "name": "Alpine",
    "image": "/images/closeout/alpine.jpg",
    "specs": "Engineered Wood 7.5″ × 76.8″ Plank Light Brush Wood",
    "tags": [
      "Engineered Wood",
      "7.5″ × 76.8″",
      "Light Brush"
    ],
    "collections": [
      "hardwood"
    ],
    "isNew": true,
    "priceLines": [
      {
        "collection": "hardwood",
        "value": "Call for Pricing"
      },
      {
        "collection": "hardwood",
        "label": "Material & Installation",
        "value": "$7.99/sf"
      }
    ]
  },
  {
    "id": "nova",
    "name": "Nova",
    "image": "/images/closeout/nova.jpg",
    "specs": "Engineered Wood 7.5″ × 75″ Nova Micro V Wood",
    "tags": [
      "Engineered Wood",
      "7.5″ × 75″",
      "Micro V"
    ],
    "collections": [
      "hardwood"
    ],
    "isNew": true,
    "priceLines": [
      {
        "collection": "hardwood",
        "value": "Call for Pricing"
      },
      {
        "collection": "hardwood",
        "label": "Material & Installation",
        "value": "$7.99/sf"
      }
    ]
  },
  {
    "id": "equinox-white-oak",
    "name": "Equinox White Oak",
    "image": "/images/closeout/equinox-white-oak.jpg",
    "specs": "Engineered Wood 7.5″ × 75″ Micro Beveled Matte Wood",
    "tags": [
      "Engineered Wood",
      "7.5″ × 75″",
      "Matte"
    ],
    "collections": [
      "hardwood"
    ],
    "isNew": true,
    "priceLines": [
      {
        "collection": "hardwood",
        "value": "Call for Pricing"
      },
      {
        "collection": "hardwood",
        "label": "Material & Installation",
        "value": "$7.99/sf"
      }
    ]
  },
  {
    "id": "manresa",
    "name": "Manresa",
    "image": "/images/closeout/manresa.jpg",
    "specs": "Engineered Wood 7.5″ × 75″ Plank 7-Ply Wood",
    "tags": [
      "Engineered Wood",
      "7.5″ × 75″",
      "7-Ply"
    ],
    "collections": [
      "hardwood"
    ],
    "isNew": true,
    "priceLines": [
      {
        "collection": "hardwood",
        "label": "Material",
        "value": "$5.99/sf"
      },
      {
        "collection": "hardwood",
        "label": "Material & Installation",
        "value": "$7.99/sf"
      }
    ]
  },
  {
    "id": "willow-mist",
    "name": "Willow Mist",
    "image": "/images/closeout/willow-mist.jpg",
    "specs": "Engineered Wood 7.5″ × 75″ Brushed Micro Edge Moderate",
    "tags": [
      "Engineered Wood",
      "7.5″ × 75″",
      "Brushed"
    ],
    "collections": [
      "hardwood"
    ],
    "isNew": true,
    "priceLines": [
      {
        "collection": "hardwood",
        "value": "Call for Pricing"
      },
      {
        "collection": "hardwood",
        "label": "Material & Installation",
        "value": "$7.99/sf"
      }
    ]
  },
  {
    "id": "castellon",
    "name": "Castellon",
    "image": "/images/closeout/castellon.jpg",
    "specs": "Engineered Wood 7.5″ × 75″ Plank 7-Ply Wood",
    "tags": [
      "Engineered Wood",
      "7.5″ × 75″",
      "7-Ply"
    ],
    "collections": [
      "hardwood"
    ],
    "isNew": true,
    "priceLines": [
      {
        "collection": "hardwood",
        "label": "Material",
        "value": "$5.99/sf"
      },
      {
        "collection": "hardwood",
        "label": "Material & Installation",
        "value": "$7.99/sf"
      }
    ]
  },
  {
    "id": "lehigh",
    "name": "Lehigh",
    "image": "/images/closeout/lehigh.png",
    "specs": "Engineered Wood Width: 7″ Length: Up To 78″ Micro Bevel Thickness: 0.5″ Install T&G",
    "tags": [
      "Engineered Wood",
      "7″ Wide",
      "T&G"
    ],
    "collections": [
      "hardwood"
    ],
    "isNew": true,
    "priceLines": [
      {
        "collection": "hardwood",
        "label": "Material",
        "value": "$5.99/sf"
      },
      {
        "collection": "hardwood",
        "label": "Material & Installation",
        "value": "$7.99/sf"
      }
    ]
  },
  {
    "id": "shenandoah",
    "name": "Shenandoah",
    "image": "/images/closeout/shenandoah.png",
    "specs": "Engineered Wood Width: 5″ Length: Up To 78″ Micro Bevel Thickness: 0.5″ Install T&G",
    "tags": [
      "Engineered Wood",
      "5″ Wide",
      "T&G"
    ],
    "collections": [
      "hardwood"
    ],
    "isNew": true,
    "priceLines": [
      {
        "collection": "hardwood",
        "label": "Material",
        "value": "$5.99/sf"
      },
      {
        "collection": "hardwood",
        "label": "Material & Installation",
        "value": "$7.99/sf"
      }
    ]
  },
  {
    "id": "cumberland",
    "name": "Cumberland",
    "image": "/images/closeout/cumberland.png",
    "specs": "Engineered Wood Width: 5″ Length: Up To 78″ Micro Bevel Thickness: 0.5″ Install T&G",
    "tags": [
      "Engineered Wood",
      "5″ Wide",
      "T&G"
    ],
    "collections": [
      "hardwood"
    ],
    "isNew": true,
    "priceLines": [
      {
        "collection": "hardwood",
        "label": "Material",
        "value": "$5.99/sf"
      },
      {
        "collection": "hardwood",
        "label": "Material & Installation",
        "value": "$7.99/sf"
      }
    ]
  },
  {
    "id": "piedmont",
    "name": "Piedmont",
    "image": "/images/closeout/piedmont.png",
    "specs": "Engineered Wood Width: 7″ Length: Up To 78″ Micro Bevel Thickness: 0.5″ Install T&G",
    "tags": [
      "Engineered Wood",
      "7″ Wide",
      "T&G"
    ],
    "collections": [
      "hardwood"
    ],
    "isNew": true,
    "priceLines": [
      {
        "collection": "hardwood",
        "label": "Material",
        "value": "$5.99/sf"
      },
      {
        "collection": "hardwood",
        "label": "Material & Installation",
        "value": "$7.99/sf"
      }
    ]
  }
];
