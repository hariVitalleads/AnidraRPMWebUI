import styled from 'styled-components'

export const AddsContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 20px;
  padding-bottom: 2rem;
`

export const AddsControls = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  width: 100%;
  & label.controlLabel {
    font-size: 1.2em;
    font-weight: 500;
  }
`

export const DurationControlContainer = styled.div`
  display: flex;
  align-items: center;
  padding-left: 10px;
  gap: 10px;
`

export const RangePickerContainer = styled.div`
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 10px;
`

export const TimeContainer = styled.div`
  width: 100%;
  display: flex;
  gap: 20px;
  padding: 0 1rem;
  text-align: start;
  & .timeLabel {
    font-size: 1.2em;
    font-weight: 500;
  }
`

const flexStyle = {
  display: 'flex',
  alignItems: 'center',
  justifyContents: 'center',
}

export const AddsRadioSizing = {
  small: {
    fontSize: '12px',
    width: '85px',
    height: '20px',
    margin: '0px',
    ...flexStyle,
  },
  middle: {
    fontSize: '16px',
    width: '120px',
    ...flexStyle,
  },
  large: {
    fontSize: '20px',
    width: '160px',
    ...flexStyle,
  },
}

export const ToolTipContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 5px;
  background-color: white;
  border: 1px solid rgb(204, 204, 204);
`

export const TooltipInnerContainer = styled.div`
  display: flex;
  flex-direction: column;
  padding: 10px;
  gap: 10px;
  & strong {
    text-transform: capitalize;
    width: 60px;
    display: inline-block;
    position: relative;
    &::after {
      content: ':';
      position: absolute;
      right: 0px;
    }
  }
`

export const LoadingContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  flex-direction: column;
  gap: 6rem;
  padding: 6rem;
  flex: 1;
  min-height: 32rem;
  border-radius: 0.25rem;
  border: 1px dashed #ccc;
`

export const LoadingContent = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 2rem;
  animation: pulse 2s infinite;

  @keyframes pulse {
    0% {
      opacity: 1;
    }
    50% {
      opacity: 0.5;
    }
    100% {
      opacity: 1;
    }
  }
`

export const LoadingText = styled.p`
  font-size: 1.5rem;
`

export const AddsContentContainer = styled.div`
  display: flex;
  flex-direction: column;
  width: 100%;
`
