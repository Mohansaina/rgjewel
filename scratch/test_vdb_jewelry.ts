export {};

async function main() {
  const apiKey = '20L6xMmSCeq5QXBtoK4KGg';
  // VDB username is required for some requests, let's test if we can get list with just API key first
  const url = `https://api.vdbapp.com/v3/jewelries?api_key=${apiKey}&page=1&records_per_page=5`;
  
  console.log("Calling VDB API URL:", url.replace(apiKey, "HIDDEN_KEY"));
  
  try {
    const res = await fetch(url, {
      headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json'
      }
    });
    
    console.log("Response status:", res.status, res.statusText);
    const json = await res.json();
    console.log("Response Keys:", Object.keys(json));
    
    // Write full response to scratch/vdb_response.json so we can inspect it
    const fs = require('fs');
    fs.writeFileSync('scratch/vdb_response.json', JSON.stringify(json, null, 2));
    console.log("Saved response to scratch/vdb_response.json");
    
    if (json.response?.body) {
      console.log("First item sample:", JSON.stringify(json.response.body[0], null, 2));
    } else {
      console.log("No response body, message:", json.response?.message || json.message || "none");
    }
  } catch (error: any) {
    console.error("Fetch Error:", error.message);
  }
}

main();
