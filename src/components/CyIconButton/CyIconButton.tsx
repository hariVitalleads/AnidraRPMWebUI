import { CustomIconComponentProps } from '@ant-design/icons/lib/components/Icon'
import React from 'react'
import {
  Button,
  ButtonIcon,
  ButtonTooltip,
  TooltipDiv,
} from './CyIconButtonStyle'

type tooltipProps = {
  label: string
  textColor: string
}
const TooltipContent = ({ label, textColor }: tooltipProps) => {
  return (
    <>
      <TooltipDiv textColor={textColor}>{label}</TooltipDiv>
    </>
  )
}

type Props = {
  tooltipLabel: string
  icon:
    | React.ComponentType<
        CustomIconComponentProps | React.SVGProps<SVGSVGElement>
      >
    | React.ForwardRefExoticComponent<CustomIconComponentProps>
  type: 'header' | 'tree'
  logoStyle?: object
}

function CyIconButton({ tooltipLabel, icon, logoStyle, type }: Props) {
  let tooltipColor = () => {
    if (type === 'header') return '#dae3f3'
    else if (type === 'tree') return '#002060'
    else return ''
  }
  let tooltipTextColor = () => {
    if (type === 'header') return 'black'
    else if (type === 'tree') return 'white'
    else return ''
  }

  return (
    <ButtonTooltip
      variation={type}
      title={
        <TooltipContent textColor={tooltipTextColor()} label={tooltipLabel} />
      }
      color={tooltipColor()}
    >
      <Button>
        <ButtonIcon variation={type} component={icon} style={logoStyle} />
      </Button>
    </ButtonTooltip>
  )
}

export default CyIconButton
