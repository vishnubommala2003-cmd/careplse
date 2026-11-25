import React from 'react';
import Badge from '../../../../components/Shared/Badge/Badge';
import './PaymentStatusBadge.css';

export function PaymentStatusBadge({ status, size = 'sm' }) {
  let variant = 'default';
  const cleanStatus = status || 'Not Initiated';

  switch (cleanStatus) {
    case 'Not Initiated':
      variant = 'not-initiated';
      break;
    case 'Payment Pending':
      variant = 'payment-pending';
      break;
    case 'Payment Processing':
      variant = 'payment-processing';
      break;
    case 'Payment Successful':
      variant = 'payment-successful';
      break;
    case 'Payment Failed':
      variant = 'payment-failed';
      break;
    case 'Payment Cancelled':
      variant = 'payment-cancelled';
      break;
    default:
      variant = 'default';
  }

  return (
    <span className={`payment-status-badge badge-${variant} size-${size}`}>
      {cleanStatus}
    </span>
  );
}

export default PaymentStatusBadge;
