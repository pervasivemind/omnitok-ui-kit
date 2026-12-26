import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

// Tests live in `tests/`, outside `src/`: the package ships `src/` (the
// monorepo Storybook reads the props from it) and tests must not travel.
export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
    include: ['tests/**/*.test.{ts,tsx}'],
  },
});
