import { useTranslation } from 'contexts/Localization'
import { Flex, Text, BunnyPlaceholderIcon, SvgProps, Svg } from '@prx/uikit'
import { MessageTextLink } from '../IfoCardStyles'

const NotTokens: React.FC = () => {
  const { t } = useTranslation()

  const ProposalIcon: React.FC<SvgProps> = (props) => {
    return (
      <svg
    xmlns="http://www.w3.org/2000/svg"
    xmlnsXlink="http://www.w3.org/1999/xlink"
    width={80}
    height={80}
    viewBox="0 0 80 80"
    {...props}
  >
    <image
      x={20}
      y={20}
      width={40}
      height={40}
      xlinkHref="data:img/png;base64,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"
    />
  </svg>
    )
  }



  return (
    <Flex flexDirection="column" alignItems="center">
      {/* <BunnyPlaceholderIcon width={80} height={80} margin="auto" /> */}
      <ProposalIcon />
      <Flex flexDirection="column" alignItems="center" mt="16px" mb="24px">
        <Text bold mb="8px" textAlign="center">
          {t('You have no tokens available for claiming')}
        </Text>
        <Text fontSize="14px" color="textSubtle" textAlign="center">
          {t('Participate in our next IFO. and remember to lock your PRX to increase your allocation!')}
        </Text>
        <MessageTextLink href="/ifo#ifo-how-to" color="primary" display="inline">
          {t('How does it work?')} »
        </MessageTextLink>
      </Flex>
    </Flex>
  )
}

export default NotTokens
