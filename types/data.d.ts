type ContactUsDataType = {
  email: string;
  contact: string;
  address: { street: string; country: string; city: string };
};

type AboutPageDataType = {
  about: string[];
  activeUsers: string;
  products: string;
  verifiedVendors: string;
  customers: string;
};

type FaqType = {
  question: string;
  answer: string;
}[];
