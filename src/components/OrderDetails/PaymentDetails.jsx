import './PaymentDetails.scss';

const PaymentDetails = ({
  paymentMethod = 'UPI',
  accountName = 'Slice cc (XX9395)',
  transactionId = '123456789012345',
  paymentDate = "29 Dec '25 8:10 PM"
}) => {
  return (
    <div className="payment-details">
      <h4 className="payment-details__heading">Paid via {paymentMethod}</h4>
      <p className="payment-details__from">From : {accountName}</p>
      <p className="payment-details__txn-id">Txn ID : {transactionId}</p>
      <p className="payment-details__date">Date : {paymentDate}</p>
    </div>
  );
};

export default PaymentDetails;
