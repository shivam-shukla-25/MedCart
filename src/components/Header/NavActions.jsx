import './NavActions.scss';

const NavActions = () => {
  return (
    <div className="nav-actions">
      {/* Login */}
      <div className="nav-actions__login">
        <svg className="nav-actions__icon" viewBox="0 0 21 21" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M10.5 11.375C12.6401 11.375 14.375 9.64013 14.375 7.5C14.375 5.35986 12.6401 3.625 10.5 3.625C8.35986 3.625 6.625 5.35986 6.625 7.5C6.625 9.64013 8.35986 11.375 10.5 11.375Z"
            stroke="#60096A"
            strokeWidth="1.5"
          />
          <path
            d="M4.375 17.375V16.625C4.375 14.2838 6.28375 12.375 8.625 12.375H12.375C14.7162 12.375 16.625 14.2838 16.625 16.625V17.375"
            stroke="#60096A"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
        <span className="nav-actions__label">Login</span>
      </div>

      {/* Cart */}
      <div className="nav-actions__cart">
        <svg className="nav-actions__icon" viewBox="0 0 21 21" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M1.75 1.75H3.5L5.25 12.25C5.25 12.9404 5.80964 13.5 6.5 13.5H16.25C16.9404 13.5 17.5 12.9404 17.5 12.25L19.25 5.25H4.375"
            stroke="#60096A"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="7" cy="17.5" r="1.25" stroke="#60096A" strokeWidth="1.5" />
          <circle cx="15.75" cy="17.5" r="1.25" stroke="#60096A" strokeWidth="1.5" />
        </svg>
        <span className="nav-actions__label">Cart</span>
      </div>

      {/* Become a seller */}
      <div className="nav-actions__seller">
        <span className="nav-actions__seller-icon">+</span>
        <span className="nav-actions__label">Become a seller</span>
      </div>

      {/* Menu dots */}
      <button className="nav-actions__menu">
        <span className="nav-actions__menu-dot"></span>
        <span className="nav-actions__menu-dot"></span>
        <span className="nav-actions__menu-dot"></span>
      </button>
    </div>
  );
};

export default NavActions;
