import { FooterLinkType } from '@prx/uikit'
import { ContextApi } from 'contexts/Localization/types'

export const footerLinks: (t: ContextApi['t']) => FooterLinkType[] = (t) => [
  {
    label: t('About'),
    items: [
      {
        label: t('Contact'),
        href: 'https://docs.prmscan.org/contact-us',
        isHighlighted: true,
      },
      {
        label: t('Brand'),
        href: 'https://docs.prmscan.org/brand',
      },
      {
        label: t('Blog'),
        href: 'https://medium.com/',
      },
      {
        label: t('Community'),
        href: 'https://docs.prmscan.org/contact-us/telegram',
      },
      {
        label: t('Litepaper'),
        href: 'https://v2litepaper.prmscan.org/',
      },
      {
        label: '—',
      },
      {
        label: t('Online Store'),
        href: 'https://prx.creator-spring.com/',
      },
    ],
  },
  {
    label: t('Help'),
    items: [
      {
        label: t('Customer Support'),
        href: 'https://docs.prmscan.org/contact-us/customer-support',
      },
      {
        label: t('Troubleshooting'),
        href: 'https://docs.prmscan.org/help/troubleshooting',
      },
      {
        label: t('Guides'),
        href: 'https://docs.prmscan.org/get-started',
      },
    ],
  },
  {
    label: t('Developers'),
    items: [
      {
        label: 'Github',
        href: 'https://github.com/',
      },
      {
        label: t('Documentation'),
        href: 'https://docs.prmscan.org',
      },
      {
        label: t('Bug Bounty'),
        href: 'https://docs.prmscan.org/code/bug-bounty',
      },
      {
        label: t('Audits'),
        href: 'https://docs.prmscan.org/help/faq',
      },
      {
        label: t('Careers'),
        href: 'https://docs.prmscan.org/hiring/become-a-chef',
      },
    ],
  },
]
