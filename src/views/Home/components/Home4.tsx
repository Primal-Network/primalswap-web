import { Flex, Text, Heading, Link, Button } from '@prx/uikit'
import { useWeb3React } from '@web3-react/core'
import ConnectWalletButton from 'components/ConnectWalletButton'
import { useTranslation } from 'contexts/Localization'
import Image from 'next/image'
import CommunityVote from '../../../../public/images/home/Community-Vote.png'
import ColoredWordLastHeading from './ColoredWordLastHeading'

const Home4 = () => {
  const { t } = useTranslation()
  const { account } = useWeb3React()
  const primaryButton = {
    to: '/swap',
    text: 'Buy PRM',
    external: false,
  }

  return (
    <>
      <Flex
        position="relative"
        flexDirection={['column-reverse', null, null, 'row']}
        alignItems={['flex-end', null, null, 'center']}
        justifyContent="center"
        mt={[account ? '280px' : '50px', null, 0]}
        mb="50px"
        id="homepage-home4"
      >
        <Flex flex="1" flexDirection="column">
          <Heading color="#FFFFFF" scale="xl">
            {t('Primal Community')}
          </Heading>
          <ColoredWordLastHeading color="#F4E17A" text={t('Vote')} />
          <Text color="#FFFFFF" fontSize="18px" mb="24px" mt="20px">
            {t('Primal Swap is governed by its community members who can create & vote on important proposals')}
          </Text>
          <Flex mt="90px">
            <Button mr="16px">
              <Link external href={primaryButton.to}>
                <Text color="#000000" bold fontSize="16px">
                  {primaryButton.text}
                </Text>
              </Link>
            </Button>
          </Flex>
        </Flex>
        <Flex
          height={['192px', null, null, '100%']}
          width={['192px', null, null, '100%']}
          flex={[null, null, null, '1']}
          mb={['24px', null, null, '0']}
          position="relative"
        >
          <Image src={CommunityVote} priority placeholder="blur" alt={t('Primex')} />
        </Flex>
      </Flex>
    </>
  )
}

export default Home4
