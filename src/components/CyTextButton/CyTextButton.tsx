import React from 'react'
import styled from 'styled-components'

const NEW_APPLICATION_FORM = 'newApplicationform'
const PROPS_FORM = 'propsForm'

interface Props {
  onClick?: () => void
  type: 'newApplicationform' | 'propsForm'
  children: string
  size?: 'small'
}

export const StyledButton = styled.button<{ variation: string; size?: string }>`
  border: none;
  background-color: transparent;
  ${(props) => {
    if (props.variation === PROPS_FORM)
      return `
      border: 2px solid #deebf7;
      background: #bdd7ee;
      color: #002060;
      font-size: 1em;
      padding: 2px 7px 4x;
      border-radius: 5px;
      margin: 0px 10px;
      font-weight: 500;
    `
    else if (props.variation === NEW_APPLICATION_FORM && props.size === 'small')
      return `
      border: none;
      background: #0070c0;
      color: white;
      font-size: 1em;
      padding: 3px 18px 5px;
      border-radius: 5px;
    `
    else if (props.variation === NEW_APPLICATION_FORM)
      return `
      border: none;
      background: #0070c0;
      color: white;
      font-size: 1.5em;
      padding: 5px 18px 7px;
      border-radius: 5px;
    `
  }}
`

function CogniTextButton({ children, type, onClick, size }: Props) {
  return (
    <StyledButton size={size} onClick={onClick} variation={type}>
      {children}
    </StyledButton>
  )
}

export default CogniTextButton
