import { notFound } from 'next/navigation';
import { CourseShell } from '@/components/course-shell';
import { GEOMETRY_EOC, PsatGeometryEocTopic } from '@/features/math/psat-geometry-eoc-guide';

/** A Geometry EOC sub-module: one chapter's notes and its 50 problems (psat-design.md). */
export default async function PsatGeometryEocTopicPage({
  params,
}: {
  params: Promise<{ topic: string }>;
}) {
  const { topic } = await params;
  if (!GEOMETRY_EOC.problems?.[topic]) notFound();
  return (
    <CourseShell track="PSAT" navCurrent={`/psat/geometry-eoc/${topic}`}>
      <PsatGeometryEocTopic topicId={topic} />
    </CourseShell>
  );
}
