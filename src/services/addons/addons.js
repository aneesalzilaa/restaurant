
import {App_API} from '../API_URL' ; 


export const getAddons = async () => {
  try {
    const response = await App_API.get('/api/addons');
    return response.data;
  } catch (err) {
    console.error("Error fetching addons:", err);
    throw err; // لنتمكن من التعامل مع الخطأ عند الاستدعاء
  }
};