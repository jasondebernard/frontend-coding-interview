/**
 * @jest-environment jsdom
 */
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import Photos from '../../app/photos/photos';
import '@testing-library/jest-dom';
import React from 'react';
import { AppRouterContext } from 'next/dist/shared/lib/app-router-context.shared-runtime'

const mockRouter = {
  push: () => {},
  replace: () => {},
  refresh: () => {},
  back: () => {},
  forward: () => {},
  prefetch: () => Promise.resolve(),
};

describe('Photos component', () => {
  const mockPhotos = [
    {
      id: 1,
      width: 800,
      height: 600,
      url: 'https://pexels.com/photo1',
      photographer: 'John Doe',
      photographer_url: 'https://pexels.com/@johndoe',
      photographer_id: 123,
      avg_color: '#FFFFFF',
      src: { medium: 'https://pexels.com/photo1_medium.jpg' },
      alt: 'A beautiful nature',
    },
  ];

  beforeEach(() => {
    window.localStorage.setItem('Authenticated', 'true');

    global.fetch = async () =>
      Promise.resolve({
        json: async () => ({
          photos: mockPhotos,
        }),
        ok: true,
    } as any);
  });

  test('renders photos from API', async () => {
    render(
      <AppRouterContext.Provider value={mockRouter as any}>
        <Photos />
      </AppRouterContext.Provider>
    );

    await waitFor(() => {
      expect(screen.getByText('John Doe')).toBeInTheDocument();
    });

    expect(screen.getByAltText('A beautiful nature')).toBeInTheDocument();
  });

  test('toggles favorite when clicked', async () => {
    render(
      <AppRouterContext.Provider value={mockRouter as any}>
        <Photos />
      </AppRouterContext.Provider>
    );

    await waitFor(() => {
      expect(screen.getByText('John Doe')).toBeInTheDocument();
    });

    const button = screen.getByRole('button');

    // First click → favorite
    fireEvent.click(button);
    expect(button.innerHTML).toContain('#FFD600');

    // Second click → unfavorite
    fireEvent.click(button);
    expect(button.innerHTML).toContain('#FFFFFF');
  });
});
