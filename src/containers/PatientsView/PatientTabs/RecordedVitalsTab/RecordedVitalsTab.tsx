import {
} from 'antd'
import dayjs from 'dayjs'
import utc from 'dayjs/plugin/utc'
import { RangeValue } from 'rc-picker/lib/interface'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useQuery } from 'react-query'
import { useReactToPrint } from 'react-to-print'
import PrintRecordedDataChart from '../../../../components/Charts/PrintRecordedDataChart'
import RecordedDataChart from '../../../../components/Charts/RecordedDataChart'
import { useFullScreenContainerContext } from '../../../../components/FullScreenContainer/FullScreenContainer'
import {
  convertISTToLocal
} from '../../../../helpers/Timezone'
import { selectPatientByKey } from '../../../../state/patient/patientReducer'
import { getRecordedDataFile, getSensorConnection } from '../../../../state/recordedData/api'
import {
  getPatientRecordedData,
  selectPatientRecordedDataByKey,
} from '../../../../state/recordedData/recordedDataReducer'
import { RecordedSensorDataForCsv } from '../../../../types/SensorType'
import { generateFullName } from '../../PatientsViewStyle'
import {
  MewsChartsContainer,
  PatientDataContainer,
  PatientDataContentContainer,
  PrintContainer,
  PrintMewsChartsContainer,
  PrintWrapper,
  RecordedDataTabContainer,
  TimeContainer,
} from './RecordedVitalsTabStyle'

import DurationSelector from './DurationSelector';
import MoreOptionsMenu from './MoreOptionsMenu';


const defaultDurations: Record<string, number> = {
  last_connection: 0,
  last_1h: 1 * 60 * 60 * 1000,
  last_6h: 6 * 60 * 60 * 1000,
  last_12h: 12 * 60 * 60 * 1000,
  last_24h: 24 * 60 * 60 * 1000
};

type RecordedVitalsTabProp = {
  patientKey: string
}

dayjs.extend(utc)

export default function RecordedVitalsTab({ patientKey }: RecordedVitalsTabProp) {
  const [radioValue, setRadioValue] = useState<number>(getMillisecondsFromHour(1))
  const [rangePickerValue, setRangePickerValue] = useState<RangeValue<dayjs.Dayjs>>()

  const dispatch = useDispatch();
  const recordedData = useSelector(selectPatientRecordedDataByKey(patientKey))?.patientRecordedData;

  const [refreshTrigger, setRefreshTrigger] = useState(0);
  const [isCustomDateSelected, setIsCustomDateSelected] = useState(false);
  const [selectedDurationKey, setSelectedDurationKey] = useState<string>('last_connection'); // Default: 1 hour
  const [startTime, setStartTime] = useState<number>(0);
  const [endTime, setEndTime] = useState<number>(0);
  const patientData = useSelector(selectPatientByKey(patientKey))

  const { data: sensorData } = useQuery(
    ['sensorConnection', patientKey],
    () => getSensorConnection(patientKey),
    { enabled: selectedDurationKey === 'last_connection', staleTime: 5000 }
  );


  function getRecordedFilename() {
    const startRange = dayjs(startTime).format('DD-MM-YY-HH-mm-ss')
    const endRange = dayjs(endTime).format('DD-MM-YY-HH-mm-ss')
    const patientFirstName = patientData?.firstName
    const patientLastName = patientData?.lastName

    const fileName = `${patientLastName}_${patientFirstName}_Vitals_${startRange}_${endRange}`

    return fileName;
  }

  const contentToPrint = useRef<HTMLDivElement | null>(null)
  const handlePrint = useReactToPrint({
    documentTitle: getRecordedFilename(),
    removeAfterPrint: true,
    onBeforePrint() { },
    content: () => contentToPrint.current,
  })

  useEffect(() => {
    if (typeof radioValue === 'string' && radioValue === 'current' && sensorData) {
      setStartTime(sensorData.startTime)
      setEndTime(sensorData.endTime)
    }
  }, [radioValue, sensorData])


  const updateTimeRange = (key: string, start: number, end: number, isCustom: boolean) => {
    setStartTime(start);
    setEndTime(end);
    setIsCustomDateSelected(isCustom);
    setSelectedDurationKey(key);
    dispatch(getPatientRecordedData({ patientKey, startTime: start, endTime: end }));
  };

  const handleRefresh = () => {
    console.log("Refresh action triggered");
    setRefreshTrigger((prev) => prev + 1);

    if (selectedDurationKey === 'custom_date') return; // Don't auto-refresh custom date

    if (selectedDurationKey === 'last_connection' && sensorData) {
      updateTimeRange('last_connection', sensorData.startTime, sensorData.endTime, false);
    } else {
      const duration = defaultDurations[selectedDurationKey] || 0;
      updateTimeRange(selectedDurationKey, Date.now() - duration, Date.now(), false);
    }
  };

  const handleRefreshPrint = () => {
    handleRefresh();
    setTimeout(() => {      
      handlePrint();   
    }, 2000);
     
  };


  const handleTimeChange = (start: number, end: number, isCustom: boolean) => {
    setStartTime(start);
    setEndTime(end);
    setIsCustomDateSelected(isCustom);
  };
  const selectedRecordedData = useSelector(
    selectPatientRecordedDataByKey(patientKey)
  )

  useEffect(() => {
    if (selectedDurationKey === 'last_connection' && sensorData) {
      updateTimeRange('last_connection', sensorData.startTime, sensorData.endTime, false);
    }
  }, [sensorData, selectedDurationKey, updateTimeRange]);



  function getMillisecondsFromHour(hour: number) {
    return hour * 60 * 60 * 1000
  }


  const { setFullScreenTitle } = useFullScreenContainerContext()

  const handleDownoad = useCallback(async () => {
    const { data } = await getRecordedDataFile(patientKey, startTime, endTime)
    if (!data) return
    const formattedData = data.sensorData.map(
      ({ createTimestamp, ...rest }) => ({
        createTimestamp: convertISTToLocal(createTimestamp) as string,
        ...rest
      })
    )
    const convertedToCSV = convertToCSV(formattedData)
    const blob = new Blob([convertedToCSV])
    const fileName = `${getRecordedFilename()}.csv`
    downloadFileFromBinaryData(blob, fileName)
  }, [endTime, patientData, patientKey, startTime])


  const isDisableButton = useMemo(() => {
    return (
      !patientKey ||
      startTime === 0 ||
      endTime === 0 ||
      !recordedData ||
      recordedData.length === 0
    )
  }, [endTime, patientKey, recordedData, startTime])

  useEffect(() => {
    setFullScreenTitle(
      <>
      </>
    )

  }, [isDisableButton, setFullScreenTitle])

  return (
    <RecordedDataTabContainer style={{ display: 'flex', justifyContent: 'flex-start', alignItems: 'flex-start', gap: '0' }}>
      <div style={{ display: 'flex', justifyContent: 'flex-start', alignItems: 'center', fontSize: '1.2rem' }}>
        <MoreOptionsMenu
          onDownload={handleDownoad}
          onPrint={handlePrint}
          onRefresh={handleRefresh}
          onRefreshPrint={handleRefreshPrint}
          disableDownloadPrint={!recordedData || recordedData.length === 0}
          disableRefresh={isCustomDateSelected}
        />

        &nbsp;&nbsp;
        <h2 style={{ marginTop: '0.5rem' }}>Recorded Vitals</h2> &nbsp;&nbsp;&nbsp;
        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
        <span
          className='timeLabel'
          style={{ fontWeight: 'bold' }}
        >
          Duration:&nbsp;&nbsp;&nbsp;
        </span>
        <DurationSelector
          key={refreshTrigger}
          patientKey={patientKey}
          selectedKey={selectedDurationKey}
          onTimeChange={updateTimeRange}
        />
      </div>
      <hr style={{ width: '100%', backgroundColor: 'grey' }} />
      <TimeContainer style={{ display: 'flex', justifyContent: 'flex-start', alignItems: 'center', marginBottom: '2.5rem' }}>
        <div>
          <span className='timeLabel'>Start Time: </span>
          <span style={{ fontSize: '1rem' }}>
            {dayjs(startTime).format('DD-MMM-YY HH:mm:ss')}
          </span>
        </div>
        <div>
          <span className='timeLabel'>End Time: </span>
          <span style={{ fontSize: '1rem' }}>
            {dayjs(endTime).format('DD-MMM-YY HH:mm:ss')}
          </span>
        </div>
      </TimeContainer>

      <MewsChartsContainer>
        <RecordedDataChart
          endTime={endTime}
          startTime={startTime}
          recordedData={recordedData}
          lineChartDataKey='mews'
          lineChartDataName='mews'
        />
        <RecordedDataChart
          endTime={endTime}
          startTime={startTime}
          recordedData={recordedData}
          lineChartDataKey='spo2'
          lineChartDataName='spo2'
        />
        <RecordedDataChart
          endTime={endTime}
          startTime={startTime}
          recordedData={recordedData}
          lineChartDataKey='pr'
          lineChartDataName='pr'
        />
        <RecordedDataChart
          endTime={endTime}
          startTime={startTime}
          recordedData={recordedData}
          lineChartDataKey='temp'
          lineChartDataName='temp'
        />
        <RecordedDataChart
          endTime={endTime}
          startTime={startTime}
          recordedData={recordedData}
          lineChartDataKey='resp'
          lineChartDataName='resp'
        />
        <RecordedDataChart
          endTime={endTime}
          startTime={startTime}
          recordedData={recordedData}
          lineChartDataName='bp'
          multiLineChartKey={['sys', 'dia']}
        />
      </MewsChartsContainer>
      <PrintContainer ref={contentToPrint}>
        <PrintWrapper>
          {patientData && (
            <PatientDataContainer>
              <PatientDataContentContainer
                style={{ textTransform: 'capitalize' }}
              >
                <h1>
                  {generateFullName(
                    patientData.title,
                    patientData.firstName,
                    patientData.lastName
                  )}
                </h1>
              </PatientDataContentContainer>
              <PatientDataContentContainer>
                <p>
                  <span>{patientData.age}</span>
                  <span> - </span>
                  <span>{patientData.sex}</span>
                  <span> | </span>
                  <span>{patientData.patientId}</span>
                </p>
              </PatientDataContentContainer>

              <TimeContainer>
                <div style={{ fontSize: '1rem' }}>
                  <span
                    className='timeLabel'
                    style={{ fontWeight: 'bold' }}
                  >
                    Duration:{' '}
                  </span>
                  <span>
                    {dayjs(startTime).format('DD/MM/YYYY HH:mm:ss')}
                  </span>
                  <span> - </span>
                  <span>
                    {dayjs(endTime).format('DD/MM/YYYY HH:mm:ss')}
                  </span>
                </div>
              </TimeContainer>
            </PatientDataContainer>
          )}

          <PrintMewsChartsContainer>
            <PrintRecordedDataChart
              endTime={endTime}
              startTime={startTime}
              recordedData={recordedData}
              lineChartDataKey='mews'
              lineChartDataName='mews'
            />
            <PrintRecordedDataChart
              endTime={endTime}
              startTime={startTime}
              recordedData={recordedData}
              lineChartDataKey='spo2'
              lineChartDataName='spo2'
            />
            <PrintRecordedDataChart
              endTime={endTime}
              startTime={startTime}
              recordedData={recordedData}
              lineChartDataKey='pr'
              lineChartDataName='pr'
            />
            <PrintRecordedDataChart
              endTime={endTime}
              startTime={startTime}
              recordedData={recordedData}
              lineChartDataKey='temp'
              lineChartDataName='temp'
            />
            <PrintRecordedDataChart
              endTime={endTime}
              startTime={startTime}
              recordedData={recordedData}
              lineChartDataKey='resp'
              lineChartDataName='resp'
            />
            <PrintRecordedDataChart
              endTime={endTime}
              startTime={startTime}
              recordedData={recordedData}
              lineChartDataName='bp'
              multiLineChartKey={['sys', 'dia']}
            />
          </PrintMewsChartsContainer>
        </PrintWrapper>
      </PrintContainer>
    </RecordedDataTabContainer>
  )
}

function convertToCSV(data: RecordedSensorDataForCsv[]): string {
  if (data.length === 0) return ''

  const headers = Object.keys(data[0]).filter(
    (header) => !['createTimestamp', 'patientKey'].includes(header)
  )
  headers.push('createTimestamp')

  const csvRows = [
    headers.join(','),
    ...data.map((row) =>
      headers
        .map(
          (header) =>
            `"${(row[header as keyof typeof row] || '').toString().replace(/"/g, '\\"')}"`
        )
        .join(',')
    ),
  ]

  return csvRows.join('\n')
}

function downloadFileFromBinaryData(
  blob: Blob | MediaSource,
  fileName: string
) {
  const downloadLink = document.createElement('a')
  downloadLink.href = URL.createObjectURL(blob)
  downloadLink.download = fileName
  document.body.appendChild(downloadLink)
  downloadLink.click()
  document.body.removeChild(downloadLink)
}
