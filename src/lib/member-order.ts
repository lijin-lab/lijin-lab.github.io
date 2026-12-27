// Build-time only. The browser reuses the resulting order across academic years.
import { pinyin } from 'pinyin-pro';
import type { Text } from './site';

export type MemberName = Text & { initials?: string };

export function nameInitials(name: MemberName) {
  return (name.initials ?? pinyin(name.zh, {
    surname: 'head', pattern: 'first', toneType: 'none', separator: '',
  })).toUpperCase();
}

export function surnameFirst(spelling: string) {
  const parts = spelling.trim().split(/\s+/);
  return [parts.pop(), ...parts].join(' ');
}

const collator = new Intl.Collator('en', { sensitivity: 'base' });
export function compareNames(a: MemberName, b: MemberName) {
  return collator.compare(nameInitials(a), nameInitials(b))
    || collator.compare(surnameFirst(a.en), surnameFirst(b.en));
}
