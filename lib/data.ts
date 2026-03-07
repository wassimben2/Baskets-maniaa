export const NAV_ITEMS = [
  { label: "nav.home", href: "/" },
  { label: "nav.sneakers", href: "/sneakers" },
  { label: "nav.accessories", href: "/accessories" },
  { label: "nav.contact", href: "/contact" },
  { label: "nav.about", href: "/about" },
  { label: "nav.privacy", href: "/privacy-policy" },
];

export const slides =[
   {src:"/1 (1).webp"},
    {src:"/2.webp"},
    {src:"/1.webp"},
    {src:"/3.webp"},
    {src:"/4.webp"},
    {src:"/5.webp"},
    {src:"/6.webp"},
]

export const bestSellers = [
    {
        id:1,
        image: "/1.webp",
        title: "Nike Air Max 270",
        price: "10000",
        rating: 4.5,
        isInPromotion: true
    },
    {
        id:2,
        image: "/2.webp",
        title: "Adidas Ultraboost 21",
        price: "12000DA",
        rating: 4.7,
        isInPromotion: false


    },
    {
        id:3,
        image: "/3.webp",
        title: "Puma RS-X3",
        price: "12000",
        rating: 4.3,
        isInPromotion: false
    },
    {
        id:4,
        image: "/4.webp",       
        title: "Reebok Classic Leather",
        price: "9000",
        rating: 4.2,
        isInPromotion: true
    },
]

export const sneakers = [
    {
        id:1,
        image: "/1.webp",
        title: "Nike Air Max 270",
        price: "10000",
        OfferPrice: "8000",
        rating: 4.5,
        images:[    "/1.webp",      "/1 (1).webp",      "/1 (2).webp",      "/1 (3).webp",      "/1 (4).webp"],
        description: [
            "The Nike Air Max 270 features a large Air unit in the heel for maximum cushioning and comfort.",
            "The upper is made of lightweight mesh for breathability and support.", ],
            sizes: [39, 40, 41, 42, 43, 44, 45],
            isInPromotion: true,
            soldOutsizes: [39, 40]
    },
    {
            id:2,
        image: "/2.webp",
        title: "Adidas Ultraboost 21",
        price: "12000",
        rating: 4.7,
        images:[    "/2.webp",      "/2 (1).webp",      "/2 (2).webp",      "/2 (3).webp",      "/2 (4).webp"],
        sizes: [39, 40, 41, 42, 43, 44, 45],
        isInPromotion: false,
            soldOutsizes: [41, 42]
    },
    {
        id:3,
        image: "/3.webp",
        title: "Air Jordan 1 High Mocha",
        price: "12000",
        rating: 4.3,
        images:[ "/Air Jordan 1 high Mocha/1.webp" , , "/Air Jordan 1 high Mocha/3.webp", "/Air Jordan 1 high Mocha/4.webp" ],
         sizes: [36,37,38, 39, 40, 41, 42, 43, 44, 45],
         isInPromotion: false
    },
    {
        id:4,
        image: "/4.webp",       
        title: "Reebok Classic Leather",
        price: "9000",
        rating: 4.2,
        images:[    "/4.webp",      "/4 (1).webp",      "/4 (2).webp",      "/4 (3).webp",      "/4 (4).webp"],
         sizes: [39, 40, 41, 42, 43, 44, 45]
    },
    {
        id:5,
        image: "/5.webp",
        title: "New Balance 990v5",
        price: "11000",
        rating: 4.6,
        images:[    "/5.webp",      "/5 (1).webp",      "/5 (2).webp",      "/5 (3).webp",      "/5 (4).webp"],
         sizes: [39, 40, 41, 42, 43, 44, 45],
             isInPromotion: false
    },
    {
        id:6,
        image: "/1 (1).webp",
        title: "Asics Gel-Kayano 27",
        price: "9500",
        rating: 4.4,
        images:[    "/1 (1).webp",      "/1 (1) (1).webp",      "/1 (1) (2).webp",      "/1 (1) (3).webp",      "/1 (1) (4).webp"],
         sizes: [39, 40, 41, 42, 43, 44, 45],
             isInPromotion: false
    },
    {         
        id:7,
        image: "/1 (2).webp",
        title: "Jordan Air 1.5",
        price: "13000",
        rating: 4.8,
        images:[    "/1 (2).webp","/idk/4.webp" ],
         sizes: [39, 40, 41, 42, 43, 44, 45],
             isInPromotion: false
    },
    {
        id:8,
        image: "/1 (6).webp",
        title: "Air Jordan 1 high Stage haze",
        price: "10500",
        rating: 4.5,
        images:[    "/1 (6).webp",      "/1 (6) (1).webp",      "/1 (6) (2).webp",      "/1 (6) (3).webp",      "/1 (6) (4).webp"],
         sizes: [39, 40, 41, 42, 43, 44, 45],
             isInPromotion: false
    },
       {         
        id:9,
        image: "/1 (7).webp",
        title: "Air Jordan 1 Lucky Green",
        price: "13000",
        rating: 4.8,
        images:[    "/1 (7).webp",      "/1 (7) (1).webp",      "/1 (7) (2).webp",      "/1 (7) (3).webp",      "/1 (7) (4).webp"],
         sizes: [39, 40, 41, 42, 43, 44, 45],
             isInPromotion: false
    },
       {         
        id:10,
        image: "/1 (5).webp",
        title: "Air Jordan 1 high OG Starfish",
        price: "13000",
        rating: 4.8,
        images:[    "/1 (5).webp",      "/1 (5) (1).webp",      "/1 (5) (2).webp",      "/1 (5) (3).webp",      "/1 (5) (4).webp"],
         sizes: [39, 40, 41, 42, 43, 44, 45],
             isInPromotion: false
    },
       {         
        id:11,
        image: "/1 (8).webp",
        title: "Air Jordan 1 High 85",
        price: "13000",
        rating: 4.8,
        images:[    "/1 (8).webp",      "/1 (8) (1).webp",      "/1 (8) (2).webp",      "/1 (8) (3).webp",      "/1 (8) (4).webp"],
         sizes: [39, 40, 41, 42, 43, 44, 45],
             isInPromotion: false
    },
       {         
        id:12,
        image: "/1 (9).webp",
        title: "Jordan 1 low green",
        price: "13000",
        rating: 4.8,
        images:[    "/1 (9).webp",      "/1 (9) (1).webp",      "/1 (9) (2).webp",      "/1 (9) (3).webp",      "/1 (9) (4).webp"],
         sizes: [39, 40, 41, 42, 43, 44, 45],
             isInPromotion: false
    },
       {         
        id:13,
        image: "/1 (10).webp",
        title: "Jordan 1 mid oxidized green",
        price: "13000",
        rating: 4.8,
        images:[    "/1 (10).webp",      "/1 (10) (1).webp",      "/1 (10) (2).webp",      "/1 (10) (3).webp",      "/1 (10) (4).webp"],
         sizes: [39, 40, 41, 42, 43, 44, 45],
             isInPromotion: false
    },
       {         
        id:14,
        image: "",
        title: "Jordan Air 1.5",
        price: "13000",
        rating: 4.8,
        images:[    "",      " (1).webp",      " (2).webp",      " (3).webp",      " (4).webp"],
         sizes: [39, 40, 41, 42, 43, 44, 45],
             isInPromotion: false
    },
       {         
        id:15,
        image: "",
        title: "Jordan Air 1.5",
        price: "13000",
        rating: 4.8,
        images:[    "",      " (1).webp",      " (2).webp",      " (3).webp",      " (4).webp"],
         sizes: [39, 40, 41, 42, 43, 44, 45],
             isInPromotion: false
    },

]
