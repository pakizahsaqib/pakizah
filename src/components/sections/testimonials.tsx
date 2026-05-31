"use client";

import { FadeIn } from "@/components/motion/fade-in";
import { SectionHeader } from "@/components/layout/section-header";
import { SiteContainer } from "@/components/layout/site-container";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Card, CardContent } from "@/components/ui/card";
import { testimonials } from "@/data/site";

export function Testimonials() {
  return (
    <section className="border-t border-border py-20 md:py-28">
      <SiteContainer>
        <FadeIn>
          <SectionHeader
            label="Testimonials"
            title="What collaborators say"
            align="center"
            className="mx-auto"
          />
        </FadeIn>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {testimonials.map((item, index) => (
            <FadeIn key={item.initials} delay={index * 0.1}>
              <Card className="h-full border-border bg-card">
                <CardContent className="flex h-full flex-col pt-6">
                  <p className="flex-1 text-base leading-relaxed text-muted-foreground">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                  <div className="mt-6 flex items-center gap-3">
                    <Avatar className="h-10 w-10">
                      <AvatarFallback className="bg-primary text-primary-foreground text-sm">
                        {item.initials}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="text-sm font-medium">{item.name}</p>
                      <p className="text-sm text-muted-foreground">{item.role}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </FadeIn>
          ))}
        </div>
      </SiteContainer>
    </section>
  );
}
