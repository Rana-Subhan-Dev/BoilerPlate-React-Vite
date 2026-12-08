import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';

import App from '../../App';
import { ThemeChooserProvider } from '../../contexts/theme-chooser';

const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false } } });

describe('App', () => {
  it('renders layout elements', () => {
    render(
      <QueryClientProvider client={queryClient}>
        <ThemeChooserProvider>
          <MemoryRouter>
            <App />
          </MemoryRouter>
        </ThemeChooserProvider>
      </QueryClientProvider>,
    );

    expect(screen.getByText('option 1')).toBeInTheDocument();
    expect(screen.getByText('Footer')).toBeInTheDocument();
  });
});
