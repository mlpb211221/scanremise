const fs = require('fs');

const OFFICIAL_FEED_URL = process.env.AFFILIATE_FEED_URL;

async function fetchAndGenerateDeals() {
    if (!OFFICIAL_FEED_URL) {
        console.log("Aucune URL de flux configurée.");
        return;
    }

    try {
        const response = await fetch(OFFICIAL_FEED_URL);
        const csvText = await response.text();
        const rawData = parseCSV(csvText);

        const verifiedDeals = rawData
            .filter(item => {
                const price = parseFloat(item.search_price);
                const oldPrice = parseFloat(item.rrp_price);
                if (!price || !oldPrice || oldPrice <= price) return false;
                
                const discount = ((oldPrice - price) / oldPrice) * 100;
                return discount >= 15 && discount <= 85; // Élimine les erreurs de saisie
            })
            .slice(0, 80) // Garde les 80 meilleures promotions
            .map((item, index) => ({
                id: index + 1,
                title: item.product_name,
                category: detectCategory(item.product_name, item.category_name || ''),
                merchant: item.merchant_name,
                price: parseFloat(item.search_price),
                referencePrice: parseFloat(item.rrp_price),
                image: item.merchant_image_url,
                affiliateUrl: item.aw_deep_link
            }));

        const fileContent = `// Généré automatiquement le ${new Date().toLocaleString('fr-FR')}\nconst DEALS_DATA = ${JSON.stringify(verifiedDeals, null, 4)};`;
        
        fs.writeFileSync('deals.js', fileContent, 'utf8');
        console.log(`Succès : ${verifiedDeals.length} bons plans mis à jour.`);

    } catch (error) {
        console.error("Erreur lors de la mise à jour :", error);
        process.exit(1);
    }
}

// Lecteur léger du format CSV officiel d'Awin
function parseCSV(text) {
    const lines = text.split('\n').filter(l => l.trim());
    if (lines.length < 2) return [];
    const headers = lines[0].split(',').map(h => h.replace(/^"|"$/g, '').trim());
    
    return lines.slice(1).map(line => {
        const values = line.match(/(".*?"|[^",\s]+)(?=\s*,|\s*$)/g) || [];
        const obj = {};
        headers.forEach((h, i) => {
            obj[h] = (values[i] || '').replace(/^"|"$/g, '').trim();
        });
        return obj;
    });
}

// Classement automatique sur tes 9 rayons
function detectCategory(title, rawCat) {
    const text = (title + ' ' + rawCat).toLowerCase();
    
    if (text.match(/ps5|xbox|nintendo|switch|manette|gaming|gamer|jeu vidéo/)) return 'gaming';
    if (text.match(/veste|pantalon|jean|robe|manteau|pull|sweat|t-shirt|chemise|basket|chaussure|sneakers|short|jupe|doudoune/)) return 'vetements';
    if (text.match(/aspirateur|cafetière|lave-linge|frigo|réfrigérateur|micro-ondes|four|robot cuisine|airfryer|électroménager/)) return 'electromenager';
    if (text.match(/parfum|crème|maquillage|shampoing|rasoir|brosse à dents|soin|beauté|santé/)) return 'beaute';
    if (text.match(/canapé|lampe|matelas|table|chaise|déco|rideau|coussin|meuble|lit/)) return 'maison';
    if (text.match(/vélo|tente|fitness|haltère|running|randonnée|camping|trottinette|ballon|sport/)) return 'sport';
    if (text.match(/perceuse|visseuse|bricolage|jardin|tondeuse|auto|voiture|pneu|outil/)) return 'auto';
    if (text.match(/hôtel|vol|séjour|voyage|billet|vacances|week-end|parc/)) return 'voyages';
    return 'tech';
}

fetchAndGenerateDeals();
