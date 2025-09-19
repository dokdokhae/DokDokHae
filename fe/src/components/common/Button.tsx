import './button.css';

export interface ButtonProps {
  /** Is this the principal call to action on the page? */
  primary?: boolean;
  /** Is this the secondary button? */
  secondary?: boolean;
  /** Is this the third button? */
  third?: boolean;
  /** What background color to use */
  backgroundColor?: string;
  /** How large should the button be? */
  size?: 'small' | 'medium' | 'large';
  /** Button contents */
  label?: string;
  /** Optional click handler */
  onClick?: () => void;
  /** Is this the nonactive button? */
  nonactive?: boolean;
  /** Custom content (for icons, etc.) */
  children?: React.ReactNode;
  /** Custom style */
  style?: React.CSSProperties;
}

/** Primary UI component for user interaction */
export const Button = ({
  primary = false,
  secondary = false,
  third = false,
  size = 'medium',
  backgroundColor,
  label,
  nonactive = false,
  children,
  ...props
}: ButtonProps) => {
  const getMode = () => {
    if (primary) return 'button--primary';
    if (secondary) return 'button--secondary';
    if (third) return 'button--third';
    return 'button--primary';
  };

  return (
    <button
      type="button"
      className={['button', `button--${size}`, getMode(), nonactive && 'button--primary-nonactive'].join(' ')}
      disabled={nonactive}
      style={{ backgroundColor }}
      {...props}
    >
      {children || label}
    </button>
  );
};
