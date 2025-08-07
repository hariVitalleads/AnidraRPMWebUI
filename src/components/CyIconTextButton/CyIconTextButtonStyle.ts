import Icon from '@ant-design/icons'
import styled from 'styled-components'

export const IconStyledButton = styled.button

export const StyledIconTextButton = styled.button`
  display: flex;
  flex-direction: row;
  align-items: center;
  background-color: transparent;
  border: none;
  color: #002060;
  font-weight: 400;
  font-size: 0.8em;
  padding-right: 10px;
  padding-left: 10px;
`
export const StyledIcon = styled(Icon)<{
  variation: 'ribbonButtonDivider' | 'footerButtonDivider'
}>`
  color: ${(props) => {
    if (props.variation === 'ribbonButtonDivider') return '#0070c0'
    else if (props.variation === 'footerButtonDivider') return 'white'
  }};
  margin-right: 10px;
`
