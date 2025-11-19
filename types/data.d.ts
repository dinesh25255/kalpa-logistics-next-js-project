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

interface Collection {
  id: string;
  title: string;
  productCount: number;
  images: string[];
  link: string;
}

interface CategoryShowcaseProps {
  title: string;
  bannerImage: string;
  bannerText: string;
  products: Array<{
    id: string;
    name: string;
    price: number;
    originalPrice?: number;
    image: string;
    vendor: string;
    rating: number;
  }>;
  categoryLink: string;
  desc?: string;
}

interface Banner {
  id: string;
  title: string;
  subtitle?: string;
  image: string;
  link: string;
  bgColor: string;
}
