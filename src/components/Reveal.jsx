import useInView from '../hooks/useInView.js';

export default function Reveal({ from = 'left', className = '', children }) {
  const [ref, isVisible] = useInView();
  const state = isVisible ? 'is-visible' : '';

  return (
    <div ref={ref} className={`reveal reveal--${from} ${state} ${className}`}>
      {children}
    </div>
  );
}
