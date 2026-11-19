declare module 'next/link' {
  import React, { ComponentProps } from 'react';

  export interface LinkProps extends Omit<ComponentProps<'a'>, 'href'> {
    href: string | any;
    as?: string | any;
    replace?: boolean;
    scroll?: boolean;
    shallow?: boolean;
    passHref?: boolean;
    prefetch?: boolean;
    locale?: string | false;
    legacyBehavior?: boolean;
    children?: React.ReactNode;
  }

  const Link: React.ForwardRefExoticComponent<
    LinkProps & React.RefAttributes<HTMLAnchorElement>
  >;

  export default Link;
}
