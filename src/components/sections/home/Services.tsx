'use client';

import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { ArrowRight, CheckCircle2, Star, Code2, Palette, BarChart3, Shield } from 'lucide-react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_SERVICES_LIST_DESCRIPTIONS = {
  badge: 'Creative Services',
  mainTitle: 'Design Solutions That',
  mainTitleHighlight: 'Elevate Your Brand',
  mainDescription:
    'Comprehensive creative services crafted to transform your vision into compelling brand experiences that resonate with your audience',
  service1Title: 'Brand Identity & Logo Design',
  service1Description: "Distinctive visual identities that capture your brand's essence",
  service1LongDescription:
    'We craft memorable brand identities that tell your story and connect with your audience. From logo design to complete visual systems, we create cohesive brand experiences that stand out in the marketplace.',
  service1Badge: 'Most Popular',
  service1Pricing: 'Starting at $8,000',
  service1Timeline: '4-6 weeks',
  service1CTA: 'Start Your Brand Journey',
  service1CTAHref: '/contact',
  service2Title: 'Website & Digital Product Design',
  service2Description: 'Beautiful, functional websites that convert visitors into customers',
  service2LongDescription:
    'We design and develop stunning websites and digital products that not only look amazing but perform exceptionally. Our approach combines aesthetic excellence with user experience optimization.',
  service2Pricing: 'Starting at $12,000',
  service2Timeline: '6-10 weeks',
  service2CTA: 'Explore Web Design',
  service2CTAHref: '/contact',
  service3Title: 'Packaging & Print Design',
  service3Description: 'Tactile brand experiences that make lasting impressions',
  service3LongDescription:
    'From product packaging to marketing collateral, we create print designs that extend your brand into the physical world. Every touchpoint is an opportunity to reinforce your brand story.',
  service3Pricing: 'Starting at $5,000',
  service3Timeline: '3-5 weeks',
  service3CTA: 'Design Your Package',
  service3CTAHref: '/contact',
  service4Title: 'Art Direction & Creative Strategy',
  service4Description: 'Strategic creative vision that guides all your brand communications',
  service4LongDescription:
    'We provide comprehensive art direction and creative strategy to ensure consistency across all your brand touchpoints. From photoshoots to campaign concepts, we elevate your creative output.',
  service4Badge: 'Premium',
  service4Pricing: 'Custom retainer packages',
  service4Timeline: 'Ongoing partnership',
  service4CTA: 'Discuss Strategy',
  service4CTAHref: '/contact',
  bottomTitle: 'Ready to Transform Your Brand?',
  bottomDescription:
    "Every great brand starts with a conversation. Let's explore how we can bring your vision to life with bold, creative design solutions.",
  bottomCTA: 'Start Your Project',
  bottomCTAHref: '/contact',
} as const;

type ServicesListDescriptionsProps = Partial<typeof DEFAULT_SERVICES_LIST_DESCRIPTIONS>;

export default function Services(props: ServicesListDescriptionsProps) {
  const config = { ...DEFAULT_SERVICES_LIST_DESCRIPTIONS, ...props };
  const navigate = useSmartNavigation();

  const services = [
    {
      id: 'strategy-consulting',
      title: config.service1Title,
      description: config.service1Description,
      longDescription: config.service1LongDescription,
      icon: BarChart3,
      benefits: [
        'Market analysis and competitive positioning',
        'Business model innovation',
        'Digital transformation roadmap',
        'Performance optimization',
      ],
      pricing: config.service1Pricing,
      timeline: config.service1Timeline,
      featured: true,
      badge: config.service1Badge,
      cta: config.service1CTA,
      ctaHref: config.service1CTAHref,
    },
    {
      id: 'custom-development',
      title: config.service2Title,
      description: config.service2Description,
      longDescription: config.service2LongDescription,
      icon: Code2,
      benefits: [
        'Full-stack development expertise',
        'Agile methodology',
        'Cloud-native architecture',
        'Continuous integration/deployment',
      ],
      pricing: config.service2Pricing,
      timeline: config.service2Timeline,
      featured: false,
      badge: null,
      cta: config.service2CTA,
      ctaHref: config.service2CTAHref,
    },
    {
      id: 'ux-research',
      title: config.service3Title,
      description: config.service3Description,
      longDescription: config.service3LongDescription,
      icon: Palette,
      benefits: [
        'User research and persona development',
        'Information architecture',
        'Wireframing and prototyping',
        'Usability testing',
      ],
      pricing: config.service3Pricing,
      timeline: config.service3Timeline,
      featured: false,
      badge: null,
      cta: config.service3CTA,
      ctaHref: config.service3CTAHref,
    },
    {
      id: 'security-audit',
      title: config.service4Title,
      description: config.service4Description,
      longDescription: config.service4LongDescription,
      icon: Shield,
      benefits: [
        'Vulnerability assessment',
        'Penetration testing',
        'Compliance certification support',
        'Security training for teams',
      ],
      pricing: config.service4Pricing,
      timeline: config.service4Timeline,
      featured: false,
      badge: config.service4Badge,
      cta: config.service4CTA,
      ctaHref: config.service4CTAHref,
    },
  ];

  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <Badge variant="outline" className="mb-4 px-4 py-2">
            <span data-editable="badge">{config.badge}</span>
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            <span data-editable="mainTitle">{config.mainTitle}</span>
            <span className="block bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
              <span data-editable="mainTitleHighlight">{config.mainTitleHighlight}</span>
            </span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            <span data-editable="mainDescription">{config.mainDescription}</span>
          </p>
        </div>

        {/* Services List */}
        <div className="space-y-8">
          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <div key={service.id}>
                <div
                  className={`
                  group relative overflow-hidden rounded-2xl
                  ${
                    service.featured
                      ? 'border-2 border-primary/20 bg-gradient-to-r from-primary/5 to-transparent p-8'
                      : 'border border-border/50 p-8 hover:border-primary/20 transition-colors duration-300'
                  }
                `}
                >
                  {/* Service Content */}
                  <div className="flex flex-col lg:flex-row lg:items-start gap-6">
                    {/* Icon */}
                    <div className="flex-shrink-0">
                      <div
                        className={`
                        size-14 rounded-xl flex items-center justify-center
                        ${
                          service.featured
                            ? 'bg-primary text-primary-foreground'
                            : 'bg-primary/10 text-primary'
                        }
                      `}
                      >
                        <Icon className="size-7" />
                      </div>
                    </div>

                    {/* Main Content */}
                    <div className="flex-grow space-y-4">
                      {/* Title and Badges */}
                      <div className="flex flex-wrap items-center gap-3">
                        <h3 className="text-2xl font-semibold">
                          <span data-editable={`service${index + 1}Title`}>{service.title}</span>
                        </h3>
                        {service.badge && (
                          <Badge variant={service.featured ? 'default' : 'secondary'}>
                            <span data-editable={`service${index + 1}Badge`}>{service.badge}</span>
                          </Badge>
                        )}
                        {service.featured && (
                          <div className="flex items-center gap-0.5">
                            {[...Array(5)].map((_, i) => (
                              <Star key={i} className="size-4 fill-yellow-500 text-yellow-500" />
                            ))}
                          </div>
                        )}
                      </div>

                      {/* Descriptions */}
                      <p className="text-lg text-muted-foreground">
                        <span data-editable={`service${index + 1}Description`}>
                          {service.description}
                        </span>
                      </p>

                      {service.longDescription && (
                        <p className="text-muted-foreground">
                          <span data-editable={`service${index + 1}LongDescription`}>
                            {service.longDescription}
                          </span>
                        </p>
                      )}

                      {/* Benefits Grid */}
                      <div className="grid sm:grid-cols-2 gap-3 pt-2">
                        {service.benefits.map((benefit, idx) => (
                          <div key={idx} className="flex items-start gap-2">
                            <CheckCircle2 className="size-5 text-primary mt-0.5 flex-shrink-0" />
                            <span className="text-sm text-muted-foreground">{benefit}</span>
                          </div>
                        ))}
                      </div>

                      {/* Pricing and Timeline */}
                      <div className="flex flex-wrap gap-6 pt-4">
                        {service.pricing && (
                          <div className="flex items-center gap-2">
                            <span className="text-sm text-muted-foreground">Pricing:</span>
                            <span className="text-sm font-semibold">
                              <span data-editable={`service${index + 1}Pricing`}>
                                {service.pricing}
                              </span>
                            </span>
                          </div>
                        )}
                        {service.timeline && (
                          <div className="flex items-center gap-2">
                            <span className="text-sm text-muted-foreground">Timeline:</span>
                            <span className="text-sm font-semibold">
                              <span data-editable={`service${index + 1}Timeline`}>
                                {service.timeline}
                              </span>
                            </span>
                          </div>
                        )}
                      </div>

                      {/* CTA Button */}
                      <div className="pt-4">
                        <Button
                          variant={service.featured ? 'default' : 'outline'}
                          className="group/btn"
                          onClick={() => navigate(service.ctaHref)}
                          data-editable-href={`service${index + 1}CTAHref`}
                          data-href={service.ctaHref}
                        >
                          <span data-editable={`service${index + 1}CTA`}>{service.cta}</span>
                          <ArrowRight className="ml-2 size-4 transition-transform group-hover/btn:translate-x-1" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Separator between items */}
                {index < services.length - 1 && <Separator className="my-8" />}
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 p-8 rounded-2xl bg-muted/50 text-center">
          <h3 className="text-2xl font-semibold mb-3">
            <span data-editable="bottomTitle">{config.bottomTitle}</span>
          </h3>
          <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
            <span data-editable="bottomDescription">{config.bottomDescription}</span>
          </p>
          <Button
            size="lg"
            onClick={() => navigate(config.bottomCTAHref)}
            data-editable-href="bottomCTAHref"
            data-href={config.bottomCTAHref}
          >
            <span data-editable="bottomCTA">{config.bottomCTA}</span>
            <ArrowRight className="ml-2 size-4" />
          </Button>
        </div>
      </div>
    </section>
  );
}
