import './DeliveryDetails.scss';

const DeliveryDetails = ({
  addressType = 'Home',
  address = 'Singhal General store, Varun Path, Varun Nagar, JAIPUR, RAJASTHAN, 302020, India',
  deliveryDateStart = "25 Dec '25",
  deliveryDateEnd = "27 Dec '25"
}) => {
  return (
    <div className="delivery-details">
      <h3 className="delivery-details__heading">Delivering to</h3>
      <p className="delivery-details__type">{addressType}</p>
      <p className="delivery-details__address">{address}</p>
      <p className="delivery-details__date">
        Expected delivery date : {deliveryDateStart} - {deliveryDateEnd}
      </p>
    </div>
  );
};

export default DeliveryDetails;
