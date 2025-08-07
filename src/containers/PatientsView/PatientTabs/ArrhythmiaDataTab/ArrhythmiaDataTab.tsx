import { CheckOutlined, CloseOutlined, PrinterFilled, ArrowLeftOutlined } from '@ant-design/icons'
import {
  Badge,
  Breadcrumb,
  Button,
  Spin,
  Table,
} from 'antd'
import { ColumnsType } from 'antd/es/table'
import dayjs from 'dayjs'
import html2canvas from 'html2canvas'
import { useEffect, useMemo, useState } from 'react'
import { useQuery } from 'react-query'
import { useDispatch, useSelector } from 'react-redux'

import { EcgArrhythmiaChart } from '../../../../components/Charts/EcgArrhythmiaChart'
import { useFullScreenContainerContext } from '../../../../components/FullScreenContainer/FullScreenContainer'
import {
  formatDateFromUTCString
} from '../../../../helpers/Timezone'
import {
  selectPatientRecordedDataByKey,
} from '../../../../state/recordedData/recordedDataReducer'
import { useLazyGetRecordedEcgArrhythmiaSignalsQuery } from '../../../../state/recordedEcgArrhythmiaSignals/api'
import {
  getPatientRecordedEcgArrhythmiaWindow,
  selectPatientRecordedEcgArrhythmiaWindowByKey,
} from '../../../../state/recordedEcgArrhythmiaWindow/recordedEcgArrhythmiaWindowReducer'
import { PatientRecordedEcgArrhythmiaWindowType } from '../../../../state/recordedEcgArrhythmiaWindow/types'
import { usePatientTabContext } from '../../PatientTabs'
import { selectPatientByKey } from '../../../../state/patient/patientReducer'
import { selectHospitalName } from '../../../../state/auth/authReducer'
import {
  BreadcrumbContainer,
  DurationControlContainer,
  EcgChartWrapper,
  EcgChartsContainer,
  EcgContentContainer,
  EcgHeaderContainer,
  LoadingContainer,
  LoadingContent,
  LoadingText,
  RecordedDataTabContainer,
  TimeContainer,
} from './ArrhythmiaDataTabStyle'

import DurationSelector from '../RecordedVitalsTab/DurationSelector';
import MoreOptionsMenu from './MoreOptionsMenu';
import { getSensorConnection } from '../../../../state/recordedData/api'


const defaultDurations: Record<string, number> = {
  last_connection: 0,
  last_1h: 1 * 60 * 60 * 1000,
  last_6h: 6 * 60 * 60 * 1000,
  last_12h: 12 * 60 * 60 * 1000,
  last_24h: 24 * 60 * 60 * 1000
};



type RecordedDataTabProp = {
  patientKey: string
}

export default function ArrhythmiaDataTab({ patientKey }: RecordedDataTabProp) {

  const [ecgView, setEcgView] = useState<'window' | 'signal'>('window')
  const [selectedWindow, setSelectedWindow] =
    useState<PatientRecordedEcgArrhythmiaWindowType | null>(null)

  const [selectedDurationKey, setSelectedDurationKey] = useState<string>('last_connection');
  const [startTime, setStartTime] = useState<number>(new Date().getTime() - defaultDurations['last_connection']);
  const [endTime, setEndTime] = useState<number>(new Date().getTime());
  const [refreshTrigger, setRefreshTrigger] = useState(0);
  const [isCustomDateSelected, setIsCustomDateSelected] = useState(false);

  const { size } = usePatientTabContext()

  const patientData = useSelector(selectPatientByKey(patientKey))
  const hospitalName = useSelector(selectHospitalName)

  const dispatch = useDispatch()

  const { data: sensorData } = useQuery(
    ['sensorConnection', patientKey],
    () => getSensorConnection(patientKey),
    { enabled: selectedDurationKey === 'last_connection', staleTime: 5000 }
  );

  useEffect(() => {

    dispatch(getPatientRecordedEcgArrhythmiaWindow({ patientKey, startTime, endTime }))

  }, [dispatch, patientKey, startTime, endTime, refreshTrigger])

  const selectedRecordedData = useSelector(
    selectPatientRecordedDataByKey(patientKey)
  )
  const recordedData = selectedRecordedData?.patientRecordedData

  const selectedRecordedEcgArrhythmiaWindow = useSelector(
    selectPatientRecordedEcgArrhythmiaWindowByKey(patientKey)
  )

  const [trigger, result] = useLazyGetRecordedEcgArrhythmiaSignalsQuery()

  const signals = useMemo(() => {
    if (result.isFetching) return []
    const resultSignals: any = result.data ? result.data.data.signals.map(({ value }) => value) : []
    console.log('resultSignals ', resultSignals)
    return resultSignals;
  }, [result])


  const updateTimeRange = (key: string, start: number, end: number, isCustom: boolean) => {
    setStartTime(start);
    setEndTime(end);
    setIsCustomDateSelected(isCustom);
    setSelectedDurationKey(key);
  };

  useEffect(() => {
    if (selectedDurationKey === 'last_connection' && sensorData) {
      updateTimeRange('last_connection', sensorData.startTime, sensorData.endTime, false);
    }
  }, [sensorData, selectedDurationKey, updateTimeRange]);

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


  const { setFullScreenTitle } = useFullScreenContainerContext()

  const onGoBack = () => {
    setEcgView('window')
  }


  const windowColumns: ColumnsType<PatientRecordedEcgArrhythmiaWindowType> = [
    {
      title: 'Detected At',
      dataIndex: 'created_at',
      key: 'created_at',
      render: (created_at) => dayjs(created_at).utc().format('DD-MMM-YY HH:mm:ss'),
    },
    { title: 'RR Avg', dataIndex: 'rr_avg', key: 'rr_avg' },
    { title: 'RR IQR', dataIndex: 'rr_iqr', key: 'rr_iqr' },
    { title: 'RR Median', dataIndex: 'rr_median', key: 'rr_median' },
    { title: 'RR Range', dataIndex: 'rr_range', key: 'rr_range' },
    { title: 'RR Std', dataIndex: 'rr_std', key: 'rr_std' },
    { title: 'RR Sum', dataIndex: 'rr_sum', key: 'rr_sum' },
    {
      title: 'Detected',
      dataIndex: 'detected',
      key: 'detected',
      render: (detected) => (
        <Badge>
          {detected ? (
            <CheckOutlined className='w-4 h-4' />
          ) : (
            <CloseOutlined className='w-4 h-4' />
          )}
        </Badge>
      ),
    },
  ]

  const generatePatientDetails = (patientData: any, selectedWindow: any): any[] => {
    return [
      {
        label: 'Patient Name',
        value: `${patientData?.title || ''} ${patientData?.firstName || ''} ${patientData?.lastName || ''}`.trim() || 'N/A'
      },
      {
        label: 'DOB',
        value: patientData?.dob ? dayjs(patientData.dob).format('DD-MMM-YY') : 'N/A'
      },
      {
        label: 'Age',
        value: patientData?.age ?? 'N/A'
      },
      {
        label: 'Doctor',
        value: patientData?.assignedDoctor ?? 'N/A'
      },
      {
        label: 'Detected At',
        value: selectedWindow?.created_at ? formatDateFromUTCString(selectedWindow.created_at) : 'N/A'
      }
    ];
  };

  const generateHTMLContent = (fileName: any, patientDetails: any, imgData: any, hospitalName: any): any => `
  <!DOCTYPE html>
  <html lang="en">
  <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>${fileName}</title>
      <style>
          @page { margin: 0; }
          body { font-family: Arial, sans-serif; margin: 0; padding: 0; display: flex; flex-direction: column; align-items: center; font-size: 14px; background-color: #f4f7f9; color: #333; }
          .header { width: 100%; background: linear-gradient(135deg, #37474F, #607D8B); color: white; text-align: center; padding: 20px 0; position: fixed; top: 0; left: 0; font-size: 24px; font-weight: bold; text-transform: uppercase; box-shadow: 0px 6px 12px rgba(0, 0, 0, 0.3), 0px 3px 6px rgba(0, 0, 0, 0.2) inset; text-shadow: 2px 2px 5px rgba(0, 0, 0, 0.3);}
          .content { width: 90%; display: flex; flex-direction: column; align-items: center; margin-top: 100px; }
          .details-container { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; width: 100%; margin-top: 15px; }
          .details { background-color: white; padding: 12px; border-radius: 8px; box-shadow: 0px 2px 5px rgba(0, 0, 0, 0.1); }
          .chart { width: 100%; display: flex; align-items: center; justify-content: center; height: 50vh; }
          .chart img { max-width: 100%; height: auto; border-radius: 8px; box-shadow: 0px 2px 5px rgba(0, 0, 0, 0.1); }
          .footer { width: 90%; max-width: 800px; display: flex; justify-content: center; align-items: center; padding: 12px 20px; background-color: white; border-top: 2px solid #ddd; position: fixed; bottom: 0; left: 50%; transform: translateX(-50%); text-align: center; font-size: 13px; color: #555; box-shadow: 0px -2px 5px rgba(0, 0, 0, 0.1); border-radius: 8px 8px 0 0; }
          .footer-content { display: flex; justify-content: space-between; width: 100%; }
          .footer-left { text-align: left; }
          .footer-right { text-align: right; }
      </style>
  </head>
  <body>
      <div class="header">Arrhythmia Report</div>
      <div class="content">
           <div class="details-container">
    ${patientDetails.map((detail: any, index: any) => { let cell = index === 4 ? 6 : index + (index > 4 ? 1 : 0); return `<div class="details" style="grid-column: ${(cell % 3) + 1}; grid-row: ${Math.floor(cell / 3) + 1};">${detail.label.toString().trim() && detail.value.toString().trim() ? `<strong>${detail.label}:</strong> ${detail.value}` : ''}</div>`; }).join('')}
</div>
          <div class="chart"><img src="${imgData}" alt="Arrhythmia Chart" /></div>
      </div>
      <div class="footer">
          <div class="footer-content">
              <div class="footer-left">Printed on ${new Date().toLocaleString()}</div>
              <div class="footer-right">${hospitalName}</div>
          </div>
      </div>
  </body>
  </html>`;

  const openPrintWindow = (content: any, fileName: any): void => {
    const printWindow = window.open('', '_blank', 'width=900,height=600');
    if (!printWindow) {
      alert('Popup blocked! Please allow popups for this site.');
      return;
    }
    printWindow.document.write(content);
    printWindow.document.close();
    printWindow.focus();
    setTimeout(() => { printWindow.print(); printWindow.close(); }, 50);
  };

  const handlePrint = (): void => {
    const printableSignals = document.getElementById('printable-signals');
    if (!printableSignals) return;

    html2canvas(printableSignals, { scale: 2 })
      .then((canvas: any) => {
        const imgData = canvas.toDataURL('image/png');
        const patientDetails = generatePatientDetails(patientData, selectedWindow);
        const fileName = `${patientData?.firstName}_${patientData?.lastName}_Arrhythmia_Report`;
        const htmlContent = generateHTMLContent(fileName, patientDetails, imgData, hospitalName);
        openPrintWindow(htmlContent, fileName);
      })
      .catch((error: any) => {
        console.error('Error generating print preview:', error);
        alert('An error occurred while preparing the print. Please try again.');
      });
  };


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
    setEcgView('window')
  }, []);

  useEffect(() => {
    setFullScreenTitle(
      <>
        <Button
          type='primary'
          style={{ display: ecgView === 'signal' ? 'block' : 'none', marginRight: 'auto' }}
          icon={<ArrowLeftOutlined />}
          onClick={onGoBack}
        >
          Go Back
        </Button>
      </>
    )

  }, [isDisableButton, setFullScreenTitle, ecgView])

  return (
    <RecordedDataTabContainer style={{ display: 'flex', justifyContent: 'flex-start', alignItems: 'flex-start', gap: '0' }}>
      <div style={{ display: 'flex', justifyContent: 'flex-start', alignItems: 'center', fontSize: '1.2rem' }}>
        <MoreOptionsMenu
          onPrint={handlePrint}
          onRefresh={handleRefresh}
          disablePrint={ecgView !== 'signal' ? true : false}
          disableRefresh={isCustomDateSelected || (ecgView !== 'signal' ? false : true)}
        />


        &nbsp;&nbsp;
        <h2 style={{ marginTop: '0.5rem' }}>Recorded Arrhythmia</h2> &nbsp;&nbsp;&nbsp;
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
          disabled={ecgView === 'signal'}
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

      <EcgContentContainer>
        {ecgView === 'window' && (
          <Table
            columns={windowColumns}
            dataSource={selectedRecordedEcgArrhythmiaWindow?.patientRecordedEcgArrhythmiaWindow}
            loading={false}
            rowKey={(record) => record.id}
            onRow={(record) => ({
              onClick: () => {
                setEcgView('signal')
                setSelectedWindow(record)
                if (
                  result.originalArgs?.ecgWindowId !== record.id &&
                  patientKey
                ) {
                  trigger({ patientKey, ecgWindowId: record.id })
                }
              },
            })}
            scroll={{ y: '0' }}
            className='pageDataTable clickable'
            pagination={{
              position: ['topLeft'],
              pageSizeOptions: [10, 20, 50],
              defaultPageSize: 10,
              showSizeChanger: true,
            }}
          />
        )}

        {selectedWindow && ecgView === 'signal' && (
          <EcgHeaderContainer>
            <div>
              <strong>Detected At: </strong>
              {dayjs(selectedWindow.created_at).utc().format('DD-MMM-YY HH:mm:ss')}             
            </div>
            <div>
              <strong>RR Avg: </strong>
              {selectedWindow.rr_avg}
            </div>
            <div>
              <strong>RR IQR: </strong>
              {selectedWindow.rr_iqr}
            </div>
            <div>
              <strong>RR Median: </strong>
              {selectedWindow.rr_median}
            </div>
            <div>
              <strong>RR Range: </strong>
              {selectedWindow.rr_range}
            </div>
            <div>
              <strong>RR Std: </strong>
              {selectedWindow.rr_std}
            </div>
            <div>
              <strong>RR Sum: </strong>
              {selectedWindow.rr_sum}
            </div>
            <div>
              <strong>Detected: </strong>
              {selectedWindow.detected ? (
                <Badge>
                  <CheckOutlined className='w-4 h-4' />
                </Badge>
              ) : (
                <Badge>
                  <CloseOutlined className='w-4 h-4' />
                </Badge>
              )}
            </div>
          </EcgHeaderContainer>
        )}

        {ecgView === 'signal' &&
          (result.isFetching ? (
            <LoadingContainer>
              <LoadingContent>
                <Spin size='large' />
                <LoadingText>Loading ECG Signals...</LoadingText>
              </LoadingContent>
            </LoadingContainer>
          ) : (
            <EcgChartsContainer id='printable-signals'>
              <EcgChartWrapper>
                <EcgArrhythmiaChart signals={signals} offset={0} duration={20} />
              </EcgChartWrapper>
              <EcgChartWrapper>
                <EcgArrhythmiaChart signals={signals} offset={20} duration={20} />
              </EcgChartWrapper>
              <EcgChartWrapper>
                <EcgArrhythmiaChart signals={signals} offset={40} duration={20} />
              </EcgChartWrapper>
            </EcgChartsContainer>
          ))}
      </EcgContentContainer>
    </RecordedDataTabContainer>
  )
}