import prescriptionImage from '../../assets/images/prescription.png';
import './PrescriptionCard.scss';

const PrescriptionCard = () => {
  return (
    <div className="prescription-card">
      <div className="prescription-card__content">
        <div className="prescription-card__image">
          <img src={prescriptionImage} alt="Prescription" />
        </div>
        <p className="prescription-card__text">
          We're reviewing your prescription now to confirm your order
        </p>
      </div>
    </div>
  );
};

export default PrescriptionCard;
