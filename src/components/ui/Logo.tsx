import { Link } from 'react-router-dom';
import logoSrc from '../../assets/logo-transparent.png';

interface LogoProps {
  className?: string;
  size?: 'small' | 'default' | 'large';
  variant?: 'light' | 'dark';
}

export default function Logo({ className = '', size = 'default' }: LogoProps) {
  const sizeClasses = {
    small: 'h-9 md:h-10',
    default: 'h-11 md:h-14',
    large: 'h-24 md:h-32',
  };

  return (
    <Link to="/" className={`inline-flex items-center ${className}`}>
      <img
        src={logoSrc}
        alt="London Glazing & Construction Ltd"
        className={`${sizeClasses[size]} w-auto object-contain`}
      />
    </Link>
  );
}
