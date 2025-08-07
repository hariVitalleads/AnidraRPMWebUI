import { Collapse, CollapseProps } from 'antd'
import React from 'react'
import '../../styles/antd/collapseStyle.css'
import { TabEmptyText } from '../PatientsView/PatientsViewStyle'
import { ReactComponent as WarningIconFilled } from '../../assets/Icons_Warning Fill.svg'
import { ReactComponent as CriticalconFilled } from '../../assets/Icons_ Critical Fill.svg'
import { ReactComponent as UrgentIconFilled } from '../../assets/Icons_Urgent Fill.svg'
import {
  AlertCollapseContainer,
  AlertCollapseContentContainer,
  AlertCollapseEnd,
  AlertCollapseTitle,
  StyledAlertIcon,
  alertPanelStyle,
} from './SinglePatientAlertsCollapseStyle'
import { SinglePatientAlertDataType } from '../../state/singlePatientAlert/types'

type AlertTabProps = {
  size?: 'small' | 'middle' | 'large'
  alertsData: SinglePatientAlertDataType[]
}

function SinglePatientAlertsCollapse({ size, alertsData }: AlertTabProps) {
  const alertsLength = alertsData?.length
  if (!alertsLength || !alertsData)
    return <TabEmptyText>No Alerts Data</TabEmptyText>
  const alertTypeIcons = {
    Urgent: UrgentIconFilled,
    Warning: WarningIconFilled,
    Critical: CriticalconFilled,
  }

  const AlertIcon = ({
    alertType,
  }: {
    alertType: 'Warning' | 'Critical' | 'Urgent'
  }) => {
    return (
      <StyledAlertIcon
        iconsize={size}
        component={alertTypeIcons[alertType!]}
        type={alertType}
      />
    )
  }

  const divider = size === 'small' ? <br /> : '-'

  const alertItems: CollapseProps['items'] = alertsData.map((alert) => {
    return {
      key: alert.alertId,
      label: (
        <AlertCollapseTitle size={size}>
          <span>
            <AlertIcon alertType={alert.type} />
            <span>
              {`${alert.type} Individual Alert`} {divider} {alert.status}
            </span>
          </span>
          <span style={{ textAlign: 'end' }}>
            <AlertCollapseEnd>
              <span>{alert.createTimestamp}</span>
            </AlertCollapseEnd>
          </span>
        </AlertCollapseTitle>
      ),
      children: (
        <AlertCollapseContentContainer size={size}>
          {alert.message}
        </AlertCollapseContentContainer>
      ),
      className: alert.type,
      style: alertPanelStyle(alert.type),
    }
  })

  return (
    <AlertCollapseContainer>
      <Collapse
        size={size}
        accordion
        bordered={false}
        className='alertAccordion'
        items={alertItems}
      />
    </AlertCollapseContainer>
  )
}

export default SinglePatientAlertsCollapse
