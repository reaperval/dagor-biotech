import { useState } from 'react';
import banner from '../assets/dagor-bg.jpg';

const VISIBLE_SHARE = 0.6;

export default function Banner() {
  const [ratio, setRatio] = useState(null);

  const handleLoad = ({ target }) => {
    setRatio(target.naturalWidth / (target.naturalHeight * VISIBLE_SHARE));
  };

  return (
    <a
      className="header__banner"
      href="#about"
      style={ratio ? { aspectRatio: ratio } : undefined}
    >
      <img src={banner} alt="DAGOR Solutions" onLoad={handleLoad} />
    </a>
  );
}