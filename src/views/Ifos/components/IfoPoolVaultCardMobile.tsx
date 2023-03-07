import { Box, Card, CardBody, CardHeader, ExpandableButton, Flex, Text, Message, Button } from '@prx/uikit'
import { ActionContainer } from 'views/Pools/components/PoolsTable/ActionPanel/styles'
import { useState } from 'react'
import styled from 'styled-components'
import { useTranslation } from 'contexts/Localization'
import tokens from 'config/constants/tokens'
import Balance from 'components/Balance'
import { TokenPairImage } from 'components/TokenImage'
import { useRouter } from 'next/router'
import BigNumber from 'bignumber.js'
import { DeserializedPool, VaultKey } from 'state/types'
import { convertSharesToCake, getCakeVaultEarnings } from 'views/Pools/helpers'
// import { useVaultPoolByKeyV1 } from 'views/Migration/hook/V1/Pool/useFetchIfoPool'
import { useIfoCredit, useVaultPoolByKey } from 'state/pools/hooks'
import { vaultPoolConfig } from 'config/constants/pools'
import { CakeVaultDetail } from 'views/Pools/components/CakeVaultCard'
import { useWeb3React } from '@web3-react/core'
import { getBalanceNumber } from 'utils/formatBalance'

const StyledCardMobile = styled(Card)`
  max-width: 400px;
  width: 100%;
`

const StyledTokenContent = styled(Flex)`
  ${Text} {
    line-height: 1.2;
    white-space: nowrap;
  }
`

const StyledCardBody = styled(CardBody)`
  display: grid;
  padding: 16px;
  background-color: #ffffff;
  gap: 16px;
  ${ActionContainer} {
    margin: 0;
    background-color: ${({ theme }) => theme.colors.invertedContrast};
  }
`

const StyledEndedTag = styled.div`
  position: absolute;
  top: 15px;
  left: -20px;
  width: 100px;
  transform: rotate(318deg);
  color: white;
  text-align: center;
  font-size: 12px;
  font-weight: 600;
  background-color: ${({ theme }) => theme.colors.failure};
  z-index: 7;
  padding: 2px 0;
`
interface IfoPoolVaultCardMobileProps {
  pool: DeserializedPool
}

const IfoPoolVaultCardMobile: React.FC<IfoPoolVaultCardMobileProps> = ({ pool }) => {
  const router = useRouter()
  const { t } = useTranslation()
  const { account } = useWeb3React()
  const credit = useIfoCredit()
  const [isExpanded, setIsExpanded] = useState(false)
  const cakeAsNumberBalance = getBalanceNumber(credit)

  const vaultPool = useVaultPoolByKey(pool.vaultKey)

  const {
    userData: { userShares, isLoading: isVaultUserDataLoading },
    fees: { performanceFeeAsDecimal },
  } = vaultPool

  const accountHasSharesStaked = userShares && userShares.gt(0)
  const isLoading = !pool.userData || isVaultUserDataLoading

  return (
    <StyledCardMobile isActive>
      <CardHeader p="16px">
        <Flex justifyContent="space-between" alignItems="center">
          <StyledTokenContent alignItems="center" flex={1}>
            <TokenPairImage width={24} height={24} primaryToken={tokens.prx} secondaryToken={tokens.prx} />
            <Box ml="8px" width="180px">
              <Text small bold>
                {vaultPoolConfig[VaultKey.CakeVault].name}
              </Text>
              <Text color="textSubtle" fontSize="12px">
                {vaultPoolConfig[VaultKey.CakeVault].description}
              </Text>
            </Box>
          </StyledTokenContent>
          <StyledTokenContent flexDirection="column" flex={1}>
            <Text color="textSubtle" fontSize="12px">
              {t('iPRX')}
            </Text>
            <Balance small bold decimals={3} value={cakeAsNumberBalance} />
          </StyledTokenContent>
          <ExpandableButton expanded={isExpanded} onClick={() => setIsExpanded((prev) => !prev)} />
        </Flex>
      </CardHeader>
      {isExpanded && (
        <CakeVaultDetail
          showICake
          isLoading={isLoading}
          account={account}
          pool={pool}
          vaultPool={vaultPool}
          accountHasSharesStaked={accountHasSharesStaked}
          performanceFeeAsDecimal={performanceFeeAsDecimal}
        />
      )}
    </StyledCardMobile>
  )
}

export default IfoPoolVaultCardMobile
