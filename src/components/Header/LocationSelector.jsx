import './LocationSelector.scss';

const LocationSelector = () => {
  return (
    <>
      {/* Delivery to text */}
      <p className="location-selector__label">
        Delivery to
      </p>

      {/* Bengaluru, 560102 text */}
      <p className="location-selector__value">
        Bengaluru, 560102
      </p>

      {/* Chevron down icon - mynaui:chevron-down-solid */}
      <div className="location-selector__chevron">
        <svg
          width="21"
          height="21"
          viewBox="0 0 21 21"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M10.5 13.125C10.3312 13.1252 10.1641 13.0921 10.0085 13.0277C9.85299 12.9633 9.71218 12.8689 9.59414 12.75L5.46914 8.625C5.22871 8.38457 5.09375 8.0587 5.09375 7.71875C5.09375 7.3788 5.22871 7.05293 5.46914 6.8125C5.70957 6.57207 6.03544 6.43711 6.37539 6.43711C6.71534 6.43711 7.04121 6.57207 7.28164 6.8125L10.5 10.0309L13.7184 6.8125C13.9588 6.57207 14.2847 6.43711 14.6246 6.43711C14.9646 6.43711 15.2904 6.57207 15.5309 6.8125C15.7713 7.05293 15.9063 7.3788 15.9063 7.71875C15.9063 8.0587 15.7713 8.38457 15.5309 8.625L11.4059 12.75C11.2878 12.8689 11.147 12.9633 10.9915 13.0277C10.8359 13.0921 10.6688 13.1252 10.5 13.125Z"
            fill="#682973"
          />
        </svg>
      </div>
    </>
  );
};

export default LocationSelector;
