import { PropsWithChildren } from "react";
import { Metadata } from "next";
import { mockVendor, mockCollections } from "../../../data/mockdata";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ collectionId: string }>;
}): Promise<Metadata> {
  const { collectionId } = await params;

  // In a real app, fetch collection data based on params.collectionId
  const collection =
    mockCollections.find((c) => c.id === collectionId) || mockCollections[0];

  return {
    title: `${collection.name} - ${mockVendor.name} | Kalpa Mart`,
    description: `Shop ${collection.name} collection from ${mockVendor.name}. ${collection.productCount} products available.`,
    openGraph: {
      title: `${collection.name} - ${mockVendor.name}`,
      description: `Explore ${collection.productCount} products in the ${collection.name} collection`,
      images: [collection.image],
    },
  };
}

const CollectionLayout = ({ children }: PropsWithChildren) => {
  return <>{children}</>;
};

export default CollectionLayout;
