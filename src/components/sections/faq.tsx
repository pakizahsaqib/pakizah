"use client";

import { FadeIn } from "@/components/motion/fade-in";
import { SectionHeader } from "@/components/layout/section-header";
import { SiteContainer } from "@/components/layout/site-container";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { faqItems } from "@/data/site";

export function FAQ() {
  return (
    <section id="faq" className="border-t border-border bg-muted/30 py-20 md:py-28">
      <SiteContainer>
        <div className="mx-auto max-w-3xl">
        <FadeIn>
          <SectionHeader
            label="FAQs"
            title="Frequently asked questions"
            description="Key information about my work, experience, and how I build production software. Can't find what you need? Reach out directly."
            align="center"
            className="mx-auto"
          />
        </FadeIn>

        <FadeIn delay={0.1} className="mt-10">
          <Accordion type="single" collapsible className="w-full">
            {faqItems.map((item) => (
              <AccordionItem key={item.question} value={item.question}>
                <AccordionTrigger className="text-left text-base hover:no-underline">
                  {item.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  {item.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </FadeIn>
        </div>
      </SiteContainer>
    </section>
  );
}
