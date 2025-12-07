import { PropsWithChildren } from "react";
import { Metadata } from "next";
import { mockVendor } from "../../data/mockdata";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;

  console.log(id);
  return {
    title: `Write a Review - ${mockVendor.name} | Kalpa Mart`,
    description: `Share your experience shopping at ${mockVendor.name}. Write a review and help other customers.`,
    alternates: {
      canonical: `http://localhost:3001/store/${id}/review`,
    },
  };
}

const ReviewLayout = ({ children }: PropsWithChildren) => {
  return <>{children}</>;
};

export default ReviewLayout;
