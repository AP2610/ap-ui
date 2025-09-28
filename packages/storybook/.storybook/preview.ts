import type { Preview } from '@storybook/react-vite';
import '@ap/ui-kit/styles';

const preview: Preview = {
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    disableSaveFromUI: true,
    backgrounds: {
      default: 'light',
      values: [
        { name: 'light', value: '#FFFFFF' },
        { name: 'dark', value: '#000000' },
      ],
    },
  },
  tags: ['autodocs'],
};

export default preview;
