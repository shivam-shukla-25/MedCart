import SuccessIcon from './SuccessIcon';
import PrescriptionCard from './PrescriptionCard';
import confettiImage from '../../assets/images/confetti.png';
import './OrderSuccessSection.scss';

const OrderSuccessSection = ({ orderNumber = '122334455' }) => {
  return (
    <section className="order-success">
      {/* Confetti decoration */}
      <div className="order-success__confetti">
        <img src={confettiImage} alt="Confetti" />
      </div>

      {/* Success Icon */}
      <SuccessIcon />

      {/* Success Text */}
      <p className="order-success__great-job">Great Job</p>

      {/* Order Number */}
      <h1 className="order-success__title">
        Your Order No. {orderNumber} is Placed
      </h1>

      {/* Subtitle */}
      <p className="order-success__subtitle">
        We will notify you once this order gets confirmed and send your updates thereafter
      </p>

      {/* Prescription Card */}
      <PrescriptionCard />
    </section>
  );
};

export default OrderSuccessSection;
