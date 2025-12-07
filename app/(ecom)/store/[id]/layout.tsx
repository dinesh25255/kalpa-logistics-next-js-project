import { PropsWithChildren } from "react";
import { Metadata } from "next";
import { mockVendor } from "../data/mockdata";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  // Await params before accessing properties
  const { id } = await params;

  // In a real app, fetch vendor data based on params.id
  // For now, we'll use the mock data

  return {
    title: `${mockVendor.name} - Store | Kalpa Mart`,
    description: `Shop authentic products from ${
      mockVendor.name
    }. ${mockVendor.description.slice(0, 150)}...`,
    openGraph: {
      title: `${mockVendor.name} - Kalpa Mart`,
      description: mockVendor.description.slice(0, 200),
      images: [mockVendor.banner],
      type: "website",
    },
    alternates: {
      canonical: `http://localhost:3001/store/${id}`,
    },
  };
}

const StoreLayout = ({ children }: PropsWithChildren) => {
  return <>{children}</>;
};

export default StoreLayout;
