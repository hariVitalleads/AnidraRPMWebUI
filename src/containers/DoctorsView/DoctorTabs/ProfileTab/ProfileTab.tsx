import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Button } from 'antd'
import { useForm } from 'antd/es/form/Form'
import styled from 'styled-components'
import '../../../../styles/antd/formStyles.css'
import { CloseCircleFilled, EditFilled, SaveFilled } from '@ant-design/icons'
import { useDoctorTabContext } from '../../DoctorTabs'
import { useDoctorContext } from '../../DoctorsView'
import {
  selectDoctorByKey,
  setDoctorForUpdate,
  updateDoctor,
} from '../../../../state/doctor/doctorReducer'
import DoctorForm from '../../../Forms/DoctorForm/DoctorForm'

type ProfileTabProps = {
  doctorKey: string
}

const ProfileContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  flex-direction: column;
  width: 100%;
`

const ProfileTabHeader = styled.div`
  margin: 10px 3px;
  display: flex;
  flex-direction: row;
  gap: 15px;
  width: 80%;
  align-items: center;
  justify-content: flex-start;
  & .iconButton {
    display: flex;
    align-items: center;
    justify-content: space-between;
    & .anticon {
      margin-left: 0px;
    }
  }
`

const FormContainer = styled.div`
  width: 80%;
`
function ProfileTab({ doctorKey }: ProfileTabProps) {
  const dispatch = useDispatch()
  const { activeKey } = useDoctorTabContext()
  const { setOpenViewStates, updateViewState } = useDoctorContext()
  const doctor = useSelector(selectDoctorByKey(doctorKey))
  const [updateState, setUpdateState] = useState(false)
  const [form] = useForm()

  useEffect(() => {
    dispatch(
      setDoctorForUpdate({
        form: form,
        key: doctorKey,
      })
    )
  }, [])

  useEffect(() => {
    if (updateViewState) {
      setUpdateState(true)
    } else {
      setUpdateState(false)
    }
  }, [updateViewState])
  useEffect(() => {
    if (activeKey !== '1') {
      setUpdateState(false)
      setOpenViewStates((prev) => {
        let newData = { ...prev }
        newData[doctorKey] = {
          ...newData[doctorKey],
          updateState: false,
        }
        return { ...newData }
      })
    }
  }, [activeKey])

  function updateProfileData() {
    form.submit()
  }

  function onFinish() {
    const values = form.getFieldsValue()
    let formData = {
      ...values,
    }
    let keys = Object.keys(formData)
    keys.forEach((key) => {
      if (formData[key] === null) {
        formData[key] = ''
      }
    })

    let currentDoctorData = { ...formData, doctorKey }

    dispatch(updateDoctor(currentDoctorData))
    setUpdateState(false)
  }

  function onCancel() {
    form.setFieldsValue(doctor)
    setUpdateState(false)
  }

  return (
    <ProfileContainer>
      <ProfileTabHeader>
        {!updateState ? (
          <Button
            type='primary'
            onClick={() => setUpdateState(true)}
            size='small'
            className='iconButton'
          >
            {' '}
            <EditFilled className='anticon' /> Update
          </Button>
        ) : (
          <>
            <Button type='primary' onClick={onCancel} size='small'>
              <CloseCircleFilled className='anticon' /> Cancel
            </Button>
            <Button type='primary' onClick={updateProfileData} size='small'>
              <SaveFilled className='anticon' /> Save
            </Button>
          </>
        )}
      </ProfileTabHeader>
      <FormContainer>
        <DoctorForm
          updateState={updateState}
          onFinish={onFinish}
          disabledState={!updateState}
          form={form}
        />
      </FormContainer>
    </ProfileContainer>
  )
}

export default ProfileTab
