export async function apiRequest(path, signal){
  const base=(import.meta.env.VITE_API_BASE_URL||'').replace(/\/$/,'');
  const response=await fetch(base+path,{signal});
  const data=await response.json().catch(()=>null);
  if(!response.ok||!data)throw new Error(data?.error||'Service unavailable. Please try again.');
  return data;
}
export const fetchWeather=(location,signal)=>apiRequest('/api/weather/'+encodeURIComponent(location),signal);
export const findLocation=(query,signal)=>apiRequest('/api/discover/location?'+new URLSearchParams(typeof query==='string'?{q:query}:query),signal);
