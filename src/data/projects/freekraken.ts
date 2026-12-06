import type { Project } from './types';

/**
 * FreeKraken - Cliente Git de escritorio, libre y gratuito (MIT o Apache-2.0).
 * Escrito en Rust con GPUI. Tiene su propio sitio en freekraken.fitty.ar.
 */
export const freekraken: Project = {
  slug: 'freekraken',
  title: { es: 'FreeKraken', en: 'FreeKraken' },
  role: {
    es: 'Cliente Git de escritorio en Rust',
    en: 'Desktop Git client in Rust',
  },
  category: 'rust',
  categoryLabel: { es: 'rust', en: 'rust' },
  desc: {
    es: 'Tu historia de Git, clara y bajo control: un cliente Git de escritorio libre, gratuito y sin funciones de pago.',
    en: 'Your Git history, clear and under control: a free, open-source desktop Git client with no paid features.',
  },
  long: {
    es: 'Rust + GPUI, lecturas con gitoxide y escrituras con tu git real (hooks, firmas, LFS). Grafo de commits, staging por línea, deshacer casi todo, rebase interactivo visual, conflictos a tres paneles, PRs de GitHub, GitLab, Bitbucket, Azure DevOps y Forgejo, terminal integrada e IA opcional. Windows, Linux y macOS.',
    en: 'Rust + GPUI, reads through gitoxide and writes through your real git (hooks, signing, LFS). Commit graph, line-level staging, undo for almost everything, visual interactive rebase, three-pane conflict resolution, PRs for GitHub, GitLab, Bitbucket, Azure DevOps and Forgejo, an integrated terminal and optional AI. Windows, Linux and macOS.',
  },
  tags: [
    { es: 'rust', en: 'rust' },
    { es: 'gpui', en: 'gpui' },
    { es: 'gitoxide', en: 'gitoxide' },
    { es: 'sqlite', en: 'sqlite' },
    { es: 'git', en: 'git' },
  ],
  href: 'https://freekraken.fitty.ar',
  external: true,
  status: 'producto',
};
