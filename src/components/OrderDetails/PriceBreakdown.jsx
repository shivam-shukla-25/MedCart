import './PriceBreakdown.scss';

const PriceBreakdown = ({ pricing }) => {
  const {
    itemTotal,
    handlingCharges,
    totalDiscount,
    couponCode,
    medcartCredits,
    shippingFee,
    amountPaid
  } = pricing;

  return (
    <div className="price-breakdown">
      {/* Item Total */}
      <div className="price-breakdown__row">
        <span className="price-breakdown__label">Item total (MRP)</span>
        <span className="price-breakdown__value">₹{itemTotal.toFixed(2)}</span>
      </div>

      {/* Handling Charges */}
      <div className="price-breakdown__row">
        <span className="price-breakdown__label">Handling charges</span>
        <span className="price-breakdown__value price-breakdown__value--strikethrough">₹{handlingCharges}</span>
      </div>

      {/* Total Discount */}
      <div className="price-breakdown__row">
        <span className="price-breakdown__label price-breakdown__label--discount">Total Discount:</span>
        <span className="price-breakdown__value price-breakdown__value--discount">-₹{totalDiscount}</span>
      </div>

      {/* Coupon Code */}
      <div className="price-breakdown__row">
        <span className="price-breakdown__label price-breakdown__label--discount">Coupon Code</span>
        <span className="price-breakdown__value price-breakdown__value--discount">-₹{couponCode}</span>
      </div>

      {/* Medcart Credits */}
      <div className="price-breakdown__row">
        <span className="price-breakdown__label price-breakdown__label--discount">Medcart Credits</span>
        <span className="price-breakdown__value price-breakdown__value--discount">-₹{medcartCredits}</span>
      </div>

      {/* Shipping Fee */}
      <div className="price-breakdown__row">
        <span className="price-breakdown__label">Shipping fee</span>
        <span className="price-breakdown__value">₹{shippingFee}</span>
      </div>

      {/* Divider */}
      <hr className="price-breakdown__divider" />

      {/* Amount Paid */}
      <div className="price-breakdown__total-row">
        <span className="price-breakdown__total-label">Amount paid</span>
        <span className="price-breakdown__total-value">₹{amountPaid.toFixed(2)}*</span>
      </div>
    </div>
  );
};

export default PriceBreakdown;
