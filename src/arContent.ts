import meta from './ar/meta.json'
type ArEp = { title?: string; summary?: string; topics?: { title: string; detail: string }[]; instructorExamples?: string[]; projectSteps?: string[] }
const mods = import.meta.glob('./ar/part*.json', { eager: true }) as Record<string, { default: Record<string, ArEp> }>
export const arEpisodes: Record<string, ArEp> = Object.assign({}, ...Object.values(mods).map((m) => m.default))
export const arMeta = meta as { sections: string[]; intros: string[] }
