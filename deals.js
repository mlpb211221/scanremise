const DEALS_DATA = [
    // --- TES 5 PRODUITS DÉJÀ EN PLACE ---
    {
        id: 1,
        title: "TOCOL Coque pour iPhone 16 Pro, Compatible avec MagSafe, Bordeaux",
        category: "tech",
        merchant: "Amazon",
        price: 0,
        referencePrice: 0,
        image: "https://media-amazon.com",
        affiliateUrl: "https://amzn.to"
    },
    {
        id: 2,
        title: "Fullluwaa Boxer Homme Coton Lot de 8, Doux Confortable, Ceinture Élastique",
        category: "vetements",
        merchant: "Amazon",
        price: 0,
        referencePrice: 0,
        image: "https://media-amazon.com",
        affiliateUrl: "https://amzn.to"
    },
    {
        id: 3,
        title: "Dierya x TMKB M1 Souris de Jeu sans Fil, Capteur Optique 24 000 DPI, Léger 90g, 6 Boutons Programmables, Éclairage RGB, Autonomie 180H, 2.4GHz/Bluetooth/USB-C Souris Gamer, Blanc",
        category: "gaming",
        merchant: "Amazon",
        price: 0,
        referencePrice: 0,
        image: "https://media-amazon.com",
        affiliateUrl: "https://amzn.to"
    },
    {
        id: 4,
        title: "TiMu Enceinte Bluetooth Puissante 30W, Haut-Parleur Portable Bluetooth 5.4, Basses Puissantes, Autonomie 24H, TWS, IPX7, AUX, Carte TF, Noir",
        category: "tech",
        merchant: "Amazon",
        price: 0,
        referencePrice: 0,
        image: "https://media-amazon.com",
        affiliateUrl: "https://amzn.to"
    },
    {
        id: 5,
        title: "Mélangeur Vortex 5200 tr/min - Mini Mélangeur Électrique avec Ventouses",
        category: "auto",
        merchant: "Amazon",
        price: 0,
        referencePrice: 0,
        image: "https://media-amazon.com",
        affiliateUrl: "https://amzn.to"
    },

    // --- 15 NOUVEAUX EMPLACEMENTS À REMPLIR ---
    {
        id: 6,
        title: "L'Oréal Paris Accord Parfait Fond de Teint Fluide Miel Doré 6.D 30ml",
        category: "Beaute",
        merchant: "Amazon",
        price: 0,
        referencePrice: 0,
        image: "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/41Sn9HPFZFL._AC_SL1001_.jpg",
        affiliateUrl: "https://link.amazon/B01v91pdd"
    },
    {
        id: 7,
        title: "TITRE_PRODUIT_ELECTROMENAGER_1",
        category: "electromenager",
        merchant: "Amazon",
        price: 0,
        referencePrice: 0,
        image: "LIEN_IMAGE_AMAZON",
        affiliateUrl: "LIEN_COURT_AMZN_TO"
    },
    {
        id: 8,
        title: "TITRE_PRODUIT_ELECTROMENAGER_2",
        category: "electromenager",
        merchant: "Amazon",
        price: 0,
        referencePrice: 0,
        image: "LIEN_IMAGE_AMAZON",
        affiliateUrl: "LIEN_COURT_AMZN_TO"
    },
    {
        id: 9,
        title: "TITRE_PRODUIT_MAISON_1",
        category: "maison",
        merchant: "Amazon",
        price: 0,
        referencePrice: 0,
        image: "LIEN_IMAGE_AMAZON",
        affiliateUrl: "LIEN_COURT_AMZN_TO"
    },
    {
        id: 10,
        title: "TITRE_PRODUIT_MAISON_2",
        category: "maison",
        merchant: "Amazon",
        price: 0,
        referencePrice: 0,
        image: "LIEN_IMAGE_AMAZON",
        affiliateUrl: "LIEN_COURT_AMZN_TO"
    },
    {
        id: 11,
        title: "TITRE_PRODUIT_BEAUTE_1",
        category: "beaute",
        merchant: "Amazon",
        price: 0,
        referencePrice: 0,
        image: "LIEN_IMAGE_AMAZON",
        affiliateUrl: "LIEN_COURT_AMZN_TO"
    },
    {
        id: 12,
        title: "TITRE_PRODUIT_BEAUTE_2",
        category: "beaute",
        merchant: "Amazon",
        price: 0,
        referencePrice: 0,
        image: "LIEN_IMAGE_AMAZON",
        affiliateUrl: "LIEN_COURT_AMZN_TO"
    },
    {
        id: 13,
        title: "TITRE_PRODUIT_SPORT_1",
        category: "sport",
        merchant: "Amazon",
        price: 0,
        referencePrice: 0,
        image: "LIEN_IMAGE_AMAZON",
        affiliateUrl: "LIEN_COURT_AMZN_TO"
    },
    {
        id: 14,
        title: "TITRE_PRODUIT_SPORT_2",
        category: "sport",
        merchant: "Amazon",
        price: 0,
        referencePrice: 0,
        image: "LIEN_IMAGE_AMAZON",
        affiliateUrl: "LIEN_COURT_AMZN_TO"
    },
    {
        id: 15,
        title: "TITRE_PRODUIT_VETEMENTS_2",
        category: "vetements",
        merchant: "Amazon",
        price: 0,
        referencePrice: 0,
        image: "LIEN_IMAGE_AMAZON",
        affiliateUrl: "LIEN_COURT_AMZN_TO"
    },
    {
        id: 16,
        title: "TITRE_PRODUIT_AUTO_2",
        category: "auto",
        merchant: "Amazon",
        price: 0,
        referencePrice: 0,
        image: "LIEN_IMAGE_AMAZON",
        affiliateUrl: "LIEN_COURT_AMZN_TO"
    },
    {
        id: 17,
        title: "TITRE_PRODUIT_VOYAGES_1",
        category: "voyages",
        merchant: "Amazon",
        price: 0,
        referencePrice: 0,
        image: "LIEN_IMAGE_AMAZON",
        affiliateUrl: "LIEN_COURT_AMZN_TO"
    },
    {
        id: 18,
        title: "TITRE_PRODUIT_VOYAGES_2",
        category: "voyages",
        merchant: "Amazon",
        price: 0,
        referencePrice: 0,
        image: "LIEN_IMAGE_AMAZON",
        affiliateUrl: "LIEN_COURT_AMZN_TO"
    },
    {
        id: 19,
        title: "TITRE_PRODUIT_TECH_3",
        category: "tech",
        merchant: "Amazon",
        price: 0,
        referencePrice: 0,
        image: "LIEN_IMAGE_AMAZON",
        affiliateUrl: "LIEN_COURT_AMZN_TO"
    },
    {
        id: 20,
        title: "TITRE_PRODUIT_TECH_4",
        category: "tech",
        merchant: "Amazon",
        price: 0,
        referencePrice: 0,
        image: "LIEN_IMAGE_AMAZON",
        affiliateUrl: "LIEN_COURT_AMZN_TO"
    }
];
