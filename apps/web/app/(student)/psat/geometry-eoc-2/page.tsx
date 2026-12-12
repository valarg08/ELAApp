import { CourseShell } from '@/components/course-shell';
import { PsatGeometryEoc2Guide } from '@/features/math/psat-geometry-eoc-2-guide';

/** The Geometry EOC Part 2 study guide in the PSAT Math track (psat-design.md). */
export default function PsatGeometryEoc2() {
  return (
    <CourseShell track="PSAT" navCurrent="/psat/geometry-eoc-2">
      <PsatGeometryEoc2Guide />
    </CourseShell>
  );
}
