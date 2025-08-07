import { DatePicker, Radio, RadioChangeEvent, Spin } from 'antd'
import enUS from 'antd/es/date-picker/locale/en_US'
import dayjs from 'dayjs'
import { RangeValue } from 'rc-picker/lib/interface'
import { useEffect, useState } from 'react'
import { useFullScreenContainerContext } from '../../../../components/FullScreenContainer/FullScreenContainer'
import { usePatientTabContext } from '../../PatientTabs'
import {
  AddsContainer,
  AddsContentContainer,
  AddsControls,
  AddsRadioSizing,
  DurationControlContainer,
  LoadingContainer,
  LoadingContent,
  LoadingText,
  RangePickerContainer,
  TimeContainer,
} from './AddsTabStyle'

const { RangePicker } = DatePicker

type AddsTabProps = {
  patientKey: string
}

export default function AddsTab({ patientKey }: AddsTabProps) {
  const [radioValue, setRadioValue] = useState<number>(
    getMillisecondsFromHour(1)
  )
  const [rangePickerValue, setRangePickerValue] =
    useState<RangeValue<dayjs.Dayjs>>()

  const [startTime, setStartTime] = useState<number>(
    new Date().getTime() - radioValue
  )
  const [endTime, setEndTime] = useState<number>(new Date().getTime())

  const { size } = usePatientTabContext()

  // IMPORTANT: Uncomment the following lines when working on this page to access patient data and hospital key, if needed.
  // const dispatch = useDispatch()
  // const patientData = useSelector(selectPatientByKey(patientKey))
  // const hospitalKey = useSelector(selectHospitalId)

  const radioOnChange = (event: RadioChangeEvent) => {
    const value = event.target.value
    const startTime = new Date().getTime() - value
    const endTime = new Date().getTime()

    setRadioValue(value)
    setStartTime(startTime)
    setEndTime(endTime)
  }

  const rangePickerOnChange = (value: RangeValue<dayjs.Dayjs>) => {
    if (!value) {
      resetRangePicker()
    } else {
      const startTime = value[0]!.valueOf()
      const endTime = value[1]!.valueOf()

      setRangePickerValue(value)
      setStartTime(startTime)
      setEndTime(endTime)
      setRadioValue(getMillisecondsFromHour(0))
    }
  }

  const resetRangePicker = () => {
    const startTime = new Date().getTime() - getMillisecondsFromHour(1)
    const endTime = new Date().getTime()

    setRangePickerValue(undefined)
    setRadioValue(getMillisecondsFromHour(1))
    setStartTime(startTime)
    setEndTime(endTime)
  }

  function getMillisecondsFromHour(hour: number) {
    return hour * 60 * 60 * 1000
  }

  const applyRangePickerEvent = () => {
    setRadioValue(getMillisecondsFromHour(0))
  }

  const { setFullScreenTitle } = useFullScreenContainerContext()

  useEffect(() => {
    setFullScreenTitle(<>{'ADDS Chart'}</>)
  }, [setFullScreenTitle, patientKey, startTime, endTime])

  return (
    <AddsContainer>
      <AddsControls>
        <DurationControlContainer>
          <label className='controlLabel'>Duration:</label>
          <Radio.Group
            style={{ display: 'flex', flexWrap: 'wrap' }}
            size={size}
            onChange={radioOnChange}
            value={radioValue}
          >
            {[1, 6, 12, 24].map((item, index) => (
              <Radio
                style={{ ...AddsRadioSizing[size] }}
                onClick={() => setRangePickerValue(null)}
                key={index}
                value={getMillisecondsFromHour(item)}
              >
                {item} {item > 1 ? 'Hours' : 'Hour'}
              </Radio>
            ))}
          </Radio.Group>
        </DurationControlContainer>
        <RangePickerContainer>
          <label className='controlLabel'> Time Range:</label>
          <RangePicker
            locale={{
              ...enUS,
              lang: {
                ...enUS.lang,
                ok: 'Apply',
              },
            }}
            value={rangePickerValue}
            showTime
            allowClear
            disabledDate={(current) =>
              current && current.valueOf() > Date.now()
            }
            disabledTime={(current, type) => {
              if (type === 'start' && current) {
                const currentDate = dayjs()
                const selectedDate = dayjs(current)
                if (selectedDate.isSame(currentDate, 'day')) {
                  return {
                    disabledHours: () =>
                      Array.from({ length: 24 }, (_, i) => i).slice(
                        currentDate.hour() + 1
                      ),
                    disabledMinutes: () => [currentDate.minute(), 59],
                    disabledSeconds: () => [currentDate.second(), 59],
                  }
                }
              }
              return {}
            }}
            onOk={applyRangePickerEvent}
            format='DD/MM/YYYY HH:mm:ss'
            onChange={rangePickerOnChange}
          />
        </RangePickerContainer>
      </AddsControls>
      <TimeContainer>
        <div>
          <span className='timeLabel'>Start Time: </span>
          <span style={{ fontSize: '1.2em' }}>
            {dayjs(startTime).format('DD/MM/YYYY HH:mm:ss')}
          </span>
        </div>
        <div>
          <span className='timeLabel'>End Time: </span>
          <span style={{ fontSize: '1.2em' }}>
            {dayjs(endTime).format('DD/MM/YYYY HH:mm:ss')}
          </span>
        </div>
      </TimeContainer>
      <AddsContentContainer>
        <LoadingContainer>
          <LoadingContent>
            <Spin size='large' />
            <LoadingText>Loading ADDS Chart...</LoadingText>
          </LoadingContent>
        </LoadingContainer>
      </AddsContentContainer>
    </AddsContainer>
  )
}
