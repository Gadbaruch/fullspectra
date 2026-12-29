// Build-time outbound links, using data/affiliates.json. A mistake in that file stops the build.
import file from '../../data/affiliates.json';
import { isActive, outLink, problems, type OutLink, type Program } from './affiliates';

const programs = file.programs as Program[];
const bad = problems(programs);
if (bad.length) throw new Error(`data/affiliates.json:\n- ${bad.join('\n- ')}`);

export const affiliatesOn = programs.some(isActive);

/** Attributes for an outbound <a>. `data-host` keeps the real store in our click counts. */
export function outAttrs(url: string) {
  const l: OutLink = outLink(url, programs);
  return { href: l.href, rel: l.rel, target: '_blank', 'data-host': l.host, ...(l.program && { 'data-aff': l.program.id }) };
}
/** Who pays us for this link, or undefined for a plain link. */
export const affiliateName = (url: string) => outLink(url, programs).program?.name;
