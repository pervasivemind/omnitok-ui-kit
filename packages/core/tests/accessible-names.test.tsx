import { describe, expect, it } from 'vitest';
import { cleanup, render, screen } from '@testing-library/react';
import { afterEach } from 'vitest';
import type { ReactNode } from 'react';
import { Alert, Breadcrumb, I18nProvider, Modal, SidePanel, Toast } from '../src';

// The names a screen reader says for the controls that have no visible text.
// Until 3.2.7 these five were fixed in English whatever the language of the
// app: "Close" (Modal, SidePanel), "Dismiss" (Alert, Toast), "Breadcrumb".

afterEach(cleanup);

const NAMES = {
  es: { close: 'Cerrar', dismiss: 'Cerrar aviso', breadcrumb: 'Ruta de navegación' },
  en: { close: 'Close', dismiss: 'Dismiss', breadcrumb: 'Breadcrumb' },
  pt: { close: 'Fechar', dismiss: 'Fechar aviso', breadcrumb: 'Trilha de navegação' },
} as const;

function inLanguage(language: string, ui: ReactNode) {
  return render(<I18nProvider language={language}>{ui}</I18nProvider>);
}

describe.each(Object.entries(NAMES))('accessible names in %s', (language, names) => {
  it('Modal names its close button', () => {
    inLanguage(language, <Modal open onClose={() => {}} title="T">x</Modal>);
    expect(screen.getByRole('button', { name: names.close })).toBeTruthy();
  });

  it('SidePanel names its close button', () => {
    inLanguage(language, <SidePanel onClose={() => {}} title="T">x</SidePanel>);
    expect(screen.getByRole('button', { name: names.close })).toBeTruthy();
  });

  it('Alert names its dismiss button', () => {
    inLanguage(language, <Alert dismissible onDismiss={() => {}}>x</Alert>);
    expect(screen.getByRole('button', { name: names.dismiss })).toBeTruthy();
  });

  it('Toast names its dismiss button', () => {
    inLanguage(
      language,
      <Toast toast={{ id: '1', variant: 'info', message: 'x', duration: 0 }} onClose={() => {}} />
    );
    expect(screen.getByRole('button', { name: names.dismiss })).toBeTruthy();
  });

  it('Breadcrumb names its navigation', () => {
    inLanguage(language, <Breadcrumb items={[{ label: 'A', href: '/a' }, { label: 'B' }]} />);
    expect(screen.getByRole('navigation', { name: names.breadcrumb })).toBeTruthy();
  });
});

describe('without a provider', () => {
  it('uses Spanish, like the rest of the kit', () => {
    render(<SidePanel onClose={() => {}} title="T">x</SidePanel>);
    expect(screen.getByRole('button', { name: NAMES.es.close })).toBeTruthy();
  });
});
