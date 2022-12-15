import { Currency, ETHER, Token } from '@danielvindax/primalswap-sdk'

export function currencyId(currency: Currency): string {
  if (currency === ETHER) return 'PRM'
  if (currency instanceof Token) return currency.address
  throw new Error('invalid currency')
}

export default currencyId
