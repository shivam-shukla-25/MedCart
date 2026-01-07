import medcartLogo from '../../assets/images/medcart-logo.png';
import './Logo.scss';

const Logo = () => {
  return (
    <div className="logo">
      <img
        src={medcartLogo}
        alt="MedCart"
        className="logo__image"
      />
    </div>
  );
};

export default Logo;
