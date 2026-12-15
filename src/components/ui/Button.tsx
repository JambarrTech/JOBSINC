import Link from 'next/link';
import type { ButtonHTMLAttributes, CSSProperties, MouseEventHandler, ReactNode } from 'react';

interface BaseProps {
  variant?: 'solid' | 'outline';
  size?: 'md' | 'sm';
  style?: CSSProperties;
  children: ReactNode;
}
type LinkProps = BaseProps & {
  href: string;
  onClick?: MouseEventHandler<HTMLAnchorElement>;
};
type NativeProps = BaseProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof BaseProps> & { href?: undefined };

/** Bouton d'action : lien (si `href`) ou `<button>`. */
export function Button(props: LinkProps | NativeProps) {
  const { variant = 'solid', size = 'md', children, ...rest } = props;
  const className = ['btn', variant === 'outline' && 'btn--outline', size === 'sm' && 'btn--sm']
    .filter(Boolean)
    .join(' ');
  if (typeof rest.href === 'string') {
    const { href, style, onClick } = rest as LinkProps;
    return (
      <Link href={href} className={className} style={style} onClick={onClick}>
        {children}
      </Link>
    );
  }
  return (
    <button type="button" className={className} {...(rest as Omit<NativeProps, keyof BaseProps>)}>
      {children}
    </button>
  );
}
