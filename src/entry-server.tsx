import { renderToString } from 'react-dom/server';
import App from './App';
import { LanguageProvider } from './i18n/LanguageContext';
import { content } from './i18n/content';
import { clinic } from './config/clinic';

export function render() {
  return renderToString(
    <LanguageProvider initial="en">
      <App />
    </LanguageProvider>,
  );
}

export { content, clinic };
