const API_BASE=(import.meta.env.VITE_MOCK_API_URL||"").replace(/\/$/,"");

export async function getDemoResource(path,{signal}={}) {
  const endpoint=path.startsWith("/")?path:`/${path}`;
  const response=await fetch(`${API_BASE}${endpoint}`,{
    method:"GET",
    headers:{Accept:"application/json"},
    credentials:"omit",
    cache:"no-store",
    signal
  });
  let payload;
  try{payload=await response.json();}
  catch{throw new Error("The demonstration API returned an unreadable response.");}
  if(payload?.isDemo!==true||!payload?.source||!payload?.lastUpdated){
    throw new Error("The API response is missing required demonstration provenance.");
  }
  if(!response.ok){
    const message=payload?.error?.message||`Mock API request failed with status ${response.status}.`;
    const error=new Error(message);
    error.status=response.status;
    throw error;
  }
  return payload;
}
