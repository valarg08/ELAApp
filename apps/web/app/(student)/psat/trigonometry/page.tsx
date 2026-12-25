import { CourseShell } from '@/components/course-shell';
import { PsatTrigonometryGuide } from '@/features/math/psat-trigonometry-guide';

/** The trigonometry study guide in the PSAT Math track (psat-design.md). */
export default function PsatTrigonometry() {
  return (
    <CourseShell track="PSAT" navCurrent="/psat/trigonometry">
      <PsatTrigonometryGuide />
    </CourseShell>
  );
}
