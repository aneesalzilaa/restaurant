import {App_API} from '../API_URL';

export const getProducts = async () => {
  try {
    const response = await App_API.get("/api/products"); 
    return response.data;
  } catch (error) {
    console.error("Error fetching products:", error);
    throw error;
  }
};

export const postProduct = async (productData) => {
  try {
    const response = await App_API.post("/api/products", productData);
    return response.data;
  } catch (error) {
    console.error("Error creating product:", error);
    throw error;
  }
};

export const getProductById = async (id) => {
  try {
    const response = await App_API.get("/api/products"); 
    const product = response.data.find(p => p.id === id); // 👈 id عندك نصي
    return product || null;
  } catch (error) {
    console.error("Error fetching product by id:", error);
    throw error;
  }
};
