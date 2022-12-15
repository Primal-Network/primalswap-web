import { serializeTokens } from './tokens'
import { SerializedFarmConfig } from './types'
import { CHAIN_ID } from './networks'

const serializedTokens = serializeTokens()

const farms: SerializedFarmConfig[] = [
  /**
   * These 3 farms (PID 0, 2, 3) should always be at the top of the file.
   */
   {
    pid: 0,
    v1pid: 0,
    lpSymbol: 'PRX',
    lpAddresses: {
      839320: '0xfdA0F4361258dFD4Cc7f936285874605e46a490D',
      39656: '0xc11C087Ab5Da5C10cCb1ACcd48E5383174765bed',
    },
    token: serializedTokens.syrup,
    quoteToken: serializedTokens.wprm,
  },
  {
    pid: 2,
    // v1pid: 1,
    lpSymbol: 'PRX-PRM LP',
    lpAddresses: {
      839320: '0x04a87d67A487C38089736C738aEBc13D6B981c76',
      39656: '0xb8a73c5270aC8c56885CD7CD4F22c0EBbba8b810',
    },
    token: serializedTokens.prx,
    quoteToken: serializedTokens.wprm,
  },
  {
    pid: 3,
    // v1pid: 2,
    lpSymbol: 'PUSD-PRM LP',
    lpAddresses: {
      839320: '0xc8EdeC730CC6aBb57c213c840633071164357357',
      39656: '0x124cA56B8E3b0f73480Df27C4Ac149E22B4D47AC',
    },
    token: serializedTokens.pusd,
    quoteToken: serializedTokens.wprm,
  },
  //    * V3 by order of release (some may be out of PID order due to multiplier boost)
  {
    pid: 4,
    // v1pid: 3,
    lpSymbol: 'USDT-PRM LP',
    lpAddresses: {
      839320: '0x0DC8b02c393B3FD37dA5B3944Ad9d301377C5849',
      39656: '0x910917972CfE86bD59be1696c2eFc5Ad86785910',
    },
    token: serializedTokens.usdt,
    quoteToken: serializedTokens.wprm,
  },
  // {
  //   pid: 5,
  //   lpSymbol: 'ETH-PRM LP',
  //   lpAddresses: {
  //     839320: '',
  //     39656: '0xD30916af2D1E8F5da477057A95958e724528bcCa',
  //   },
  //   token: serializedTokens.eth,
  //   quoteToken: serializedTokens.wprm,
  // },


  
].filter((f) => !!f.lpAddresses[CHAIN_ID])

export default farms
