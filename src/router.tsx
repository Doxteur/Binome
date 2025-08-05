import { createBrowserRouter } from 'react-router';
import Home from '@/pages/Home';
import { About } from '@/pages/About';
import { Contact } from '@/pages/Contact';
import { RootLayout } from '@/components/core/layouts/RootLayout';
import { ProtectedRoute } from '@/components/core/middlewares/AuthMiddleware';

export const router = createBrowserRouter([
  {
    path: '/',
    children: [
      {
        path: '/',
        element: (
            <Home />
        ),
      },

      {
        path: '/about',
        element: (
          <ProtectedRoute>
            <RootLayout />
          </ProtectedRoute>
        ),
        children: [
          {
            path: '/about',
            element: <About />,
          },
        ],
      },
      {
        path: '/contact',
        element: (
          <ProtectedRoute>
            <RootLayout />
          </ProtectedRoute>
        ),
        children: [
          {
            path: '/contact',
            element: <Contact />,
          },
        ],
      },
    ],
  },
]);
