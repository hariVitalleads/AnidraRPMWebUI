import Icon from '@ant-design/icons'
import { Tooltip } from 'antd'
import styled from 'styled-components'

export const Button = styled.button`
  background-color: transparent;
  border: none;
  display: flex;
  align-items: center;
  justify-content: center;
  height: auto;
`

export const ButtonIcon = styled(Icon)<{ variation: 'header' | 'tree' }>`
  ${(props) => {
    if (props.variation === 'header')
      return `width: 30px;
        color: #000;
        padding: 0px 5px;
        font-size: 20px;`
  }}
`

export const ButtonTooltip = styled(Tooltip)<{ variation: 'header' | 'tree' }>`
  ${(props) => {
    if (props.variation === 'header')
      return `
        padding-left: 15px;
        padding-Right: 15px;
        `
  }}
`

export const TooltipDiv = styled.div<{ textColor: string }>`
  display: flex;
  flex-direction: column;
  font-weight: 500;
  color: ${(props) => props.textColor};
`
