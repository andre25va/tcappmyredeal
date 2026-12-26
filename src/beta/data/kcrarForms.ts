import raw from './kcrarForms.json';

export interface KcrarFormEntry {
  href: string;
  title: string;
  pages: string;
}

export interface KcrarFormSection {
  section: string;
  items: KcrarFormEntry[];
}

export const KCRAR_FORM_SECTIONS = raw as KcrarFormSection[];