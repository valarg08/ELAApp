import { notFound } from 'next/navigation';
import { CourseShell } from '@/components/course-shell';
import { GEOMETRY_EOC_2, PsatGeometryEoc2Topic } from '@/features/math/psat-geometry-eoc-2-guide';

/** A Geometry EOC Part 2 sub-module: one chapter's notes and its 50 problems (psat-design.md). */
export default async function PsatGeometryEoc2TopicPage({
  params,
}: {
  params: Promise<{ topic: string }>;
}) {
  const { topic } = await params;
  if (!GEOMETRY_EOC_2.problems?.[topic]) notFound();
  return (
    <CourseShell track="PSAT" navCurrent={`/psat/geometry-eoc-2/${topic}`}>
      <PsatGeometryEoc2Topic topicId={topic} />
    </CourseShell>
  );
}
