import Logo from './Logo';
import LocationSelector from './LocationSelector';
import SearchBar from './SearchBar';
import NavActions from './NavActions';
import './Header.scss';

const Header = () => {
  return (
    <header className="header">
      <Logo />
      <div className="header__divider" />
      <LocationSelector />
      <SearchBar />
      <NavActions />
    </header>
  );
};

export default Header;
