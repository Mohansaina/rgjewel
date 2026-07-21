process.env.NODE_TLS_REJECT_UNAUTHORIZED = '0';

export {};

async function main() {
  const apiKey = '20L6xMmSCeq5QXBtoK4KGg';
  const url = `https://api.vdbapp.com/v3/jewelries?api_key=${apiKey}&page=1&records_per_page=100`;
  try {
    const res = await fetch(url);
    const json: any = await res.json();
    const subcats = new Set();
    const categories = new Set();
    
    for (const item of json.response?.body || []) {
      if (item.jewelry_category) categories.add(item.jewelry_category);
      if (item.jewelry_subcategory) subcats.add(item.jewelry_subcategory);
    }
    
    console.log("Categories found:", Array.from(categories));
    console.log("Subcategories found:", Array.from(subcats));
  } catch (err: any) {
    console.error(err);
  }
}

main();
