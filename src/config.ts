export interface SiteConfig {
  title: string;
  description: string;
  author: {
    name: string;
    bio: string;
    avatar?: string;
  };
  social: {
    github?: string;
    twitter?: string;
    instagram?: string;
    linkedin?: string;
    email?: string;
  };
  siteUrl: string;
}

export const config: SiteConfig = {
  title: "Miglena Terry",
  description: "Positive psychology and the psychology of being human.",
  author: {
    name: "Miglena Terry",
    bio: "Exploring psychology, human nature, wellbeing and what it means to live a meaningful life.",
    avatar: "/images/Face.png"
  },
  social: {},
  siteUrl: "https://volks-typo-4mo.pages.dev"
};

export const SITE_TITLE = config.title;
export const SITE_DESCRIPTION = config.description;
