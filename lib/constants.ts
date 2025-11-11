/**
 * All the static information of the page will be populate from constant file
 * If some one have to change static information (simply change from here)
 */

const ContactUsData: ContactUsDataType = {
  email: "support@kalpamart.com",
  contact: "+977 980-1234567",
  address: { street: "New Baneshowr", country: "Nepal", city: "Kathmandu" },
};

const AboutPageData: AboutPageDataType = {
  about: [
    "Kalpamart is Nepal's leading social e-commerce platform, connecting local vendors with customers across the country. We're revolutionizing online shopping by combining traditional e-commerce with social media features like stories and live selling.",
    "Founded in 2024, our mission is to empower Nepali entrepreneurs and provide customers with authentic, quality products from trusted local sellers. We believe in building a community-driven marketplace that celebrates Nepali craftsmanship and innovation.",
  ],
  activeUsers: "50K+",
  products: "10K+",
  verifiedVendors: "500+",
  customers: "25K+",
};

const Faqs: FaqType = [
  {
    question: "How do I place an order?",
    answer:
      "Browse products, add items to cart, proceed to checkout, and complete payment.",
  },
  {
    question: "What payment methods do you accept?",
    answer: "We accept eSewa, Khalti, and cash on delivery for select areas.",
  },
  {
    question: "How long does shipping take?",
    answer:
      "Delivery typically takes 2-5 business days within Kathmandu Valley and 5-10 days outside the valley.",
  },
  {
    question: "Can I return or exchange items?",
    answer:
      "Yes, you can return or exchange items within 7 days of delivery if unused and in original packaging.",
  },
  {
    question: "How do I become a vendor?",
    answer:
      'Visit our "Sell on Kalpamart" page and fill out the vendor application form.',
  },
];
export { ContactUsData, AboutPageData, Faqs };
