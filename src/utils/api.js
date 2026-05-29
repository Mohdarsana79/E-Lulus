export const GAS_URL = "https://script.google.com/macros/s/AKfycbyRfArj8K4W0_islXZAw1_338ZF9Y5JrPQmDiLbmVg0g5f13eAxJSWtexfA-h03nSH7/exec";

export const fetchApi = async (action, payload = {}) => {

  try {
    const url = new URL(GAS_URL);
    url.searchParams.append('action', action);
    url.searchParams.append('t', new Date().getTime()); // Prevent caching
    
    // Append standard payload parameters
    if (payload.nisn) url.searchParams.append('nisn', payload.nisn);
    if (payload.password) url.searchParams.append('password', payload.password);
    
    // Append data payload as JSON string if exists
    if (payload.data) url.searchParams.append('data', JSON.stringify(payload.data));
    
    const response = await fetch(url);
    return await response.json();
  } catch (err) {
    console.error("API Error:", err);
    return { success: false, message: "Terjadi kesalahan jaringan atau CORS." };
  }
};


