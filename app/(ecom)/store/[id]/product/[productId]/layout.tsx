import { PropsWithChildren } from "react";
import { Metadata } from "next";
import { mockVendor, mockProducts } from "../../../data/mockdata";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string; productId: string }>;
}): Promise<Metadata> {
  // Await params before accessing properties
  const { productId } = await params;

  // In a real app, fetch product data based on params.productId
  const product =
    mockProducts.find((p) => p.id === productId) || mockProducts[0];

  return {
    title: `${product.name} - Kalpa Mart`,
    description: `Buy ${product.name} from ${
      mockVendor.name
    }. Rs. ${product.price.toLocaleString()}`,
    openGraph: {
      title: product.name,
      description: `${product.name} - Rs. ${product.price.toLocaleString()}`,
      images: [product.image],
    },
  };
}

const ProductLayout = ({ children }: PropsWithChildren) => {
  return <>{children}</>;
};

export default ProductLayout;
