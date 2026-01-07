import './ActionButtons.scss';

const ActionButtons = ({ onExploreMore, onTrackOrder }) => {
  return (
    <div className="action-buttons">
      <button
        className="action-buttons__btn action-buttons__btn--outline"
        onClick={onExploreMore}
      >
        Explore more
      </button>
      <button
        className="action-buttons__btn action-buttons__btn--primary"
        onClick={onTrackOrder}
      >
        Track Order
      </button>
    </div>
  );
};

export default ActionButtons;
