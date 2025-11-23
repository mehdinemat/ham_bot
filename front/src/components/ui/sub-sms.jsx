import { HStack, Radio, RadioGroup, Text, VStack } from '@chakra-ui/react'
import React from 'react'

const subSms = ({ setFilters, filters }) => {
  return (
    <VStack w={'100%'} alignItems={'start'} mt={'20px'}>
      <Text fontSize={'lg'} color={'white'}>نوع پیامک:</Text>
      <RadioGroup as={HStack} gap={'20px'} value={filters?.sms_type} onChange={e => setFilters({ sms_type: e })}>
        <Radio value='daily'><Text color={'white'}>پیامک های روزانه</Text></Radio>
        <Radio value='all'><Text color={'white'}>همه پیامک ها</Text></Radio>
      </RadioGroup>
    </VStack>
  )
}

export default subSms
