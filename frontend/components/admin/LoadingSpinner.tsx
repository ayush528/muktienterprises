'use client';

interface LoadingSpinnerProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

const sizes = {
  sm: 'w-5 h-5 border-2',
  md: 'w-8 h-8 border-4',
  lg: 'w-10 h-10 border-4',
};

export default function LoadingSpinner({ className = '', size = 'md' }: LoadingSpinnerProps) {
  return <div className={`${sizes[size]} ${className} rounded-full border-blue-200 border-t-blue-600 animate-spin`} />;
}
