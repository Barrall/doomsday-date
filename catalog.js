
const IMAGE_PATH = "assets/images/";

const cinemas = [
    {
        name: "Cineplanet",
        image: "cinemas/cineplanet.jpg"
    },
    {
        name: "Cinemark",
        image: "cinemas/cinemark.jpg"
    }
];

const products = {

    drinks: [
        { name: "Coca-Cola", image: "drinks/coca-cola.jpg" },
        { name: "Inca Kola", image: "drinks/inca-kola.jpg" },
        { name: "Sprite", image: "drinks/sprite.jpg" },
        { name: "Fanta", image: "drinks/fanta.jpg" },
        { name: "Coke Zero", image: "drinks/coke-zero.jpg" },
        { name: "Water", image: "drinks/water.jpg" }
    ],

    popcorn: [
        { name: "Salty popcorn", image: "popcorn/salty.jpg" },
        { name: "Sweet popcorn", image: "popcorn/sweet.jpg" },
        { name: "Mixed popcorn", image: "popcorn/mixed.jpg" }
    ],

    snacks: [
        { name: "Nachos", image: "snacks/nacho.jpg" },
        { name: "Hot dog", image: "snacks/hot-dog.jpg" },
        { name: "Tequeños", image: "snacks/tequenos.jpg" },
        { name: "Chicken nuggets", image: "snacks/nuggets.jpg" },
        { name: "French fries", image: "snacks/fries.jpg" }
    ],

    chocolates: [
        { name: "Sublime", image: "chocolates/sublime.jpg" },
        { name: "M&M's", image: "chocolates/mms.jpg" },
        { name: "KitKat", image: "chocolates/kitkat.jpg" },
        { name: "Snickers", image: "chocolates/snickers.jpg" },
        { name: "Princesa", image: "chocolates/princesa.jpg" },
        { name: "Gummies", image: "chocolates/gummies.jpg" }
    ]

};

const catalogs = {

    Cineplanet: {
        drinks: products.drinks,
        popcorn: products.popcorn,
        snacks: products.snacks.slice(0, 2),
        chocolates: products.chocolates
    },

    Cinemark: {
        drinks: products.drinks,
        popcorn: products.popcorn.slice(0, 1),
        snacks: products.snacks,
        chocolates: products.chocolates
    }

};
