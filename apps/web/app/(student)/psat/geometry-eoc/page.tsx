import { CourseShell } from '@/components/course-shell';
import { PsatGeometryEocGuide } from '@/features/math/psat-geometry-eoc-guide';

/** The Geometry EOC study guide in the PSAT Math track (psat-design.md). */
export default function PsatGeometryEoc() {
  return (
    <CourseShell track="PSAT" navCurrent="/psat/geometry-eoc">
      <PsatGeometryEocGuide />
    </CourseShell>
  );
}
