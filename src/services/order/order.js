import { App_API } from '../API_URL';

export const Apporder = async (orderData) => {
  try {
    const token = localStorage.getItem("token"); // جلب التوكين
    if (!token) throw new Error("Please login first");

    const response = await App_API.post("/api/orders", orderData, {
      headers: {
        Authorization: `Bearer ${token}` // إرسال التوكين في الهيدر
      }
    });

    return response.data;
  } catch (error) {
    console.error("Error creating order:", error);
    throw error;
  }
};
