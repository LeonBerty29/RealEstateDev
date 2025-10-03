"use client"
import { SettingsForm } from '@/components/settings-form';
import { useGetAuthUserQuery, useUpdateManagerSettingsMutation } from '@/state/api'
import React from 'react'

const ManagerSetting = () => {
  const { data: authUser, isLoading } = useGetAuthUserQuery();
  console.log({ authUser });

  const [updateManager] = useUpdateManagerSettingsMutation()

  if (isLoading) {
    return <>Loading...</>
  }

  const initialData = {
    name: authUser?.userInfo.name,
    email: authUser?.userInfo.email,
    phoneNumber: authUser?.userInfo.phoneNumber
  }

  const handleSubmit = async (data: typeof initialData) => {

    await updateManager({
      cognitoId: authUser?.cognitoInfo?.userId,
      ...data
    })
  }
  return (
    <>
      <SettingsForm
        initialData={initialData}
        onSubmit={handleSubmit}
        userType='manger'
      />
    </>
  )
}

export default ManagerSetting