'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { Search as SearchIcon } from 'lucide-react';

interface SearchFormProps {
  initialQuery?: string;
  className?: string;
  style?: React.CSSProperties;
  inputStyle?: React.CSSProperties;
  buttonStyle?: React.CSSProperties;
  showIcon?: boolean;
}

export function SearchForm({ 
  initialQuery = '', 
  className, 
  style, 
  inputStyle, 
  buttonStyle,
  showIcon = true 
}: SearchFormProps) {
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const q = formData.get('q');
    if (q) {
      router.push(`/search?q=${encodeURIComponent(q.toString())}`);
    } else {
      router.push('/search');
    }
  };

  return (
    <form onSubmit={handleSubmit} className={className} style={style}>
      {showIcon && <SearchIcon size={20} style={{ color: 'var(--ink-soft)' }} aria-hidden="true" />}
      <input 
        type="text" 
        name="q"
        defaultValue={initialQuery}
        placeholder="Search by job title, department..." 
        aria-label="Search query"
        style={inputStyle}
      />
      <button type="submit" aria-label="Submit search" style={buttonStyle}>
        Search
      </button>
    </form>
  );
}
