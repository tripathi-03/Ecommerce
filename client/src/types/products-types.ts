export type Product = {
  id: number; // Updated to match the API response
  title: string;
  price: number;
  description: string;
  image: string;
  rating: {
    rate: number;
    count: number;
  };
};
export type shippingInfo = {
  address: string;
  city: string;
  country: string;
  pinCode: string;
  state: string;
};

export type CartItem = {
  id: number; // Updated to match the API response
  title: string;
  price: number;
  image: string;
  quantity: number;
  stock: number;
};
