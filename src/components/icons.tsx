import type { SVGProps } from 'react';

export const Icons = {
  logo: (props: SVGProps<SVGSVGElement>) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <circle cx="11" cy="11" r="2" />
      <circle cx="18" cy="12" r="2" />
      <circle cx="6" cy="12" r="2" />
      <path d="M16 16.5c-1.5 0-3-1-3-2.5v-4" />
      <path d="M8 16.5c1.5 0 3-1 3-2.5v-4" />
      <path d="M12 18c-3 0-5-2-5-5" />
      <path d="M12 18c3 0 5-2 5-5" />
    </svg>
  ),
};
