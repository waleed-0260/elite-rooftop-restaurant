export const restaurant = {
  name: "Elite Rooftop Restaurant",
  tagline: "Dining Above the City",
  address: "Top Floor, Mall of Cantt, SP Chowk, Cantt, Multan",
  phone: "0311 6055480",
  email: "eliterooftoprestaurant@gmail.com",
  hours: "12:00 PM – 1:00 AM",
  instagram: "https://instagram.com/eliterooftoprestaurant",
  facebook: "https://facebook.com/EliteRooftopRestaurant",
  tiktok: "https://tiktok.com/@elite.rooftop.res",
}

export interface MenuItem {
  id: number
  name: string
  tag?: string
  price: string
  priceNum: number
  description: string
  unsplashQuery: string
}

export interface MenuCategory {
  category: string
  emoji: string
  items: MenuItem[]
}

export const featured: MenuItem[] = [
  {
    id: 1,
    name: "Desi Karahi",
    tag: "Most Loved",
    price: "Rs 3,600",
    priceNum: 3600,
    description: "Tender chicken slow-cooked in our signature Karahi style with fresh spices",
    unsplashQuery: "chicken karahi Pakistani",
  },
  {
    id: 2,
    name: "Mallai Booti",
    tag: "Chef's Pick",
    price: "Rs 1,200",
    priceNum: 1200,
    description: "Creamy, rich marinated meat pieces grilled to perfection",
    unsplashQuery: "grilled chicken skewers",
  },
  {
    id: 3,
    name: "Mutton Buffet",
    tag: "Weekend Special",
    price: "Rs 3,000+tax",
    priceNum: 3000,
    description: "Unlimited mutton dishes — available in two dinner slots",
    unsplashQuery: "mutton buffet spread",
  },
  {
    id: 4,
    name: "Molten Lava Cake",
    tag: "Crowd Favourite",
    price: "Rs 420",
    priceNum: 420,
    description: "Warm chocolate cake with a gooey molten center",
    unsplashQuery: "molten lava cake chocolate",
  },
]

export const menu: MenuCategory[] = [
  {
    category: "Appetizers",
    emoji: "🍟",
    items: [
      {
        id: 101,
        name: "Butterflied Chicken",
        price: "Rs 1,050",
        priceNum: 1050,
        description: "Tender butterflied chicken fried to perfection with dip sauce",
        unsplashQuery: "fried chicken appetizer",
      },
      {
        id: 102,
        name: "Crunchy Chicken",
        price: "Rs 1,100",
        priceNum: 1100,
        description: "Crispy golden brown chicken with a satisfying crunch",
        unsplashQuery: "crispy fried chicken",
      },
      {
        id: 103,
        name: "French Fries",
        price: "Rs 450",
        priceNum: 450,
        description: "Golden crispy fries served with dip sauce",
        unsplashQuery: "french fries",
      },
      {
        id: 104,
        name: "Honey Wings",
        price: "Rs 780",
        priceNum: 780,
        description: "Half dozen wings glazed with sweet honey",
        unsplashQuery: "honey glazed chicken wings",
      },
      {
        id: 105,
        name: "Spicy Wings",
        price: "Rs 750",
        priceNum: 750,
        description: "Half dozen wings coated in fiery spicy sauce",
        unsplashQuery: "spicy chicken wings",
      },
      {
        id: 106,
        name: "Stuffed Chicken",
        price: "Rs 1,200",
        priceNum: 1200,
        description: "Juicy chicken stuffed with a delicious herb and cheese filling",
        unsplashQuery: "stuffed chicken",
      },
    ],
  },
  {
    category: "BBQ & Grill",
    emoji: "🔥",
    items: [
      {
        id: 201,
        name: "Arabic Tikka",
        price: "Rs 1,050",
        priceNum: 1050,
        description: "Tender chicken leg marinated in aromatic Arabic spices, charcoal grilled",
        unsplashQuery: "chicken tikka grilled",
      },
      {
        id: 202,
        name: "Chicken Reshmi Kebab (4 pcs)",
        price: "Rs 1,200",
        priceNum: 1200,
        description: "Silky smooth chicken kebabs infused with cream and signature spices",
        unsplashQuery: "reshmi kebab grilled",
      },
      {
        id: 203,
        name: "Malai Boti",
        price: "Rs 1,200",
        priceNum: 1200,
        description: "Succulent chicken chunks marinated in rich cream blend, skewered and grilled",
        unsplashQuery: "malai boti skewers",
      },
      {
        id: 204,
        name: "Seekh Kebab (4 pcs)",
        price: "Rs 950",
        priceNum: 950,
        description: "Seasoned minced chicken on skewers, charcoal-grilled to perfection",
        unsplashQuery: "seekh kebab grilled",
      },
      {
        id: 205,
        name: "BBQ Mix Platter",
        price: "Rs 2,500",
        priceNum: 2500,
        description: "A generous combination of tikka, boti, and kebab with naan and mint chutney",
        unsplashQuery: "bbq platter mixed grill",
      },
      {
        id: 206,
        name: "Grilled Fish",
        price: "Rs 1,500",
        priceNum: 1500,
        description: "Fresh fish fillet marinated in tangy spices and grilled over open flame",
        unsplashQuery: "grilled fish fillet",
      },
    ],
  },
  {
    category: "Main Course",
    emoji: "🍛",
    items: [
      {
        id: 301,
        name: "Desi Karahi",
        price: "Rs 3,600",
        priceNum: 3600,
        description: "Tender chicken slow-cooked in our signature wok-style Karahi with fresh tomatoes",
        unsplashQuery: "chicken karahi Pakistani",
      },
      {
        id: 302,
        name: "Mutton Karahi",
        price: "Rs 3,800",
        priceNum: 3800,
        description: "Rich, bold mutton cooked in a traditional iron karahi with hand-ground spices",
        unsplashQuery: "mutton karahi curry",
      },
      {
        id: 303,
        name: "Butter Chicken",
        price: "Rs 1,650",
        priceNum: 1650,
        description: "Tender chicken in a velvety tomato-cream sauce with aromatic whole spices",
        unsplashQuery: "butter chicken curry",
      },
      {
        id: 304,
        name: "Chicken Biryani",
        price: "Rs 1,200",
        priceNum: 1200,
        description: "Long-grain basmati slow-cooked with spiced chicken and golden-fried onions",
        unsplashQuery: "chicken biryani rice",
      },
      {
        id: 305,
        name: "Mutton Biryani",
        price: "Rs 1,800",
        priceNum: 1800,
        description: "Aromatic basmati with tender mutton, caramelized onions, and whole spices",
        unsplashQuery: "mutton biryani",
      },
      {
        id: 306,
        name: "Handi Gosht",
        price: "Rs 2,200",
        priceNum: 2200,
        description: "Slow-braised mutton in a clay pot with traditional Multani spice blend",
        unsplashQuery: "handi gosht clay pot",
      },
    ],
  },
  {
    category: "Desserts",
    emoji: "🍰",
    items: [
      {
        id: 401,
        name: "Molten Lava Cake",
        price: "Rs 420",
        priceNum: 420,
        description: "Warm chocolate cake with a gooey molten center, served with vanilla cream",
        unsplashQuery: "molten lava cake chocolate",
      },
      {
        id: 402,
        name: "Gulab Jamun (2 pcs)",
        price: "Rs 250",
        priceNum: 250,
        description: "Classic soft milk-solid dumplings soaked in rose-scented sugar syrup",
        unsplashQuery: "gulab jamun dessert",
      },
      {
        id: 403,
        name: "Tiramisu",
        price: "Rs 500",
        priceNum: 500,
        description: "Italian espresso-soaked ladyfingers layered with velvety mascarpone cream",
        unsplashQuery: "tiramisu dessert",
      },
      {
        id: 404,
        name: "Kulfi",
        price: "Rs 300",
        priceNum: 300,
        description: "Traditional desi ice cream with cardamom, pistachio, and a hint of rose",
        unsplashQuery: "kulfi indian ice cream",
      },
    ],
  },
  {
    category: "Beverages",
    emoji: "🥤",
    items: [
      {
        id: 501,
        name: "Fresh Lemonade",
        price: "Rs 250",
        priceNum: 250,
        description: "Zingy house-made lemonade with fresh mint, ginger, and crushed ice",
        unsplashQuery: "fresh lemonade mint",
      },
      {
        id: 502,
        name: "Mango Shake",
        price: "Rs 350",
        priceNum: 350,
        description: "Seasonal Multani chaunsa mangoes blended with chilled milk and sugar",
        unsplashQuery: "mango shake smoothie",
      },
      {
        id: 503,
        name: "Signature Mocktail",
        price: "Rs 450",
        priceNum: 450,
        description: "Our exclusive blend of citrus, passionfruit, and sparkling water",
        unsplashQuery: "mocktail tropical fruit",
      },
      {
        id: 504,
        name: "Qahwa",
        price: "Rs 200",
        priceNum: 200,
        description: "Traditional green tea steeped with cardamom, cloves, and a touch of saffron",
        unsplashQuery: "qahwa green tea",
      },
    ],
  },
]
