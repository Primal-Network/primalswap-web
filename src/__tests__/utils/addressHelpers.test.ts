import { getAddress } from 'utils/addressHelpers'

describe('getAddress', () => {
  const address = {
    39656: '0xc11C087Ab5Da5C10cCb1ACcd48E5383174765bed',
    839320: '0xfdA0F4361258dFD4Cc7f936285874605e46a490D',
  }

  it(`get address for mainnet (chainId 39656)`, () => {
    process.env.NEXT_PUBLIC_CHAIN_ID = '39656'
    const expected = address[39656]
    expect(getAddress(address)).toEqual(expected)
  })
  it(`get address for testnet (chainId 839320)`, () => {
    process.env.NEXT_PUBLIC_CHAIN_ID = '839320'
    const expected = address[839320]
    expect(getAddress(address)).toEqual(expected)
  })
  it(`get address for any other network (chainId 31337)`, () => {
    process.env.NEXT_PUBLIC_CHAIN_ID = '31337'
    const expected = address[39656]
    expect(getAddress(address)).toEqual(expected)
  })
})
