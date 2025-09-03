import {App_API} from '../API_URL' ; 

export const getCategory = async () => {
  try {
    const response = await App_API.get("/api/categories"); 
    return response.data;
  } catch (error) {
    console.error("Error fetching categories:", error);
    throw error;
  }
};

export const getCategoryProducts = async (categoryId) => {
  try {
    const response = await App_API.get("/api/products");
    const products = response.data; 
    return products.filter(p => p.categoryId === categoryId);
  } catch (error) {
    console.error("Error fetching products:", error);
    return [];
  }
};

