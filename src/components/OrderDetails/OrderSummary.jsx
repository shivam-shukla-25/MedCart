import OrderItem from './OrderItem';
import PriceBreakdown from './PriceBreakdown';
import SavingsBanner from './SavingsBanner';
import './OrderSummary.scss';

const OrderSummary = ({
  items = [{ name: 'Dolo 500 Tablet', description: 'Pain killer' }],
  moreItemsCount = 4,
  pricing = {
    itemTotal: 4274.43,
    handlingCharges: 45,
    totalDiscount: 50,
    couponCode: 70,
    medcartCredits: 70,
    shippingFee: 12,
    amountPaid: 1999.00,
    totalSavings: 577.00
  }
}) => {
  return (
    <div className="order-summary">
      <h3 className="order-summary__heading">Order Summary</h3>

      {/* Items Section */}
      <div>
        <p className="order-summary__items-label">Items</p>

        <div className="order-summary__items-container">
          {items.map((item, index) => (
            <OrderItem key={index} name={item.name} description={item.description} />
          ))}

          {moreItemsCount > 0 && (
            <p className="order-summary__more-items">+{moreItemsCount} More items</p>
          )}
        </div>
      </div>

      {/* Price Breakdown */}
      <PriceBreakdown pricing={pricing} />

      {/* Savings Banner */}
      <SavingsBanner amount={pricing.totalSavings} />

      {/* Disclaimer */}
      <p className="order-summary__disclaimer">
        *Prices shown on the page are indicative, inclusive of all taxes and may slightly vary once the final bill.....{' '}
        <a href="#">See more</a>
      </p>
    </div>
  );
};

export default OrderSummary;
