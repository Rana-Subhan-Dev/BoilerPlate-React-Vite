import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

import React from 'react';
import ReactDOM from 'react-dom/client';
import { RouterProvider } from 'react-router-dom';
import { ThemeChooserProvider } from './contexts/theme-chooser';
import { router } from './routes';

export const queryClient = new QueryClient();

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <QueryClientProvider client={queryClient}>
      <ThemeChooserProvider>
        <RouterProvider router={router} />
      </ThemeChooserProvider>
    </QueryClientProvider>
  </React.StrictMode>,
);
