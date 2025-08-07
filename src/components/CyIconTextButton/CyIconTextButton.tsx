import { CustomIconComponentProps } from '@ant-design/icons/lib/components/Icon'
import React from 'react'
import { StyledIcon, StyledIconTextButton } from './CyIconTextButtonStyle'

type Props = {
  label: string
  icon:
    | React.ComponentType<
        CustomIconComponentProps | React.SVGProps<SVGSVGElement>
      >
    | React.ForwardRefExoticComponent<CustomIconComponentProps>
  onClick?: () => void
  type: 'ribbonButtonDivider' | 'footerButtonDivider'
}

function CyIconTextButton({ label, icon, onClick, type }: Props) {
  return (
    <StyledIconTextButton onClick={onClick}>
      <StyledIcon variation={type} component={icon} />
      {label}
    </StyledIconTextButton>
  )
}

export default CyIconTextButton
