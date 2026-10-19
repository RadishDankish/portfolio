import {
  conceptDocs,
  projects,
  questDocs,
  researchDocs,
  secretDoc,
  type Quest,
} from '../../data/portfolio';
import type { Interactable } from '../../game/world/worldData';

export type DossierLink = { label: string; url: string; kind: 'github' | 'live' | 'paper' | 'doc' };

export type DocView =
  | {
      kind: 'quest';
      id: string;
      title: string;
      summary: string;
      image: string;
      difficulty: number;
      xp: number;
      techStack: string[];
      problem: string;
      approach: string;
      architecture: string;
      results?: string;
      contributions: string[];
      features: string[];
      boss: { title: string; description: string };
      learnings: string[];
      links: DossierLink[];
    }
  | {
      kind: 'research';
      id: string;
      title: string;
      subtitle: string;
      period: string;
      problem: string;
      approach: string;
      architecture: string;
      results: string;
      contributions: string[];
      techStack: string[];
      links: DossierLink[];
    }
  | {
      kind: 'concept';
      id: string;
      title: string;
      note: string;
      detail: string;
      usedIn: string[];
    }
  | {
      kind: 'secret';
      title: string;
      tagline: string;
      body: string;
      quote: string;
      placeholder: string;
      devJokes: string[];
    }
  | {
      kind: 'info';
      id: string;
      title: string;
      tag?: string;
      lines: string[];
      links?: DossierLink[];
    };

export function questView(quest: Quest): Extract<DocView, { kind: 'quest' }> {
  const doc = questDocs[quest.id];
  const links: DossierLink[] = [];
  if (quest.github) links.push({ label: 'GitHub', url: quest.github, kind: 'github' });
  if (quest.live) links.push({ label: 'Live demo', url: quest.live, kind: 'live' });
  // Merge dossier links, skipping any URL already listed above (a quest's
  // `github` field and its dossier link are usually the same repo).
  const seen = new Set(links.map((l) => l.url));
  for (const l of doc?.links ?? []) {
    if (seen.has(l.url)) continue;
    seen.add(l.url);
    links.push(l);
  }
  return {
    kind: 'quest',
    id: quest.id,
    title: quest.title,
    summary: quest.summary,
    image: quest.image,
    difficulty: quest.difficulty,
    xp: quest.xp,
    techStack: quest.techStack,
    problem: doc?.problem ?? quest.description,
    approach: doc?.approach ?? quest.description,
    architecture: doc?.architecture ?? '',
    results: doc?.results,
    contributions: doc?.contributions ?? quest.features,
    features: quest.features,
    boss: quest.boss,
    learnings: quest.learnings,
    links,
  };
}

function researchView(id: string): DocView {
  const r = researchDocs.find((d) => d.id === id);
  if (!r) return { kind: 'info', id, title: 'SIGNAL LOST', lines: ['This terminal is still booting.'] };
  return {
    kind: 'research',
    id: r.id,
    title: r.title,
    subtitle: `${r.lab} · Guide: ${r.guide}`,
    period: r.period,
    problem: r.problem,
    approach: r.approach,
    architecture: r.architecture,
    results: r.results,
    contributions: r.contributions,
    techStack: r.techStack,
    links: r.links,
  };
}

function conceptView(id: string): DocView {
  const c = conceptDocs.find((d) => d.id === id);
  if (!c) return { kind: 'info', id, title: 'SIGNAL LOST', lines: ['This terminal is still booting.'] };
  return { kind: 'concept', id: c.id, title: c.title, note: c.note, detail: c.detail, usedIn: c.usedIn };
}

export function docViewFor(it: Interactable): DocView {
  const doc = it.doc;
  switch (doc.kind) {
    case 'quest': {
      const q = projects.find((p) => p.id === doc.id);
      if (q) return questView(q);
      break;
    }
    case 'research':
      return researchView(doc.id);
    case 'concept':
      return conceptView(doc.id);
    case 'secret':
      return {
        kind: 'secret',
        title: secretDoc.title,
        tagline: secretDoc.tagline,
        body: secretDoc.body,
        quote: secretDoc.quote,
        placeholder: secretDoc.placeholder,
        devJokes: secretDoc.devJokes,
      };
    case 'info':
      return {
        kind: 'info',
        id: doc.id,
        title: doc.title,
        tag: doc.tag,
        lines: doc.lines,
        links: doc.links,
      };
    default:
      break;
  }
  return { kind: 'info', id: 'missing', title: 'SIGNAL LOST', lines: ['This terminal is still booting.'] };
}

export const questViews: Extract<DocView, { kind: 'quest' }>[] = projects.map(questView);
