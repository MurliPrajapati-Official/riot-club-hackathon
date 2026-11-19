import React from 'react'
import { Link as RouterLink } from 'react-router-dom'

export default function Link({ href, to, children, ...props }) {
  const destination = href || to || '/'
  if (
    typeof destination === 'string' &&
    (destination.startsWith('http://') ||
      destination.startsWith('https://') ||
      destination.startsWith('mailto:') ||
      destination.startsWith('tel:') ||
      destination.startsWith('//'))
  ) {
    return (
      <a href={destination} {...props}>
        {children}
      </a>
    )
  }
  return (
    <RouterLink to={destination} {...props}>
      {children}
    </RouterLink>
  )
}
