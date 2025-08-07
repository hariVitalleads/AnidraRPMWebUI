import { Drawer } from 'antd'
import React from 'react'
import { JsxElement } from 'typescript'

type Props = {
  width: string | number
  open: boolean
  children: JSX.Element
  type: 'menuTypeDrawer' | 'formTypeDrawer' | 'newAppTypeDrawer'
  placement: 'left' | 'right' | 'top'
  onClose?: () => void
  closeIcon?: JSX.Element
}

function CyDrawer({
  width,
  open,
  children,
  type,
  placement,
  onClose,
  closeIcon,
}: Props) {
  return (
    <Drawer
      mask={false}
      className={type}
      width={width}
      headerStyle={{ display: 'none' }}
      placement={placement}
      open={open}
      onClose={onClose}
    >
      {children}
    </Drawer>
  )
}

export default CyDrawer
