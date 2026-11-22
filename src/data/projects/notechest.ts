import type { Project } from './types';

/**
 * NoteChest (antes Cardfile) - Fichero de notas en tarjetas, nativo y privado.
 * Escrito en Rust con GPUI. Tiene su propio sitio en notechest.fitty.ar.
 */
export const notechest: Project = {
  slug: 'notechest',
  title: { es: 'NoteChest', en: 'NoteChest' },
  role: {
    es: 'Notas en tarjetas, nativo y privado',
    en: 'Card-based notes, native and private',
  },
  category: 'rust',
  categoryLabel: { es: 'rust', en: 'rust' },
  desc: {
    es: 'Tus notas, una tarjeta a la vez: un fichero digital moderno, nativo, rápido y privado.',
    en: 'Your notes, one card at a time: a modern digital card file, native, fast and private.',
  },
  long: {
    es: 'Rust + GPUI (el motor de interfaz de Zed). Editor tipo Word, búsqueda full-text, tarjetas cifradas, historial de versiones, IA opcional y servidor MCP integrado. 21 idiomas, Windows y Linux.',
    en: 'Rust + GPUI (the UI engine behind Zed). Word-like editor, full-text search, encrypted cards, version history, optional AI and a built-in MCP server. 21 languages, Windows and Linux.',
  },
  tags: [
    { es: 'rust', en: 'rust' },
    { es: 'gpui', en: 'gpui' },
    { es: 'sqlite', en: 'sqlite' },
    { es: 'mcp', en: 'mcp' },
  ],
  href: 'https://notechest.fitty.ar',
  external: true,
  status: 'producto',
};
