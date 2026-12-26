const DEALS_DATA = [
    {
        id: 1,
        title: "TOCOL Coque pour iPhone 16 Pro, Compatible avec MagSafe, Bordeaux",
        category: "tech",
        merchant: "Amazon",
        price: 0,
        referencePrice: 0,
        image: "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/71qEGRk6jeL._AC_SL1500_.jpg",
        affiliateUrl: "https://link.amazon/B069OEc0v"
    },    {
        id: 2,
        title: "Fullluwaa Boxer Homme Coton Lot de 8, Doux Confortable, Ceinture Élastique",
        category: "vetements",
        merchant: "Amazon",
        price: 0,
        referencePrice: 0,
        image: "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/71ItU+nYPKL._AC_SL1500_.jpg",
        affiliateUrl: "https://link.amazon/B0hhrtAyj"
    },    {
        id: 2,
        title: "Dierya x TMKB M1 Souris de Jeu sans Fil, Capteur Optique 24 000 DPI, Léger 90g, 6 Boutons Programmables, Éclairage RGB, Autonomie 180H, 2.4GHz/Bluetooth/USB-C Souris Gamer, Blanc",
        category: "tech",
        merchant: "Amazon",
        price: 0,
        referencePrice: 0,
        image: "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/611cHX30IlL._AC_SL1500_.jpg",
        affiliateUrl: "https://link.amazon/B0dLFkeZt"
    },
    {
        id: 2,
        title: "TiMu Enceinte Bluetooth Puissante 30W, Haut-Parleur Portable Bluetooth 5.4, Basses Puissantes, Autonomie 24H, TWS, IPX7, AUX, Carte TF, Noir",
        category: "tech",
        merchant: "Amazon",
        price: 0,
        referencePrice: 0,
        image: "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/81LqpQIVdmL._AC_SL1500_.jpg",
        affiliateUrl: "https://link.amazon/B0b102t7a"
    },


    {
        id: 2,
        title: "Smartphone 5G 256 Go - Écran OLED 120Hz",
        category: "tech",
        merchant: "Fnac",
        price: 349.00,
        referencePrice: 449.00,
        image: "data:image/svg+xml;utf8,<svg xmlns='http://w3.org' width='300' height='180' viewBox='0 0 300 180'><rect width='300' height='180' fill='%23f1f5f9'/><rect x='115' y='20' width='70' height='140' rx='10' fill='%230f172a'/><rect x='120' y='28' width='60' height='120' fill='%2338bdf8'/></svg>",
        affiliateUrl: "https://fnac.com"
    },
    {
        id: 3,
        title: "Veste Coupe-Vent Imperméable Homme/Femme",
        category: "vetements",
        merchant: "La Redoute",
        price: 44.99,
        referencePrice: 89.99,
        image: "data:image/svg+xml;utf8,<svg xmlns='http://w3.org' width='300' height='180' viewBox='0 0 300 180'><rect width='300' height='180' fill='%23f1f5f9'/><path d='M110 40 L190 40 L215 85 L195 95 L185 70 L185 145 L115 145 L115 70 L105 95 L85 85 Z' fill='%231e293b'/></svg>",
        affiliateUrl: "https://laredoute.fr"
    },
    {
        id: 4,
        title: "Aspirateur Balai sans fil puissant - Autonomie 60 min",
        category: "electromenager",
        merchant: "Darty",
        price: 149.00,
        referencePrice: 229.00,
        image: "data:image/svg+xml;utf8,<svg xmlns='http://w3.org' width='300' height='180' viewBox='0 0 300 180'><rect width='300' height='180' fill='%23f1f5f9'/><line x1='150' y1='25' x2='150' y2='145' stroke='%23334155' stroke-width='8'/><rect x='135' y='40' width='30' height='45' rx='6' fill='%23dc2626'/><rect x='120' y='140' width='60' height='15' rx='4' fill='%230f172a'/></svg>",
        affiliateUrl: "https://darty.com"
    },
    {
        id: 5,
        title: "Canapé d'angle convertible 3 places Tissu Gris",
        category: "maison",
        merchant: "Conforama",
        price: 499.00,
        referencePrice: 749.00,
        image: "data:image/svg+xml;utf8,<svg xmlns='http://w3.org' width='300' height='180' viewBox='0 0 300 180'><rect width='300' height='180' fill='%23f1f5f9'/><rect x='60' y='70' width='180' height='55' rx='8' fill='%2364748b'/><rect x='75' y='50' width='150' height='35' rx='6' fill='%23475569'/></svg>",
        affiliateUrl: "https://conforama.fr"
    },
    {
        id: 6,
        title: "Coffret Parfum Eau de Toilette 100ml + Gel Douche",
        category: "beaute",
        merchant: "Sephora",
        price: 54.90,
        referencePrice: 82.00,
        image: "data:image/svg+xml;utf8,<svg xmlns='http://w3.org' width='300' height='180' viewBox='0 0 300 180'><rect width='300' height='180' fill='%23f1f5f9'/><rect x='125' y='55' width='50' height='80' rx='6' fill='%23eab308'/><rect x='140' y='35' width='20' height='20' fill='%231e293b'/></svg>",
        affiliateUrl: "https://sephora.fr"
    },
    {
        id: 7,
        title: "Montre GPS Multisport & Cardiofréquencemètre",
        category: "sport",
        merchant: "Decathlon",
        price: 129.90,
        referencePrice: 179.90,
        image: "data:image/svg+xml;utf8,<svg xmlns='http://w3.org' width='300' height='180' viewBox='0 0 300 180'><rect width='300' height='180' fill='%23f1f5f9'/><rect x='135' y='20' width='30' height='140' rx='6' fill='%23475569'/><circle cx='150' cy='90' r='35' fill='%230f172a'/><circle cx='150' cy='90' r='28' fill='%2310b981'/></svg>",
        affiliateUrl: "https://decathlon.fr"
    },
    {
        id: 8,
        title: "Perceuse-Visseuse sans fil 18V + 2 Batteries & Coffret",
        category: "auto",
        merchant: "Leroy Merlin",
        price: 89.90,
        referencePrice: 139.00,
        image: "data:image/svg+xml;utf8,<svg xmlns='http://w3.org' width='300' height='180' viewBox='0 0 300 180'><rect width='300' height='180' fill='%23f1f5f9'/><rect x='95' y='55' width='90' height='35' rx='6' fill='%2316a34a'/><rect x='125' y='85' width='25' height='55' fill='%231e293b'/></svg>",
        affiliateUrl: "https://leroymerlin.fr"
    },
    {
        id: 9,
        title: "Séjour 4 jours / 3 nuits Hôtel 4* + Vol A/R inclus",
        category: "voyages",
        merchant: "Lastminute",
        price: 249.00,
        referencePrice: 399.00,
        image: "data:image/svg+xml;utf8,<svg xmlns='http://w3.org' width='300' height='180' viewBox='0 0 300 180'><rect width='300' height='180' fill='%23e0f2fe'/><circle cx='220' cy='50' r='22' fill='%23facc15'/><path d='M80 110 L210 75 L195 95 L220 105 L180 110 L150 135 L145 110 Z' fill='%230284c7'/></svg>",
        affiliateUrl: "https://lastminute.com"
    }
];
