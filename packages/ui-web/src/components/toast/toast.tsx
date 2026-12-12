'use client';

import type { CSSProperties } from 'react';
import { Toaster as Sonner, toast, type ToasterProps } from 'sonner';

/**
 * Put <Toaster /> once near the root of the app, then call toast('Added to cart') anywhere.
 * Colours come from the tokens; pass theme="dark" | "light" | "system" from the app's theme state.
 */
function Toaster({ theme = 'system', ...props }: ToasterProps) {
  return (
    <Sonner
      theme={theme}
      className='toaster group'
      position='top-center'
      style={
        {
          '--normal-bg': 'var(--popover)',
          '--normal-text': 'var(--popover-foreground)',
          '--normal-border': 'var(--border)',
          '--success-bg': 'var(--success)',
          '--success-text': 'var(--success-foreground)',
          '--success-border': 'var(--success)',
          '--error-bg': 'var(--destructive)',
          '--error-text': 'var(--destructive-foreground)',
          '--error-border': 'var(--destructive)'
        } as CSSProperties
      }
      {...props}
    />
  );
}

export { Toaster, toast };
