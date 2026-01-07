import './SuccessIcon.scss';

const SuccessIcon = () => {
  return (
    <div className="success-icon">
      <svg viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="30" cy="30" r="29.5" fill="white" stroke="#E3E3E3" />
        <path
          d="M18 30L26 38L42 22"
          stroke="#037354"
          strokeWidth="6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
};

export default SuccessIcon;
