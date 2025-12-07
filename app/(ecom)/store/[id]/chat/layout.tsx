import { PropsWithChildren } from "react";
import { Metadata } from "next";
import { mockVendor } from "../../data/mockdata";

export async function generateMetadata({
  params,
}: {
  params: { id: string };
}): Promise<Metadata> {
  return {
    title: `Chat with ${mockVendor.name} | Kalpa Mart`,
    description: `Send a message to ${mockVendor.name}. Get instant responses and support.`,
  };
}

const ChatLayout = ({ children }: PropsWithChildren) => {
  return <>{children}</>;
};

export default ChatLayout;
