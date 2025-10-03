"use client"
import { SettingsForm } from '@/components/settings-form';
import { useGetAuthUserQuery, useUpdateTenantSettingsMutation } from '@/state/api'
import React from 'react'

const TenantSettings = () => {
  const { data: authUser, isLoading } = useGetAuthUserQuery();
  console.log({ authUser });

  const [updateTenant] = useUpdateTenantSettingsMutation()

  if (isLoading) {
    return <>Loading...</>
  }

  const initialData = {
    name: authUser?.userInfo.name,
    email: authUser?.userInfo.email,
    phoneNumber: authUser?.userInfo.phone
  }

  const handleSubmit = async (data: typeof initialData) => {

    const {name, ...rest} = data
    await updateTenant({
      cognitoId: authUser?.cognitoInfo?.userId,
      ...data
    })
  }
  return (
    <>
      <SettingsForm 
        initialData={initialData}
        onSubmit={handleSubmit}
        userType='tenant'
      />
    </>
  )
}

export default TenantSettings