import { notFound } from 'next/navigation';
import { CourseShell } from '@/components/course-shell';
import { PsatTrigonometryTopic, TRIGONOMETRY } from '@/features/math/psat-trigonometry-guide';

/** A Trigonometry sub-module: one chapter's notes and its 25 problems (psat-design.md). */
export default async function PsatTrigonometryTopicPage({
  params,
}: {
  params: Promise<{ topic: string }>;
}) {
  const { topic } = await params;
  if (!TRIGONOMETRY.problems?.[topic]) notFound();
  return (
    <CourseShell track="PSAT" navCurrent={`/psat/trigonometry/${topic}`}>
      <PsatTrigonometryTopic topicId={topic} />
    </CourseShell>
  );
}
