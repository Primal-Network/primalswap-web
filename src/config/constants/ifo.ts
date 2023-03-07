import { Token, ChainId } from '@danielvindax/primalswap-sdk'
import tokens from './tokens'
import farms from './farms'
import { Ifo } from './types'

export const cakeBnbLpToken = new Token(ChainId.MAINNET, farms[0].lpAddresses[ChainId.MAINNET], 18, farms[0].lpSymbol)

const ifos: Ifo[] = [
  {
    id: 'prs',
    address: '0xEde9aA14f65a49a05310c6C6513F529CFE30E841',
    isActive: true,
    name: 'PRS',
    poolBasic: {
      saleAmount: '0 PRS',
      raiseAmount: '$0',
      cakeToBurn: '$0',
      distributionRatio: 0,
    },
    poolUnlimited: {
      saleAmount: '250,000,000 PRS',
      raiseAmount: '$1,250,000',
      cakeToBurn: '$0',
      distributionRatio: 1,
    },
    currency: tokens.prx,
    token: new Token(
      39656,'0xa43465ef55143E27270f65D3010A93F350CB7796',
      18,
      'PRS',
      'Primal Safe',
      '',
    ),
    releaseBlockNumber: null,
    campaignId: '511010000',
    articleUrl: '',
    tokenOfferingPrice: 0.005,
    version: 3.2,
    telegramUrl: '',
    twitterUrl: '',
    description:
      '',
    vestingTitle: '',
  }
]

export default ifos
