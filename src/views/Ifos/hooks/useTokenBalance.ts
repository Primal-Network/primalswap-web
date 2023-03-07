import { BigNumber as EthersBigNumber } from '@ethersproject/bignumber'
import { useWeb3React } from "@web3-react/core"
import BigNumber from "bignumber.js"
import { FAST_INTERVAL } from "config/constants"
import { serializeTokens } from 'config/constants/tokens'
import { useTokenContract } from "hooks/useContract"
import { useSWRContract } from "hooks/useSWRContract"
import { useMemo } from "react"
import { BIG_ZERO } from "utils/bigNumber"

const serializedTokens = serializeTokens()

const useTokenBalance = (tokenAddress: string) => {
  const { account } = useWeb3React()

  const contract = useTokenContract(tokenAddress, false)

  const key = useMemo(
    () =>
      account
        ? {
            contract,
            methodName: 'balanceOf',
            params: [account],
          }
        : null,
    [account, contract],
  )

  const { data, status, ...rest } = useSWRContract(key as any, {
    refreshInterval: FAST_INTERVAL,
  })

  return {
    ...rest,
    fetchStatus: status,
    balance: data ? new BigNumber(data.toString()) : BIG_ZERO,
  }
}

export const useGetCakeBalance = () => {
  const { chainId } = useWeb3React()
  const { balance, fetchStatus } = useTokenBalance(serializedTokens.prm.address)
  

  // TODO: Remove ethers conversion once useTokenBalance is converted to ethers.BigNumber
  return { balance: EthersBigNumber.from(balance.toString()), fetchStatus }
}

export default useTokenBalance
