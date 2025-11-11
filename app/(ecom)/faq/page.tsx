"use client";
import { motion } from "framer-motion";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Faqs } from "@/lib/constants";

const Help = () => {
  return (
    <main className="container mx-auto px-4 py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-3xl mx-auto"
      >
        <div className="flex flex-col items-center gap-2 mb-12">
          <h1 className="text-4xl font-bold">FAQ</h1>
          <p className="text-base text-muted-foreground">
            Find answers to frequently asked questions
          </p>
        </div>

        <Accordion type="single" collapsible className="space-y-4">
          {Faqs.map((faq, index) => (
            <AccordionItem key={index} value={`item-${index}`}>
              <AccordionTrigger className="text-left text-base">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent>{faq.answer}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </motion.div>
    </main>
  );
};

export default Help;
