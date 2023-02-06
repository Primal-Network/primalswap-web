import { LinkExternal } from '@prx/uikit'
import { ContextApi } from 'contexts/Localization/types'

const config = (t: ContextApi['t']) => {
  return [
    {
      title: t('I sold an NFT, where’s my PRM?'),
      description: [
        t(
          'Trades are settled in WPRM, which is a wrapped version of PRM used on PRM Smart Chain. That means that when you sell an item, WPRM is sent to your wallet instead of PRM.',
        ),
        t('You can instantly swap your WPRM for PRM with no trading fees on PRX.'),
      ],
    },
    {
      title: t('How can I list my NFT collection on the Market?'),
      description: [
        t('In Phase 2 of the NFT Marketplace, collections must be whitelisted before they may be listed.'),
        t('We are now accepting applications from NFT collection owners seeking to list their collections.'),
        // <LinkExternal href="https://docs.prmscan.org/contact-us/nft-market-applications">
        //   {t('Please apply here')}
        // </LinkExternal>,
      ],
    },
    {
      title: t('What are the fees?'),
      description: [
        t(
          '100% of all platform fees taken by PRX from sales are used to buy back and BURN PRX tokens in our weekly PRX burns.',
        ),
        t(
          'Platform fees: 2% is subtracted from NFT sales on the market. Subject to change.Collection fees: Additional fees may be taken by collection creators, once those collections are live. These will not contribute to the PRX burns.',
        ),
      ],
    },
  ]
}

export default config
