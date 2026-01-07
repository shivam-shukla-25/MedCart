import './SavingsBanner.scss';

const SavingsBanner = ({ amount }) => {
  return (
    <>
      <svg width="0" height="0" style={{ position: 'absolute' }}>
        <defs>
          <clipPath id="wave-clip" clipPathUnits="objectBoundingBox">
            <path d="M0,0.15
              Q0.025,0.05 0.05,0.15
              Q0.075,0.25 0.1,0.15
              Q0.125,0.05 0.15,0.15
              Q0.175,0.25 0.2,0.15
              Q0.225,0.05 0.25,0.15
              Q0.275,0.25 0.3,0.15
              Q0.325,0.05 0.35,0.15
              Q0.375,0.25 0.4,0.15
              Q0.425,0.05 0.45,0.15
              Q0.475,0.25 0.5,0.15
              Q0.525,0.05 0.55,0.15
              Q0.575,0.25 0.6,0.15
              Q0.625,0.05 0.65,0.15
              Q0.675,0.25 0.7,0.15
              Q0.725,0.05 0.75,0.15
              Q0.775,0.25 0.8,0.15
              Q0.825,0.05 0.85,0.15
              Q0.875,0.25 0.9,0.15
              Q0.925,0.05 0.95,0.15
              Q0.975,0.25 1,0.15
              L1,1 L0,1 Z" />
          </clipPath>
        </defs>
      </svg>
      <div className="savings-banner">
        <span className="savings-banner__icon">🎉</span>
        <p className="savings-banner__text">
          You saved ₹{amount.toFixed(2)} on this order!
        </p>
      </div>
    </>
  );
};

export default SavingsBanner;
