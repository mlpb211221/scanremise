const fs = require('fs');
const zlib = require('zlib');

const OFFICIAL_FEED_URL = process.env.AFFILIATE_FEED_URL;

async function fetchAndGenerateDeals() {
    if (!OFFICIAL_FEED_URL) {
        console.log("Aucune URL de flux configurée.");
        return;
    }

    try {
        const response = await fetch(OFFICIAL_FEED_URL);
        const arrayBuffer = await response.arrayBuffer();
        let buffer = Buffer.from(arrayBuffer);

        // Décompression automatique du gzip d'Awin
        if (OFFICIAL_FEED_URL.includes('gzip') || (buffer[0] === 0x1f && buffer[1] === 0x8b)) {
            buffer = zlib.gunzipSync(buffer);
        }

        const csvText = buffer.toString('utf8');
        const rawData = parseCSV(csvText);

        const awinDeals = rawData
            .filter(item => {
                const price = parseFloat(item.search_price);
                const oldPrice = parseFloat(item.rrp_price);
                if (!price || !oldPrice || oldPrice <= price) return false;
                
                const discount = ((oldPrice - price) / oldPrice) * 100;
                return discount >= 10 && discount <= 85;
            })
            .slice(0, 80)
            .map((item, index) => ({
                id: 1000 + index, // Commence à 1000 pour ne pas écraser tes produits Amazon
                title: item.product_name,
                category: detectCategory(item.product_name, item.category_name || ''),
                merchant: item.merchant_name,
                price: parseFloat(item.search_price),
                referencePrice: parseFloat(item.rrp_price),
                image: item.merchant_image_url,
                affiliateUrl: item.aw_deep_link
            }));

        // Conserve tes produits Amazon manuels existants dans deals.js
        let manualDeals = [];
        if (fs.existsSync('deals.js')) {
            const existingContent = fs.readFileSync('deals.js', 'utf8');
            const match = existingContent.match(/const DEALS_DATA = (\[[\s\S]*?\]);/);
            if (match) {
                try {
                    const parsed = eval(match[1]);
                    manualDeals = parsed.filter(d => d.merchant === 'Amazon');
                } catch (e) {}
            }
        }

        const allDeals = [...manualDeals, ...awinDeals];
        const fileContent = `// Généré automatiquement le ${new Date().toLocaleString('fr-FR')}\nconst DEALS_DATA = ${JSON.stringify(allDeals, null, 4)};`;
        
        fs.writeFileSync('deals.js', fileContent, 'utf8');
        console.log(`Succès : ${manualDeals.length} produits Amazon conservés + ${awinDeals.length} offres Awin ajoutées.`);

    } catch (error) {
        console.error("Erreur lors de la mise à jour :", error);
        process.exit(1);
    }
}

function parseCSV(text) {
    const lines = text.split('\n').filter(l => l.trim());
    if (lines.length < 2) return [];
    const headers = lines[0].split(',').map(h => h.replace(/^"|"$/g, '').trim());
    
    return lines.slice(1).map(line => {
        const values = line.match(/(".*?"|[^",]+)(?=\s*,|\s*$)/g) || [];
        const obj = {};
        headers.forEach((h, i) => {
            obj[h] = (values[i] || '').replace(/^"|"$/g, '').trim();
        });
        return obj;
    });
}

function detectCategory(title, rawCat) {
    const text = (title + ' ' + rawCat).toLowerCase();
    
    if (text.match(/ps5|xbox|nintendo|switch|manette|gaming|gamer|jeu vidéo/)) return 'gaming';
    if (text.match(/veste|pantalon|jean|robe|manteau|pull|sweat|t-shirt|chemise|basket|chaussure|sneakers|short|jupe|doudoune|boxer/)) return 'vetements';
    if (text.match(/aspirateur|cafetière|lave-linge|frigo|réfrigérateur|micro-ondes|four|robot cuisine|airfryer|électroménager/)) return 'electromenager';
    if (text.match(/parfum|crème|maquillage|shampoing|rasoir|brosse à dents|soin|beauté|santé|huile|savon|bio/)) return 'beaute';
    if (text.match(/canapé|lampe|matelas|table|chaise|déco|rideau|coussin|meuble|lit|bougie|encens/)) return 'maison';
    if (text.match(/vélo|tente|fitness|haltère|running|randonnée|camping|trottinette|ballon|sport/)) return 'sport';
    if (text.match(/perceuse|visseuse|bricolage|jardin|tondeuse|auto|voiture|pneu|outil/)) return 'auto';
    if (text.match(/hôtel|vol|séjour|voyage|billet|vacances|week-end|parc/)) return 'voyages';
    return 'tech';
}

fetchAndGenerateDeals();
