import { describe, expect, it } from 'vitest';
import * as kit from '../src';

// What the package exports at runtime. A build-tool change must not add or
// drop a name in silence: a new export is added here in the same change.
const EXPORTS = [
  'Alert',
  'Avatar',
  'Badge',
  'BrandHeader',
  'Breadcrumb',
  'Button',
  'Card',
  'CardBody',
  'CardFooter',
  'CardHeader',
  'Checkbox',
  'CodeEditor',
  'ConfirmModal',
  'Dropdown',
  'DropdownMenu',
  'FileDropzone',
  'I18nProvider',
  'Input',
  'Layout',
  'LoginPage',
  'Modal',
  'MultiSelect',
  'Pagination',
  'Radio',
  'Select',
  'SidePanel',
  'Sidebar',
  'SidebarAccount',
  'TabPanel',
  'Table',
  'Tabs',
  'Textarea',
  'Toast',
  'ToastContainer',
  'ToastProvider',
  'cn',
  'createTranslator',
  'defaultMessages',
  'useFocusTrap',
  'useI18n',
  'useToast',
];

describe('public API', () => {
  it('exports exactly the documented names', () => {
    expect(Object.keys(kit).sort()).toEqual([...EXPORTS].sort());
  });

  it('has every message key in the three languages', () => {
    const { es, en, pt } = kit.defaultMessages;
    expect(Object.keys(en).sort()).toEqual(Object.keys(es).sort());
    expect(Object.keys(pt).sort()).toEqual(Object.keys(es).sort());
  });
});
