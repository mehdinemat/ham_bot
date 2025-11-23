import { Button, Modal, ModalBody, ModalCloseButton, ModalContent, ModalFooter, ModalHeader, ModalOverlay, Textarea, useToast } from '@chakra-ui/react'
import React, { useEffect } from 'react'
import useSWRMutation from 'swr/mutation'
import { getApi } from '../lib/api'
import { useForm } from 'react-hook-form'

const postRequest = (url, { arg }) => {
  const api = getApi()
  return api.post(url, arg)
}
const patchRequest = (url, { arg: { id, ...data } }) => {
  const api = getApi()
  return api.patch(url + `/${id}`, data)
}

const AddMessageModal = ({ isOpen, onClose, onOpen, edited }) => {

  const toast = useToast()
  const { register, setValue, handleSubmit, reset } = useForm()

  const { trigger: triggerAddSmsText, isLoading } = useSWRMutation(`/v2/agent_manager/notification_text`, postRequest, {
    onSuccess: () => {
      toast({
        title: 'موفقیت',
        description: "متن با موفقیت ثبت شد",
        status: 'success',
        duration: 9000,
        isClosable: true,
      })
      onClose()
      reset()
    }
  })

  const { trigger: triggerUpdateSmsText, isLoading: isLoadingUpdateSmsText } = useSWRMutation(`/v2/agent_manager/notification_text`, patchRequest, {
    onSuccess: () => {
      toast({
        title: 'موفقیت',
        description: "متن با موفقیت ویرایش شد",
        status: 'success',
        duration: 9000,
        isClosable: true,
      })
      onClose()
      reset()
    }
  })


  const handleAddSms = (e) => {
    triggerAddSmsText(e)
  }

  const handleUpdateSms = (e) => {
    triggerUpdateSmsText({ ...e, id: edited?.id })
  }

  useEffect(() => {
    if (edited) {
      setValue('text', edited?.text)
    }
  }, [edited])

  useEffect(() => {
    if (!isOpen) {
      reset()
    }
  }, [isOpen])


  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <ModalOverlay />
      <ModalContent as={'form'} onSubmit={handleSubmit(edited ? handleUpdateSms : handleAddSms)}>
        <ModalHeader>{edited ? 'ویرایش' : 'افزودن'} پیامک</ModalHeader>
        <ModalCloseButton />
        <ModalBody>
          <Textarea placeholder='متن پیامک...' {...register('text')} />
        </ModalBody>

        <ModalFooter>
          <Button variant='ghost' mr={3} onClick={onClose}>
            بستن
          </Button>
          <Button colorScheme='blue' type='submit'>افزودن</Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  )
}

export default AddMessageModal
