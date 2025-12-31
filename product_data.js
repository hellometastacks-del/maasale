const defaultProducts = {
    "p1": {
        id: "p1",
        name: "Chilli Powder",
        description: "Extra Hot & Color. Our premium chilli powder is ground from the finest dried chillies, delivering a perfect balance of heat and vibrant red color.",
        imageSrc: "images/chilli_powder.png",
        variants: {
            "200g": 120,
            "500g": 290,
            "1kg": 550,
            "2kg": 1050,
            "5kg": 2500
        }
    },
    "p2": {
        id: "p2",
        name: "Turmeric Powder",
        description: "Pure & Natural. Sourced from the best turmeric roots, this powder adds a rich golden color and earthy flavor, packed with curcumin benefits.",
        imageSrc: "images/turmeric_powder.png",
        variants: {
            "200g": 90,
            "500g": 210,
            "1kg": 400,
            "2kg": 780,
            "5kg": 1900
        }
    },
    "p3": {
        id: "p3",
        name: "Garam Masala",
        description: "Royal Blend. A hand-picked blend of aromatic spices that brings an authentic warmth and complexity to every curry and dal.",
        imageSrc: "images/garam_masala.png",
        variants: {
            "200g": 180,
            "500g": 440,
            "1kg": 850,
            "2kg": 1650,
            "5kg": 4000
        }
    },
    "p4": {
        id: "p4",
        name: "Coriander Powder",
        description: "Freshly Ground. Made from roasted coriander seeds, offering a mild, citrusy flavor that thickens and flavors your gravies perfectly.",
        imageSrc: "images/coriander_powder.png",
        variants: {
            "200g": 100,
            "500g": 240,
            "1kg": 460,
            "2kg": 900,
            "5kg": 2200
        }
    },
    "p5": {
        id: "p5",
        name: "Cumin Seeds",
        description: "Aromatic Jeera. Whole cumin seeds with a strong, distinct aroma, essential for tempering and adding depth to Indian cuisine.",
        imageSrc: "images/cumin_seeds.png",
        variants: {
            "200g": 150,
            "500g": 360,
            "1kg": 700,
            "2kg": 1350,
            "5kg": 3300
        }
    },
    "p6": {
        id: "p6",
        name: "Black Pepper",
        description: "Bold & Spicy. Premium quality black peppercorns, crushed to perfection for that sharp, biting heat that elevates soups and salads.",
        imageSrc: "images/black_pepper.png",
        variants: {
            "200g": 200,
            "500g": 480,
            "1kg": 920,
            "2kg": 1800,
            "5kg": 4400
        }
    },
    "p7": {
        id: "p7",
        name: "Pizza Seasoning",
        description: "Italian Herb Mix. A perfect blend of oregano, basil, thyme, and chilli flakes to give your homemade pizza that authentic pizzeria taste.",
        imageSrc: "images/pizza_seasoning.png",
        variants: {
            "200g": 130,
            "500g": 310,
            "1kg": 600,
            "2kg": 1150,
            "5kg": 2800
        }
    },
    "p8": {
        id: "p8",
        name: "Pasta Seasoning",
        description: "Herbs & Garlic. A curated mix of dried herbs and garlic powder designed to bring out the best flavors in your red and white sauce pastas.",
        imageSrc: "images/pasta_seasoning.png",
        variants: {
            "200g": 140,
            "500g": 340,
            "1kg": 650,
            "2kg": 1250,
            "5kg": 3000
        }
    },
    "p9": {
        id: "p9",
        name: "Red Chilli Flakes",
        description: "Crushed Spicy Flakes. Dried and crushed red chillies that add a vibrant kick and texture to pizzas, pastas, and salads.",
        imageSrc: "images/red_chilli_flakes.png",
        variants: {
            "200g": 110,
            "500g": 260,
            "1kg": 500,
            "2kg": 980,
            "5kg": 2300
        }
    }
};

// Initialize products from localStorage or use defaults
let products = JSON.parse(localStorage.getItem('products'));

if (!products) {
    products = defaultProducts;
    localStorage.setItem('products', JSON.stringify(products));
} else {
    // Migration helper: If products have old 'price' format, convert to variants
    let modified = false;
    for (const key in products) {
        if (products[key].price !== undefined && !products[key].variants) {
            const oldPrice = products[key].price;
            products[key].variants = {
                "200g": oldPrice,
                "500g": Math.floor(oldPrice * 2.4),
                "1kg": Math.floor(oldPrice * 4.6),
                "2kg": Math.floor(oldPrice * 9),
                "5kg": Math.floor(oldPrice * 22)
            };
            delete products[key].price;
            modified = true;
        }
    }
    if (modified) {
        localStorage.setItem('products', JSON.stringify(products));
    }
}

function getProductById(id) {
    return products[id];
}
