import {
  Button,
  Col,
  DatePicker,
  Drawer,
  Form,
  FormInstance,
  Input,
  Row,
  Select,
  Space,
} from 'antd'
import { FooterDiv } from './NewDoctorViewStyle'
import { CloseOutlined, PlusCircleFilled } from '@ant-design/icons'
import DoctorForm from '../Forms/DoctorForm/DoctorForm'

type Props = {
  open: boolean
  onClose: () => void
  form: FormInstance<any>
  onFinish: () => void
}

const NewDoctorView = ({ onClose, open, form, onFinish }: Props) => {
  return (
    <>
      <Drawer
        title={
          <>
            <PlusCircleFilled style={{ fontSize: '24px' }} /> Register Doctor{' '}
          </>
        }
        width='60vw'
        onClose={onClose}
        closeIcon={false}
        open={open}
        extra={
          <Space>
            <Button shape='circle' type='text' onClick={onClose}>
              <CloseOutlined />
            </Button>
          </Space>
        }
      >
        <DoctorForm disabledState={false} form={form} onFinish={onFinish} />
        <FooterDiv>
          <Space>
            <Button onClick={onClose}>Cancel</Button>
            <Button onClick={() => form.submit()} type='primary'>
              Register
            </Button>
          </Space>
        </FooterDiv>
      </Drawer>
    </>
  )
}

export default NewDoctorView
