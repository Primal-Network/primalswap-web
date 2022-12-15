import { Language } from "../LangSelector/types";
import { FooterLinkType } from "./types";
import { FacebookIcon, TwitterIcon, TelegramIcon, InstagramIcon, YoutubeIcon, DiscordIcon } from "../Svg";

export const footerLinks: FooterLinkType[] = [
  {
    label: "About",
    items: [
      {
        label: "Contact",
        href: "https://docs.prmscan.org/contact-us",
      },
      {
        label: "Blog",
        href: "https://medium.com/",
      },
      {
        label: "Community",
        href: "https://docs.prmscan.org/contact-us/telegram",
      },
      {
        label: "PRX",
        href: "https://docs.prmscan.org/tokenomics/prx",
      },
      {
        label: "—",
      },
      {
        label: "Online Store",
        href: "https://prx.creator-spring.com/",
        isHighlighted: true,
      },
    ],
  },
  {
    label: "Help",
    items: [
      {
        label: "Customer",
        href: "Support https://docs.prmscan.org/contact-us/customer-support",
      },
      {
        label: "Troubleshooting",
        href: "https://docs.prmscan.org/help/troubleshooting",
      },
      {
        label: "Guides",
        href: "https://docs.prmscan.org/get-started",
      },
    ],
  },
  {
    label: "Developers",
    items: [
      {
        label: "Github",
        href: "https://github.com/FuseGoldDevelopers",
      },
      {
        label: "Documentation",
        href: "https://docs.prmscan.org",
      },
      {
        label: "Bug Bounty",
        href: "https://app.gitbook.com/@prx-1/s/prx/code/bug-bounty",
      },
      {
        label: "Audits",
        href: "https://docs.prmscan.org/help/faq#is-prx-safe-has-prx-been-audited",
      },
      {
        label: "Careers",
        href: "https://docs.prmscan.org/hiring/become-a-chef",
      },
    ],
  },
];

export const socials = [
  {
    label: "Facebook",
    icon: FacebookIcon,
    href: "https://www.facebook.com/primalnetworkofficial/"
  },
  {
    label: "Twitter",
    icon: TwitterIcon,
    href: "https://twitter.com/PRMCoin",
  },
  {
    label: "Telegram",
    icon: TelegramIcon,
    href: "https://t.me/OfficialPRM",
  },
  {
    label: "Instagram",
    icon: InstagramIcon,
    href: "https://www.instagram.com/primalnetworkofficial/",
  },
  {
    label: "Youtube",
    icon: YoutubeIcon,
    href: "https://youtube.com/channel/UCJfs1Yhxe9A1Q9KNMEUBopQ/",
  }
];

export const langs: Language[] = [...Array(20)].map((_, i) => ({
  code: `en${i}`,
  language: `English${i}`,
  locale: `Locale${i}`,
}));
