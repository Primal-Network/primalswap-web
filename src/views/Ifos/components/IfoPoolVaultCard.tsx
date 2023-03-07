import { useMemo } from 'react'
import { useWeb3React } from '@web3-react/core'
// import { VaultKey } from 'state/types'
// import { useFetchUserPools } from 'views/Migration/hook/V1/Pool/useFetchUserPools'
import { usePoolsWithVault } from 'state/pools/hooks'
import { Flex, useMatchBreakpointsContext } from '@prx/uikit'
// import IfoPoolVaultCardDesktop from './IfoPoolVaultCardDesktop'
import CakeVaultCard from 'views/Pools/components/CakeVaultCard'
import IfoPoolVaultCardMobile from './IfoPoolVaultCardMobile'
import IfoVesting from './IfoVesting'

const IfoPoolVaultCard = () => {
  const { isMd, isXs, isSm } = useMatchBreakpointsContext()
  const isSmallerThanTablet = isMd || isXs || isSm

  // const { data } = useFetchUserPools(account)
  // const ifoPool = useMemo(() => ({ ...data, vaultKey: VaultKey.IfoPool }), [data])

  const { pools } = usePoolsWithVault()
  const cakePool = useMemo(() => pools.find((pool) => pool.userData && pool.sousId === 0), [pools])

  return (
    <Flex width="100%" maxWidth={400} alignItems="center" flexDirection="column">
      {isSmallerThanTablet ? (
        <IfoPoolVaultCardMobile pool={cakePool} />
      ) : (
        <CakeVaultCard pool={cakePool} showStakedOnly={false} />
      )}
      <IfoVesting pool={cakePool} />
    </Flex>
  )
}

export default IfoPoolVaultCard
