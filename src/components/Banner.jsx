import banner from '../assets/dagor-banner.jpg';

export default function Banner() {
  return (
    <a className="header__banner" href="#about">
      <img src={banner} alt="DAGOR Solutions" />
    </a>
  );
}