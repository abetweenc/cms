import type { Schema, Struct } from '@strapi/strapi';

export interface AboutBegan extends Struct.ComponentSchema {
  collectionName: 'components_about_begans';
  info: {
    displayName: 'Began';
  };
  attributes: {
    description: Schema.Attribute.RichText;
    title: Schema.Attribute.String;
  };
}

export interface AboutDrive extends Struct.ComponentSchema {
  collectionName: 'components_about_drives';
  info: {
    displayName: 'Drive';
  };
  attributes: {
    Cards: Schema.Attribute.Component<'shared.card', true>;
    title: Schema.Attribute.String;
  };
}

export interface AboutFounder extends Struct.ComponentSchema {
  collectionName: 'components_about_founders';
  info: {
    displayName: 'Founder';
  };
  attributes: {
    content: Schema.Attribute.RichText;
    designation: Schema.Attribute.String;
    image: Schema.Attribute.Media<'images'>;
    name: Schema.Attribute.String;
    title: Schema.Attribute.String;
  };
}

export interface AboutGrowing extends Struct.ComponentSchema {
  collectionName: 'components_about_growings';
  info: {
    displayName: 'Growing';
  };
  attributes: {
    cards: Schema.Attribute.Component<'shared.card', true>;
    title: Schema.Attribute.String;
  };
}

export interface AboutHeroSection extends Struct.ComponentSchema {
  collectionName: 'components_about_hero_sections';
  info: {
    displayName: 'Hero Section';
  };
  attributes: {
    description: Schema.Attribute.Text;
    image: Schema.Attribute.Media<'images'>;
    title: Schema.Attribute.String;
  };
}

export interface AboutMissionVision extends Struct.ComponentSchema {
  collectionName: 'components_about_mission_visions';
  info: {
    displayName: 'Mission Vision';
  };
  attributes: {
    cards: Schema.Attribute.Component<'shared.text-card', true>;
  };
}

export interface ApproachApproach extends Struct.ComponentSchema {
  collectionName: 'components_approach_approaches';
  info: {
    displayName: 'Approach';
  };
  attributes: {
    description: Schema.Attribute.Text;
    title: Schema.Attribute.String;
  };
}

export interface ApproachEnvironments extends Struct.ComponentSchema {
  collectionName: 'components_approach_environments';
  info: {
    displayName: 'Environments';
  };
  attributes: {
    cards: Schema.Attribute.Component<'shared.card', true>;
  };
}

export interface ApproachHeroSection extends Struct.ComponentSchema {
  collectionName: 'components_approach_hero_sections';
  info: {
    displayName: 'Hero Section';
  };
  attributes: {
    description: Schema.Attribute.RichText;
    image: Schema.Attribute.Media<'images'>;
    title: Schema.Attribute.String;
  };
}

export interface ApproachSupporting extends Struct.ComponentSchema {
  collectionName: 'components_approach_supportings';
  info: {
    displayName: 'Supporting';
  };
  attributes: {
    image: Schema.Attribute.Media<'images'>;
    lists: Schema.Attribute.Component<'shared.card', true>;
    title: Schema.Attribute.String;
  };
}

export interface ApproachWorking extends Struct.ComponentSchema {
  collectionName: 'components_approach_workings';
  info: {
    displayName: 'Working';
  };
  attributes: {
    cards: Schema.Attribute.Component<'shared.block', true>;
    description: Schema.Attribute.Text;
    title: Schema.Attribute.String;
  };
}

export interface ContactFaq extends Struct.ComponentSchema {
  collectionName: 'components_contact_faqs';
  info: {
    displayName: 'Faq';
  };
  attributes: {
    answer: Schema.Attribute.Text;
    question: Schema.Attribute.Text;
  };
}

export interface ContactHappens extends Struct.ComponentSchema {
  collectionName: 'components_contact_happens';
  info: {
    displayName: 'Happens';
  };
  attributes: {
    lists: Schema.Attribute.Component<'shared.block', true>;
    title: Schema.Attribute.String;
  };
}

export interface ContactQuestions extends Struct.ComponentSchema {
  collectionName: 'components_contact_questions';
  info: {
    displayName: 'Questions';
  };
  attributes: {
    cards: Schema.Attribute.Component<'contact.faq', true>;
    title: Schema.Attribute.String;
  };
}

export interface ElementsList extends Struct.ComponentSchema {
  collectionName: 'components_elements_lists';
  info: {
    displayName: 'List';
  };
  attributes: {
    text: Schema.Attribute.String;
  };
}

export interface HomepageADay extends Struct.ComponentSchema {
  collectionName: 'components_homepage_a_days';
  info: {
    displayName: 'A Day';
  };
  attributes: {
    description: Schema.Attribute.Text;
    image: Schema.Attribute.Media<'images'>;
    lists: Schema.Attribute.Component<'homepage.list', true>;
    title: Schema.Attribute.String;
  };
}

export interface HomepageCoreValues extends Struct.ComponentSchema {
  collectionName: 'components_homepage_core_values';
  info: {
    displayName: 'Core Values';
  };
  attributes: {
    cards: Schema.Attribute.Component<'shared.card', true>;
    title: Schema.Attribute.String;
  };
}

export interface HomepageFindALearning extends Struct.ComponentSchema {
  collectionName: 'components_homepage_find_a_learnings';
  info: {
    displayName: 'Find a Learning';
  };
  attributes: {
    cta: Schema.Attribute.Component<'shared.link', false>;
    title: Schema.Attribute.Text;
  };
}

export interface HomepageFlexibleCard extends Struct.ComponentSchema {
  collectionName: 'components_homepage_flexible_cards';
  info: {
    displayName: 'Flexible Card';
  };
  attributes: {
    cta: Schema.Attribute.Component<'shared.link', false>;
    days: Schema.Attribute.Text;
    lists: Schema.Attribute.Component<'elements.list', true>;
    price: Schema.Attribute.String;
    title: Schema.Attribute.String;
  };
}

export interface HomepageFlexiblePricing extends Struct.ComponentSchema {
  collectionName: 'components_homepage_flexible_pricings';
  info: {
    displayName: 'Flexible Pricing';
  };
  attributes: {
    cards: Schema.Attribute.Component<'homepage.flexible-card', true>;
    title: Schema.Attribute.String;
  };
}

export interface HomepageGapBetween extends Struct.ComponentSchema {
  collectionName: 'components_homepage_gap_betweens';
  info: {
    displayName: 'Gap Between';
  };
  attributes: {
    description: Schema.Attribute.Text;
    title: Schema.Attribute.Text;
  };
}

export interface HomepageHeroSection extends Struct.ComponentSchema {
  collectionName: 'components_homepage_hero_sections';
  info: {
    displayName: 'Hero Section';
  };
  attributes: {
    cta: Schema.Attribute.Component<'shared.cta', false>;
    description: Schema.Attribute.Text;
    image: Schema.Attribute.Media<'images'>;
    title: Schema.Attribute.Text;
  };
}

export interface HomepageHowItWorks extends Struct.ComponentSchema {
  collectionName: 'components_homepage_how_it_works';
  info: {
    displayName: 'How it works';
  };
  attributes: {
    cards: Schema.Attribute.Component<'shared.card', true>;
    title: Schema.Attribute.String;
  };
}

export interface HomepageLearningSpaces extends Struct.ComponentSchema {
  collectionName: 'components_homepage_learning_spaces';
  info: {
    displayName: 'Learning Spaces';
  };
  attributes: {
    cards: Schema.Attribute.Component<'shared.card', true>;
  };
}

export interface HomepageList extends Struct.ComponentSchema {
  collectionName: 'components_homepage_lists';
  info: {
    displayName: 'List';
  };
  attributes: {
    description: Schema.Attribute.Text;
    time: Schema.Attribute.String;
    title: Schema.Attribute.String;
  };
}

export interface HomepageQuote extends Struct.ComponentSchema {
  collectionName: 'components_homepage_quotes';
  info: {
    displayName: 'Quote';
  };
  attributes: {
    address: Schema.Attribute.String;
    name: Schema.Attribute.String;
    quote: Schema.Attribute.Text;
  };
}

export interface HomepageWelcomingLearning extends Struct.ComponentSchema {
  collectionName: 'components_homepage_welcoming_learnings';
  info: {
    displayName: 'Welcoming Learning';
  };
  attributes: {
    cards: Schema.Attribute.Component<'shared.card', true>;
  };
}

export interface LayoutContactCard extends Struct.ComponentSchema {
  collectionName: 'components_layout_contact_cards';
  info: {
    displayName: 'Contact Card';
  };
  attributes: {
    icon: Schema.Attribute.Media<'images'>;
    info: Schema.Attribute.Text;
  };
}

export interface LayoutFooter extends Struct.ComponentSchema {
  collectionName: 'components_layout_footers';
  info: {
    displayName: 'Footer';
  };
  attributes: {
    community: Schema.Attribute.Component<'shared.link', true>;
    contact: Schema.Attribute.Component<'layout.contact-card', true>;
    description: Schema.Attribute.Text;
    logo: Schema.Attribute.Media<'images'>;
    platform: Schema.Attribute.Component<'shared.link', true>;
    rights: Schema.Attribute.Text;
  };
}

export interface LayoutHeader extends Struct.ComponentSchema {
  collectionName: 'components_layout_headers';
  info: {
    displayName: 'Header';
  };
  attributes: {
    cta: Schema.Attribute.Component<'shared.cta', false>;
    links: Schema.Attribute.Component<'shared.link', true>;
    logo: Schema.Attribute.Media<'images'>;
  };
}

export interface SharedBlock extends Struct.ComponentSchema {
  collectionName: 'components_shared_blocks';
  info: {
    displayName: 'block';
  };
  attributes: {
    text: Schema.Attribute.String;
  };
}

export interface SharedCard extends Struct.ComponentSchema {
  collectionName: 'components_shared_cards';
  info: {
    displayName: 'Card';
  };
  attributes: {
    count: Schema.Attribute.String;
    description: Schema.Attribute.Text;
    icon: Schema.Attribute.Media<'images'>;
    title: Schema.Attribute.String;
  };
}

export interface SharedCommonCta extends Struct.ComponentSchema {
  collectionName: 'components_shared_common_ctas';
  info: {
    displayName: 'Common Cta';
  };
  attributes: {
    cta: Schema.Attribute.Component<'shared.link', false>;
    description: Schema.Attribute.Text;
    title: Schema.Attribute.String;
  };
}

export interface SharedCta extends Struct.ComponentSchema {
  collectionName: 'components_shared_ctas';
  info: {
    displayName: 'CTA';
  };
  attributes: {
    href: Schema.Attribute.String;
    text: Schema.Attribute.String;
  };
}

export interface SharedLink extends Struct.ComponentSchema {
  collectionName: 'components_shared_links';
  info: {
    displayName: 'Link';
  };
  attributes: {
    href: Schema.Attribute.String;
    text: Schema.Attribute.String;
  };
}

export interface SharedTextCard extends Struct.ComponentSchema {
  collectionName: 'components_shared_text_cards';
  info: {
    displayName: 'Text Card';
  };
  attributes: {
    description: Schema.Attribute.Text;
    title: Schema.Attribute.String;
  };
}

export interface WorksCurriculum extends Struct.ComponentSchema {
  collectionName: 'components_works_curricula';
  info: {
    displayName: 'Curriculum';
  };
  attributes: {
    cards: Schema.Attribute.Component<'shared.card', true>;
    title: Schema.Attribute.String;
  };
}

export interface WorksFuture extends Struct.ComponentSchema {
  collectionName: 'components_works_futures';
  info: {
    displayName: 'Future';
  };
  attributes: {
    cards: Schema.Attribute.Component<'shared.card', true>;
    description: Schema.Attribute.Text;
    title: Schema.Attribute.String;
  };
}

export interface WorksHow extends Struct.ComponentSchema {
  collectionName: 'components_works_hows';
  info: {
    displayName: 'How';
  };
  attributes: {
    description: Schema.Attribute.Text;
    title: Schema.Attribute.String;
  };
}

export interface WorksJourney extends Struct.ComponentSchema {
  collectionName: 'components_works_journeys';
  info: {
    displayName: 'Journey';
  };
  attributes: {
    cards: Schema.Attribute.Component<'works.journey-card', true>;
    title: Schema.Attribute.String;
  };
}

export interface WorksJourneyCard extends Struct.ComponentSchema {
  collectionName: 'components_works_journey_cards';
  info: {
    displayName: 'Journey Card';
  };
  attributes: {
    count: Schema.Attribute.String;
    description: Schema.Attribute.Text;
    image: Schema.Attribute.Media<'images'>;
    lists: Schema.Attribute.Component<'shared.block', true>;
    title: Schema.Attribute.String;
  };
}

export interface WorksPortal extends Struct.ComponentSchema {
  collectionName: 'components_works_portals';
  info: {
    displayName: 'Portal';
  };
  attributes: {
    description: Schema.Attribute.Text;
    tag: Schema.Attribute.String;
    title: Schema.Attribute.String;
  };
}

export interface WorksSafe extends Struct.ComponentSchema {
  collectionName: 'components_works_safes';
  info: {
    displayName: 'Safe';
  };
  attributes: {
    cards: Schema.Attribute.Component<'shared.card', true>;
    title: Schema.Attribute.String;
  };
}

declare module '@strapi/strapi' {
  export module Public {
    export interface ComponentSchemas {
      'about.began': AboutBegan;
      'about.drive': AboutDrive;
      'about.founder': AboutFounder;
      'about.growing': AboutGrowing;
      'about.hero-section': AboutHeroSection;
      'about.mission-vision': AboutMissionVision;
      'approach.approach': ApproachApproach;
      'approach.environments': ApproachEnvironments;
      'approach.hero-section': ApproachHeroSection;
      'approach.supporting': ApproachSupporting;
      'approach.working': ApproachWorking;
      'contact.faq': ContactFaq;
      'contact.happens': ContactHappens;
      'contact.questions': ContactQuestions;
      'elements.list': ElementsList;
      'homepage.a-day': HomepageADay;
      'homepage.core-values': HomepageCoreValues;
      'homepage.find-a-learning': HomepageFindALearning;
      'homepage.flexible-card': HomepageFlexibleCard;
      'homepage.flexible-pricing': HomepageFlexiblePricing;
      'homepage.gap-between': HomepageGapBetween;
      'homepage.hero-section': HomepageHeroSection;
      'homepage.how-it-works': HomepageHowItWorks;
      'homepage.learning-spaces': HomepageLearningSpaces;
      'homepage.list': HomepageList;
      'homepage.quote': HomepageQuote;
      'homepage.welcoming-learning': HomepageWelcomingLearning;
      'layout.contact-card': LayoutContactCard;
      'layout.footer': LayoutFooter;
      'layout.header': LayoutHeader;
      'shared.block': SharedBlock;
      'shared.card': SharedCard;
      'shared.common-cta': SharedCommonCta;
      'shared.cta': SharedCta;
      'shared.link': SharedLink;
      'shared.text-card': SharedTextCard;
      'works.curriculum': WorksCurriculum;
      'works.future': WorksFuture;
      'works.how': WorksHow;
      'works.journey': WorksJourney;
      'works.journey-card': WorksJourneyCard;
      'works.portal': WorksPortal;
      'works.safe': WorksSafe;
    }
  }
}
