import { Sketch } from '@/components/sketch/sketch';
import { SketchSvg } from '@/components/sketch/paths';
import type { ProjectSummary } from '@/lib/github';
import { seedFrom, tallyPaths } from '@/lib/sketch';
import { formatDate } from '@/lib/site';

/** Merged count as tally marks, the way you would keep score on a board. */
function Tally({ count, name }: { count: number; name: string }) {
  const tally = tallyPaths(count, seedFrom(name));
  return (
    <SketchSvg
      paths={tally.paths}
      width={tally.width}
      height={tally.height}
      className="sk-scroll hidden text-tone sm:block"
    />
  );
}

type Headline = NonNullable<ProjectSummary['headline']>;

function HeadlineLink({ pr }: { pr: Headline }) {
  return (
    <a href={pr.url} className="group block max-w-md">
      <span className="line-clamp-1 text-sm text-fg/90 decoration-tone decoration-wavy underline-offset-4 group-hover:text-tone group-hover:underline">
        {pr.title}
      </span>
      <span className="mt-1 block font-mono text-xs text-muted">
        #{pr.number} · {formatDate(pr.mergedAt)}
      </span>
    </a>
  );
}

/** PROJECT · MERGED · NOTABLE PR, the centrepiece of the home page. */
export function OssTable({ projects }: { projects: ProjectSummary[] }) {
  const rows = projects.filter((project) => project.merged > 0);

  return (
    <div className="card">
      <Sketch color="rgb(var(--fg) / 0.8)" />
      <table className="w-full border-collapse text-left">
        <caption className="sr-only">
          Merged pull requests by upstream project
        </caption>
        <thead>
          <tr className="border-b border-dashed border-fg/25">
            <th scope="col" className="label px-4 py-4 sm:px-6">
              project
            </th>
            <th scope="col" className="label px-4 py-4 text-right sm:px-6">
              merged
            </th>
            <th scope="col" className="label hidden px-6 py-4 md:table-cell">
              notable pull request
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.map((project) => (
            <tr
              key={project.key}
              className="transition-colors hover:bg-fg/[0.035]"
            >
              <th scope="row" className="px-4 py-4 font-normal sm:px-6">
                <span className="flex items-center gap-2.5 font-hand text-[1.05rem] font-bold text-fg">
                  {project.name}
                  {project.cncf && <span className="chip">CNCF</span>}
                </span>
                <span className="mt-1 block text-sm text-muted">
                  {project.about}
                </span>
                {project.headline && (
                  <span className="mt-3 block md:hidden">
                    <HeadlineLink pr={project.headline} />
                  </span>
                )}
              </th>
              <td className="px-4 py-4 align-top sm:px-6">
                <span className="flex items-center justify-end gap-3">
                  <Tally count={project.merged} name={project.key} />
                  <span className="w-7 text-right font-hand text-xl font-extrabold tabular-nums text-tone">
                    {project.merged}
                  </span>
                </span>
              </td>
              <td className="hidden px-6 py-4 align-top md:table-cell">
                {project.headline && <HeadlineLink pr={project.headline} />}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
