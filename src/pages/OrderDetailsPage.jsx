import { Header } from '../components/Header';
import { OrderSuccessSection } from '../components/OrderSuccess';
import {
  DeliveryDetails,
  OrderSummary,
  PaymentDetails,
  ActionButtons
} from '../components/OrderDetails';
import './OrderDetailsPage.scss';

const OrderDetailsPage = () => {
  const handleExploreMore = () => {
    console.log('Explore more clicked');
  };

  const handleTrackOrder = () => {
    console.log('Track order clicked');
  };

  const orderData = {
    orderNumber: '122334455',
    delivery: {
      addressType: 'Home',
      address: 'Singhal General store, Varun Path, Varun Nagar, JAIPUR, RAJASTHAN, 302020, India',
      deliveryDateStart: "25 Dec '25",
      deliveryDateEnd: "27 Dec '25"
    },
    items: [
      { name: 'Dolo 500 Tablet', description: 'Pain killer' }
    ],
    moreItemsCount: 4,
    pricing: {
      itemTotal: 4274.43,
      handlingCharges: 45,
      totalDiscount: 50,
      couponCode: 70,
      medcartCredits: 70,
      shippingFee: 12,
      amountPaid: 1999.00,
      totalSavings: 577.00
    },
    payment: {
      method: 'UPI',
      accountName: 'Slice cc (XX9395)',
      transactionId: '123456789012345',
      date: "29 Dec '25 8:10 PM"
    }
  };

  return (
    <div className="order-details-page">
      <Header />

      <main className="order-details-page__main">
        {/* Left Section - Order Success */}
        <div className="order-details-page__left">
          <OrderSuccessSection orderNumber={orderData.orderNumber} />
        </div>

        {/* Right Section - Order Details Sidebar */}
        <aside className="order-details-page__right">
          <div className="order-details-page__content">
            <DeliveryDetails
              addressType={orderData.delivery.addressType}
              address={orderData.delivery.address}
              deliveryDateStart={orderData.delivery.deliveryDateStart}
              deliveryDateEnd={orderData.delivery.deliveryDateEnd}
            />

            <OrderSummary
              items={orderData.items}
              moreItemsCount={orderData.moreItemsCount}
              pricing={orderData.pricing}
            />

            <PaymentDetails
              paymentMethod={orderData.payment.method}
              accountName={orderData.payment.accountName}
              transactionId={orderData.payment.transactionId}
              paymentDate={orderData.payment.date}
            />
          </div>

          <div className="order-details-page__buttons">
            <ActionButtons
              onExploreMore={handleExploreMore}
              onTrackOrder={handleTrackOrder}
            />
          </div>
        </aside>
      </main>
    </div>
  );
};

export default OrderDetailsPage;
