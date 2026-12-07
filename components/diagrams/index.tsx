import { FlowDiagram } from '@/components/diagrams/flow';
import { Sketch } from '@/components/sketch/sketch';
import { MeshCanary } from '@/components/diagrams/mesh-canary';
import {
  pipelineSpec,
  playgroundSpec,
  threatSpec,
} from '@/components/diagrams/specs';
import type { DiagramKey } from '@/content/projects';

const specs = {
  playground: playgroundSpec,
  threat: threatSpec,
  pipeline: pipelineSpec,
};

/** Full-size diagram for a case-study page. */
export function CaseStudyDiagram({ diagram }: { diagram: DiagramKey }) {
  if (diagram === 'mesh') return <MeshCanary />;
  return (
    <div className="card">
      <Sketch color="rgb(var(--fg) / 0.8)" />
      <div className="overflow-x-auto p-4 sm:p-6">
        <div className="mx-auto min-w-[44rem] max-w-3xl">
          <FlowDiagram spec={specs[diagram]} />
        </div>
      </div>
    </div>
  );
}

/** Non-interactive version used as the image on a work card. */
export function DiagramThumbnail({ diagram }: { diagram: DiagramKey }) {
  if (diagram === 'mesh') return <MeshCanary interactive={false} />;
  return <FlowDiagram spec={specs[diagram]} />;
}
