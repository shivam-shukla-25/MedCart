import doloImage from '../../assets/images/dolo-650.png';
import './OrderItem.scss';

const OrderItem = ({ name, description }) => {
  return (
    <div className="order-item">
      {/* Product Image */}
      <div className="order-item__image">
        <img src={doloImage} alt={name} />
      </div>

      {/* Product Details */}
      <div className="order-item__details">
        <span className="order-item__name">{name}</span>
        <span className="order-item__description">{description}</span>
      </div>
    </div>
  );
};

export default OrderItem;
