import { Box, Button, CakePrice, Flex, Text } from '@prx/uikit'
import { CurrencyLogo } from 'components/Logo'

const BuyBNB = ({ currency, lpTokenPriceInUsd, buyBNBLabel }) => {
  return (
    <Flex order={[1, null, 2]} mb={['24px', null, '0']} justifyContent="space-between" alignItems="center">
      <Flex mr="20px">
        <CurrencyLogo currency={currency} size="34px" style={{ marginRight: '8px',height: '22px' }} />
        {/* <Text color="contrast" ml="10px" bold>{`${lpTokenPriceInUsd.toFixed(8)}`}</Text> */}
      </Flex>
      <Button
        as="a"
        href="/swap?inputCurrency=0xc11C087Ab5Da5C10cCb1ACcd48E5383174765bed&outputCurrency=PRM"
        target="_blank"
        scale="sm"
        // endIcon={<ArrowForwardIcon color={lightColors.backgroundAlt} />}
        style={{ color: '#ffffff' }}
      >
        {buyBNBLabel}
      </Button>
    </Flex>
  )
}

export default BuyBNB
