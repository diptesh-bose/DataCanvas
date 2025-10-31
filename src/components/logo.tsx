import type { SVGProps } from 'react';

export function Logo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 256 256"
      aria-label="DataCanvas Logo"
      role="img"
      {...props}
    >
      <g fill="currentColor">
        <path d="M64,48v160h128v-160zM176,192h-96v-128h96z"></path>
        <path d="M48,32v192h160v-192zM192,208h-128v-160h128z"></path>
        <rect x="96" y="96" width="32" height="32"></rect>
        <rect x="128" y="128" width="32" height="32"></rect>
        <rect x="96" y="128" width="32" height="32" fillOpacity="0.5"></rect>
      </g>
    </svg>
  );
}
