import type { GuideProblem } from './guide-problem';

/** 25 problems per Trigonometry chapter, simple to complex: 1–8 warm-up, 9–17 core, 18–25 challenge. Generated from small templates, so every answer is computed and exact — no rounded decimals. */
export const TRIGONOMETRY_PROBLEMS: Record<string, GuideProblem[]> = {
  similar: [
    {
      q: 'Triangle PQR ~ triangle STU. PQ = 7 and ST = 21. What is the scale factor from PQR to STU?',
      a: '3',
      steps: [
        'The scale factor is a matching side of the large triangle divided by the one it matches.',
        '21 ÷ 7 = 3.',
        'Answer: 3',
      ],
    },
    {
      q: 'Triangle PQR ~ triangle STU. PQ = 9, ST = 27 and QR = 4. How long is TU?',
      a: '12',
      steps: [
        'The scale factor is 27 ÷ 9 = 3.',
        'Every side of STU is 3 times its match: 4 × 3 = 12.',
        'Answer: 12',
      ],
    },
    {
      q: 'A triangle has sides 20, 21 and 29. A similar triangle has its shortest side 60. How long is its longest side?',
      a: '87',
      steps: [
        'The scale factor is 60 ÷ 20 = 3.',
        'The longest side scales too: 29 × 3 = 87.',
        'Answer: 87',
      ],
    },
    {
      q: 'Triangle ABC ~ triangle DEF. AB = 8 and DE = 44. What is the scale factor from ABC to DEF?',
      a: '11/2',
      form: 'fraction',
      steps: [
        'The scale factor is a matching side of the large triangle divided by the one it matches.',
        '44 ÷ 8 = 11/2.',
        'Answer: 11/2',
      ],
    },
    {
      q: 'Triangle KLM ~ triangle XYZ. KL = 4, XY = 16 and LM = 7. How long is YZ?',
      a: '28',
      steps: [
        'The scale factor is 16 ÷ 4 = 4.',
        'Every side of XYZ is 4 times its match: 7 × 4 = 28.',
        'Answer: 28',
      ],
    },
    {
      q: 'A triangle has sides 7, 24 and 25. A similar triangle has its shortest side 21. How long is its longest side?',
      a: '75',
      steps: [
        'The scale factor is 21 ÷ 7 = 3.',
        'The longest side scales too: 25 × 3 = 75.',
        'Answer: 75',
      ],
    },
    {
      q: 'Triangle PQR ~ triangle STU. PQ = 4 and ST = 18. What is the scale factor from PQR to STU?',
      a: '9/2',
      form: 'fraction',
      steps: [
        'The scale factor is a matching side of the large triangle divided by the one it matches.',
        '18 ÷ 4 = 9/2.',
        'Answer: 9/2',
      ],
    },
    {
      q: 'Triangle KLM ~ triangle XYZ. KL = 2, XY = 8 and LM = 12. How long is YZ?',
      a: '48',
      steps: [
        'The scale factor is 8 ÷ 2 = 4.',
        'Every side of XYZ is 4 times its match: 12 × 4 = 48.',
        'Answer: 48',
      ],
    },
    {
      q: 'Triangle KLM ~ triangle XYZ. KL = 9, XY = 27 and LM = 4. How long is YZ?',
      a: '12',
      steps: [
        'The scale factor is 27 ÷ 9 = 3.',
        'Every side of XYZ is 3 times its match: 4 × 3 = 12.',
        'Answer: 12',
      ],
    },
    {
      q: 'A triangle with sides 20, 21 and 29 is scaled by 4. What is the perimeter of the new triangle?',
      a: '280',
      steps: [
        'The original perimeter is 20 + 21 + 29 = 70.',
        'Every side is 4 times as long, so the perimeter is too: 70 × 4 = 280.',
        'Answer: 280',
      ],
    },
    {
      q: 'In a triangle the shortest side is 3 and the longest is 5. In a similar triangle the shortest side is 6. What is shortest ÷ longest in the second triangle?',
      a: '3/5',
      form: 'fraction',
      steps: [
        'A ratio taken inside one triangle is the same inside a similar triangle.',
        'In the first triangle it is 3/5, so it is the same in the second.',
        'Answer: 3/5',
      ],
    },
    {
      q: 'One triangle has angles of 52° and 34°. Another has angles of 52° and 94°. Are they similar? Type 1 for yes, 0 for no.',
      a: '1',
      steps: [
        "The first triangle's third angle is 180° − 52° − 34° = 94°.",
        'The second triangle has 52° and 94°, the same pair, so two angles match and the triangles are similar.',
        'Answer: 1',
      ],
    },
    {
      q: 'Triangle PQR ~ triangle STU. PQ = 6, ST = 24 and QR = 3. How long is TU?',
      a: '12',
      steps: [
        'The scale factor is 24 ÷ 6 = 4.',
        'Every side of STU is 4 times its match: 3 × 4 = 12.',
        'Answer: 12',
      ],
    },
    {
      q: 'A triangle with sides 3, 4 and 5 is scaled by 2. What is the perimeter of the new triangle?',
      a: '24',
      steps: [
        'The original perimeter is 3 + 4 + 5 = 12.',
        'Every side is 2 times as long, so the perimeter is too: 12 × 2 = 24.',
        'Answer: 24',
      ],
    },
    {
      q: 'In a triangle the shortest side is 20 and the longest is 29. In a similar triangle the shortest side is 100. What is shortest ÷ longest in the second triangle?',
      a: '20/29',
      form: 'fraction',
      steps: [
        'A ratio taken inside one triangle is the same inside a similar triangle.',
        'In the first triangle it is 20/29, so it is the same in the second.',
        'Answer: 20/29',
      ],
    },
    {
      q: 'One triangle has angles of 44° and 67°. Another has angles of 44° and 84°. Are they similar? Type 1 for yes, 0 for no.',
      a: '0',
      steps: [
        "The first triangle's third angle is 180° − 44° − 67° = 69°.",
        "The second triangle's angles are 44°, 84° and 52°, which do not match, so they are not similar.",
        'Answer: 0',
      ],
    },
    {
      q: 'Triangle PQR ~ triangle STU. PQ = 7, ST = 35 and QR = 6. How long is TU?',
      a: '30',
      steps: [
        'The scale factor is 35 ÷ 7 = 5.',
        'Every side of STU is 5 times its match: 6 × 5 = 30.',
        'Answer: 30',
      ],
    },
    {
      q: 'In a triangle the shortest side is 20 and the longest is 29. In a similar triangle the shortest side is 60. What is shortest ÷ longest in the second triangle?',
      a: '20/29',
      form: 'fraction',
      steps: [
        'A ratio taken inside one triangle is the same inside a similar triangle.',
        'In the first triangle it is 20/29, so it is the same in the second.',
        'Answer: 20/29',
      ],
    },
    {
      q: 'A triangle with sides 5, 12 and 13 is scaled by 5. What is the perimeter of the new triangle?',
      a: '150',
      steps: [
        'The original perimeter is 5 + 12 + 13 = 30.',
        'Every side is 5 times as long, so the perimeter is too: 30 × 5 = 150.',
        'Answer: 150',
      ],
    },
    {
      q: 'One triangle has angles of 52° and 69°. Another has angles of 52° and 64°. Are they similar? Type 1 for yes, 0 for no.',
      a: '0',
      steps: [
        "The first triangle's third angle is 180° − 52° − 69° = 59°.",
        "The second triangle's angles are 52°, 64° and 64°, which do not match, so they are not similar.",
        'Answer: 0',
      ],
    },
    {
      q: 'A triangle has sides 3, 4 and 5. A similar triangle has its shortest side 12. How long is its longest side?',
      a: '20',
      steps: [
        'The scale factor is 12 ÷ 3 = 4.',
        'The longest side scales too: 5 × 4 = 20.',
        'Answer: 20',
      ],
    },
    {
      q: 'In a triangle the shortest side is 5 and the longest is 13. In a similar triangle the shortest side is 15. What is shortest ÷ longest in the second triangle?',
      a: '5/13',
      form: 'fraction',
      steps: [
        'A ratio taken inside one triangle is the same inside a similar triangle.',
        'In the first triangle it is 5/13, so it is the same in the second.',
        'Answer: 5/13',
      ],
    },
    {
      q: 'A triangle with sides 7, 24 and 25 is scaled by 2. What is the perimeter of the new triangle?',
      a: '112',
      steps: [
        'The original perimeter is 7 + 24 + 25 = 56.',
        'Every side is 2 times as long, so the perimeter is too: 56 × 2 = 112.',
        'Answer: 112',
      ],
    },
    {
      q: 'One triangle has angles of 27° and 64°. Another has angles of 27° and 89°. Are they similar? Type 1 for yes, 0 for no.',
      a: '1',
      steps: [
        "The first triangle's third angle is 180° − 27° − 64° = 89°.",
        'The second triangle has 27° and 89°, the same pair, so two angles match and the triangles are similar.',
        'Answer: 1',
      ],
    },
    {
      q: 'A triangle has sides 8, 15 and 17. A similar triangle has its shortest side 24. How long is its longest side?',
      a: '51',
      steps: [
        'The scale factor is 24 ÷ 8 = 3.',
        'The longest side scales too: 17 × 3 = 51.',
        'Answer: 51',
      ],
    },
  ],
  sohcahtoa: [
    {
      q: 'In a right triangle the side opposite θ is 8, the side next to θ is 15 and the hypotenuse is 17. What is cos θ?',
      a: '15/17',
      form: 'fraction',
      steps: ['cos is adjacent ÷ hypotenuse.', 'So cos θ = 15/17.', 'Answer: 15/17'],
    },
    {
      q: 'A right triangle has hypotenuse 65 and one leg 33. How long is the other leg?',
      a: '56',
      steps: [
        'Pythagoras: 65² − 33² = 4225 − 1089 = 3136.',
        'The other leg is √3136 = 56.',
        'Answer: 56',
      ],
    },
    {
      q: 'A right triangle has a 45° angle and hypotenuse 24. How long is each leg? Give an exact answer.',
      a: '12√2',
      form: 'radical',
      steps: [
        'cos 45° = adjacent ÷ hypotenuse, and cos 45° = √2/2.',
        'So each leg is 24 × √2/2 = 12√2.',
        'Answer: 12√2',
      ],
    },
    {
      q: 'In a right triangle the side opposite θ is 5, the side next to θ is 12 and the hypotenuse is 13. What is cos θ?',
      a: '12/13',
      form: 'fraction',
      steps: ['cos is adjacent ÷ hypotenuse.', 'So cos θ = 12/13.', 'Answer: 12/13'],
    },
    {
      q: 'A right triangle has legs 9 and 40. How long is the hypotenuse?',
      a: '41',
      steps: [
        'Pythagoras: 9² + 40² = 81 + 1600 = 1681.',
        'The hypotenuse is √1681 = 41.',
        'Answer: 41',
      ],
    },
    {
      q: 'A right triangle has a 30° angle and hypotenuse 18. How long is the side opposite the 30° angle?',
      a: '9',
      steps: [
        'sin 30° = opposite ÷ hypotenuse, and sin 30° = 1/2.',
        'So the opposite side is 18 × 1/2 = 9.',
        'Answer: 9',
      ],
    },
    {
      q: 'In a right triangle the side opposite θ is 28, the side next to θ is 45 and the hypotenuse is 53. What is sin θ?',
      a: '28/53',
      form: 'fraction',
      steps: ['sin is opposite ÷ hypotenuse.', 'So sin θ = 28/53.', 'Answer: 28/53'],
    },
    {
      q: 'A right triangle has hypotenuse 53 and one leg 28. How long is the other leg?',
      a: '45',
      steps: [
        'Pythagoras: 53² − 28² = 2809 − 784 = 2025.',
        'The other leg is √2025 = 45.',
        'Answer: 45',
      ],
    },
    {
      q: 'In a right triangle the side opposite θ is 33, the side next to θ is 56 and the hypotenuse is 65. What is tan θ?',
      a: '33/56',
      form: 'fraction',
      steps: ['tan is opposite ÷ adjacent.', 'So tan θ = 33/56.', 'Answer: 33/56'],
    },
    {
      q: 'A right triangle has a 30° angle and hypotenuse 6. How long is the side opposite the 30° angle?',
      a: '3',
      steps: [
        'sin 30° = opposite ÷ hypotenuse, and sin 30° = 1/2.',
        'So the opposite side is 6 × 1/2 = 3.',
        'Answer: 3',
      ],
    },
    {
      q: 'θ is acute and sin θ = √3/2. What is θ, in degrees?',
      a: '60',
      steps: [
        'Take the inverse: θ = sin⁻¹(√3/2).',
        'That is one of the special angles: sin 60° = √3/2.',
        'Answer: 60',
      ],
    },
    {
      q: 'In a right triangle, sin 43° equals cos of which angle, in degrees?',
      a: '47',
      steps: [
        'The two acute angles of a right triangle add to 90°, and they swap opposite and adjacent.',
        'So sin 43° = cos 47°.',
        'Answer: 47',
      ],
    },
    {
      q: 'In a right triangle the side opposite θ is 12, the side next to θ is 35 and the hypotenuse is 37. What is cos θ?',
      a: '35/37',
      form: 'fraction',
      steps: ['cos is adjacent ÷ hypotenuse.', 'So cos θ = 35/37.', 'Answer: 35/37'],
    },
    {
      q: 'A right triangle has a 30° angle and hypotenuse 16. How long is the side opposite the 30° angle?',
      a: '8',
      steps: [
        'sin 30° = opposite ÷ hypotenuse, and sin 30° = 1/2.',
        'So the opposite side is 16 × 1/2 = 8.',
        'Answer: 8',
      ],
    },
    {
      q: 'θ is acute and cos θ = 1/2. What is θ, in degrees?',
      a: '60',
      steps: [
        'Take the inverse: θ = cos⁻¹(1/2).',
        'That is one of the special angles: cos 60° = 1/2.',
        'Answer: 60',
      ],
    },
    {
      q: 'In a right triangle, sin 66° equals cos of which angle, in degrees?',
      a: '24',
      steps: [
        'The two acute angles of a right triangle add to 90°, and they swap opposite and adjacent.',
        'So sin 66° = cos 24°.',
        'Answer: 24',
      ],
    },
    {
      q: 'In a right triangle the side opposite θ is 33, the side next to θ is 56 and the hypotenuse is 65. What is sin θ?',
      a: '33/65',
      form: 'fraction',
      steps: ['sin is opposite ÷ hypotenuse.', 'So sin θ = 33/65.', 'Answer: 33/65'],
    },
    {
      q: 'θ is acute and tan θ = √3/3. What is θ, in degrees?',
      a: '30',
      steps: [
        'Take the inverse: θ = tan⁻¹(√3/3).',
        'That is one of the special angles: tan 30° = √3/3.',
        'Answer: 30',
      ],
    },
    {
      q: 'A right triangle has a 30° angle and hypotenuse 14. How long is the side opposite the 30° angle?',
      a: '7',
      steps: [
        'sin 30° = opposite ÷ hypotenuse, and sin 30° = 1/2.',
        'So the opposite side is 14 × 1/2 = 7.',
        'Answer: 7',
      ],
    },
    {
      q: 'In a right triangle, cos 40° equals sin of which angle, in degrees?',
      a: '50',
      steps: [
        'The two acute angles of a right triangle add to 90°, and they swap opposite and adjacent.',
        'So cos 40° = sin 50°.',
        'Answer: 50',
      ],
    },
    {
      q: 'A right triangle has hypotenuse 25 and one leg 7. How long is the other leg?',
      a: '24',
      steps: [
        'Pythagoras: 25² − 7² = 625 − 49 = 576.',
        'The other leg is √576 = 24.',
        'Answer: 24',
      ],
    },
    {
      q: 'θ is acute and sin θ = 1/2. What is θ, in degrees?',
      a: '30',
      steps: [
        'Take the inverse: θ = sin⁻¹(1/2).',
        'That is one of the special angles: sin 30° = 1/2.',
        'Answer: 30',
      ],
    },
    {
      q: 'A right triangle has a 60° angle and hypotenuse 20. How long is the side opposite the 60° angle? Give an exact answer.',
      a: '10√3',
      form: 'radical',
      steps: [
        'sin 60° = opposite ÷ hypotenuse, and sin 60° = √3/2.',
        'So the opposite side is 20 × √3/2 = 10√3.',
        'Answer: 10√3',
      ],
    },
    {
      q: 'In a right triangle, sin 35° equals cos of which angle, in degrees?',
      a: '55',
      steps: [
        'The two acute angles of a right triangle add to 90°, and they swap opposite and adjacent.',
        'So sin 35° = cos 55°.',
        'Answer: 55',
      ],
    },
    {
      q: 'A right triangle has hypotenuse 13 and one leg 5. How long is the other leg?',
      a: '12',
      steps: [
        'Pythagoras: 13² − 5² = 169 − 25 = 144.',
        'The other leg is √144 = 12.',
        'Answer: 12',
      ],
    },
  ],
  laws: [
    {
      q: 'A triangle has sides 3 and 8 with an angle of 60° between them. How long is the third side?',
      a: '7',
      steps: [
        'Cosine law: a² = 3² + 8² − 2(3)(8)cos 60°.',
        'cos 60° = 1/2, so the last term is 24 taken away.',
        'a² = 9 + 64 − 24 = 49, so a = 7.',
        'Answer: 7',
      ],
    },
    {
      q: 'A triangle has sides 3 and 4 with an angle of 90° between them. Use the cosine law to find the third side.',
      a: '5',
      steps: [
        'cos 90° = 0, so the cosine law loses its last term and becomes Pythagoras.',
        'a² = 3² + 4² = 25, so a = 5.',
        'Answer: 5',
      ],
    },
    {
      q: 'You are given two sides and the angle between them. Which law finds the missing part? Type 1 for the sine law, 2 for the cosine law.',
      a: '2',
      steps: [
        'The cosine law is the one that works from three sides, or from two sides and the angle between them.',
        'So the answer is 2.',
        'Answer: 2',
      ],
    },
    {
      q: 'A triangle has sides 7 and 15 with an angle of 60° between them. How long is the third side?',
      a: '13',
      steps: [
        'Cosine law: a² = 7² + 15² − 2(7)(15)cos 60°.',
        'cos 60° = 1/2, so the last term is 105 taken away.',
        'a² = 49 + 225 − 105 = 169, so a = 13.',
        'Answer: 13',
      ],
    },
    {
      q: 'A triangle has sides 7 and 24 with an angle of 90° between them. Use the cosine law to find the third side.',
      a: '25',
      steps: [
        'cos 90° = 0, so the cosine law loses its last term and becomes Pythagoras.',
        'a² = 7² + 24² = 625, so a = 25.',
        'Answer: 25',
      ],
    },
    {
      q: 'You are given all three sides. Which law finds the missing part? Type 1 for the sine law, 2 for the cosine law.',
      a: '2',
      steps: [
        'The cosine law is the one that works from three sides, or from two sides and the angle between them.',
        'So the answer is 2.',
        'Answer: 2',
      ],
    },
    {
      q: 'A triangle has sides 11 and 24 with an angle of 120° between them. How long is the third side?',
      a: '31',
      steps: [
        'Cosine law: a² = 11² + 24² − 2(11)(24)cos 120°.',
        'cos 120° = −1/2, so the last term is −264 added.',
        'a² = 121 + 576 + 264 = 961, so a = 31.',
        'Answer: 31',
      ],
    },
    {
      q: 'A triangle has sides 5 and 12 with an angle of 90° between them. Use the cosine law to find the third side.',
      a: '13',
      steps: [
        'cos 90° = 0, so the cosine law loses its last term and becomes Pythagoras.',
        'a² = 5² + 12² = 169, so a = 13.',
        'Answer: 13',
      ],
    },
    {
      q: 'A triangle has sides 16 and 21 with an angle of 60° between them. How long is the third side?',
      a: '19',
      steps: [
        'Cosine law: a² = 16² + 21² − 2(16)(21)cos 60°.',
        'cos 60° = 1/2, so the last term is 336 taken away.',
        'a² = 256 + 441 − 336 = 361, so a = 19.',
        'Answer: 19',
      ],
    },
    {
      q: 'A triangle has sides 31, 11 and 24. What is the angle across from the side of length 31, in degrees?',
      a: '120',
      steps: [
        'Cosine law rearranged: cos A = (11² + 24² − 31²) ÷ (2 × 11 × 24).',
        'That is (121 + 576 − 961) ÷ 528 = −1/2.',
        'The angle with that cosine is 120°.',
        'Answer: 120',
      ],
    },
    {
      q: 'In triangle ABC, angle B = 90°, angle A = 45° and side b = 26. How long is side a? Give an exact answer.',
      a: '13√2',
      form: 'radical',
      steps: [
        'Sine law: a ÷ sin A = b ÷ sin B.',
        'sin 90° = 1, so a = 26 × sin 45° = 26 × √2/2.',
        'a = 13√2.',
        'Answer: 13√2',
      ],
    },
    {
      q: 'A triangle has sides 7 and 11 with an angle of 60° between them. How long is the third side? Give an exact answer.',
      a: '√93',
      form: 'radical',
      steps: [
        'Cosine law: a² = 7² + 11² − 2(7)(11)cos 60°.',
        'cos 60° = 1/2, so a² = 49 + 121 − 77 = 93.',
        'So a = √93.',
        'Answer: √93',
      ],
    },
    {
      q: 'A triangle has sides 3 and 5 with an angle of 120° between them. How long is the third side?',
      a: '7',
      steps: [
        'Cosine law: a² = 3² + 5² − 2(3)(5)cos 120°.',
        'cos 120° = −1/2, so the last term is −15 added.',
        'a² = 9 + 25 + 15 = 49, so a = 7.',
        'Answer: 7',
      ],
    },
    {
      q: 'A triangle has sides 7, 5 and 8. What is the angle across from the side of length 7, in degrees?',
      a: '60',
      steps: [
        'Cosine law rearranged: cos A = (5² + 8² − 7²) ÷ (2 × 5 × 8).',
        'That is (25 + 64 − 49) ÷ 80 = 1/2.',
        'The angle with that cosine is 60°.',
        'Answer: 60',
      ],
    },
    {
      q: 'In triangle ABC, angle B = 90°, angle A = 45° and side b = 18. How long is side a? Give an exact answer.',
      a: '9√2',
      form: 'radical',
      steps: [
        'Sine law: a ÷ sin A = b ÷ sin B.',
        'sin 90° = 1, so a = 18 × sin 45° = 18 × √2/2.',
        'a = 9√2.',
        'Answer: 9√2',
      ],
    },
    {
      q: 'A triangle has sides 10 and 13 with an angle of 60° between them. How long is the third side? Give an exact answer.',
      a: '√139',
      form: 'radical',
      steps: [
        'Cosine law: a² = 10² + 13² − 2(10)(13)cos 60°.',
        'cos 60° = 1/2, so a² = 100 + 169 − 130 = 139.',
        'So a = √139.',
        'Answer: √139',
      ],
    },
    {
      q: 'A triangle has sides 5 and 16 with an angle of 120° between them. How long is the third side?',
      a: '19',
      steps: [
        'Cosine law: a² = 5² + 16² − 2(5)(16)cos 120°.',
        'cos 120° = −1/2, so the last term is −80 added.',
        'a² = 25 + 256 + 80 = 361, so a = 19.',
        'Answer: 19',
      ],
    },
    {
      q: 'A triangle has sides 7 and 8 with an angle of 60° between them. How long is the third side? Give an exact answer.',
      a: '√57',
      form: 'radical',
      steps: [
        'Cosine law: a² = 7² + 8² − 2(7)(8)cos 60°.',
        'cos 60° = 1/2, so a² = 49 + 64 − 56 = 57.',
        'So a = √57.',
        'Answer: √57',
      ],
    },
    {
      q: 'A triangle has sides 19, 16 and 21. What is the angle across from the side of length 19, in degrees?',
      a: '60',
      steps: [
        'Cosine law rearranged: cos A = (16² + 21² − 19²) ÷ (2 × 16 × 21).',
        'That is (256 + 441 − 361) ÷ 672 = 1/2.',
        'The angle with that cosine is 60°.',
        'Answer: 60',
      ],
    },
    {
      q: 'In triangle ABC, angle B = 90°, angle A = 60° and side b = 6. How long is side a? Give an exact answer.',
      a: '3√3',
      form: 'radical',
      steps: [
        'Sine law: a ÷ sin A = b ÷ sin B.',
        'sin 90° = 1, so a = 6 × sin 60° = 6 × √3/2.',
        'a = 3√3.',
        'Answer: 3√3',
      ],
    },
    {
      q: 'A triangle has sides 11 and 13 with an angle of 120° between them. How long is the third side? Give an exact answer.',
      a: '√433',
      form: 'radical',
      steps: [
        'Cosine law: a² = 11² + 13² − 2(11)(13)cos 120°.',
        'cos 120° = −1/2, so a² = 121 + 169 + 143 = 433.',
        'So a = √433.',
        'Answer: √433',
      ],
    },
    {
      q: 'A triangle has sides 7, 3 and 8. What is the angle across from the side of length 7, in degrees?',
      a: '60',
      steps: [
        'Cosine law rearranged: cos A = (3² + 8² − 7²) ÷ (2 × 3 × 8).',
        'That is (9 + 64 − 49) ÷ 48 = 1/2.',
        'The angle with that cosine is 60°.',
        'Answer: 60',
      ],
    },
    {
      q: 'In triangle ABC, angle B = 90°, angle A = 60° and side b = 14. How long is side a? Give an exact answer.',
      a: '7√3',
      form: 'radical',
      steps: [
        'Sine law: a ÷ sin A = b ÷ sin B.',
        'sin 90° = 1, so a = 14 × sin 60° = 14 × √3/2.',
        'a = 7√3.',
        'Answer: 7√3',
      ],
    },
    {
      q: 'A triangle has sides 3 and 10 with an angle of 60° between them. How long is the third side? Give an exact answer.',
      a: '√79',
      form: 'radical',
      steps: [
        'Cosine law: a² = 3² + 10² − 2(3)(10)cos 60°.',
        'cos 60° = 1/2, so a² = 9 + 100 − 30 = 79.',
        'So a = √79.',
        'Answer: √79',
      ],
    },
    {
      q: 'A triangle has sides 13, 7 and 8. What is the angle across from the side of length 13, in degrees?',
      a: '120',
      steps: [
        'Cosine law rearranged: cos A = (7² + 8² − 13²) ÷ (2 × 7 × 8).',
        'That is (49 + 64 − 169) ÷ 112 = −1/2.',
        'The angle with that cosine is 120°.',
        'Answer: 120',
      ],
    },
  ],
  special: [
    {
      q: 'A 30-60-90 triangle has hypotenuse 28. How long is the side across from the 60° angle? Give an exact answer.',
      a: '14√3',
      form: 'radical',
      steps: [
        'The sides are 1, √3 and 2, and the hypotenuse matches the 2.',
        'The scale factor is 28 ÷ 2 = 14, so the long leg is 14√3.',
        'Answer: 14√3',
      ],
    },
    {
      q: 'A 30-60-90 triangle has its short leg equal to 10. How long is the hypotenuse?',
      a: '20',
      steps: [
        'The hypotenuse is twice the short leg in a 30-60-90 triangle.',
        '10 × 2 = 20.',
        'Answer: 20',
      ],
    },
    {
      q: 'What is the exact value of cos 60°?',
      a: '1/2',
      form: 'fraction',
      steps: [
        'Draw the special triangle that has a 60° angle.',
        'Reading the ratio off it gives cos 60° = 1/2.',
        'Answer: 1/2',
      ],
    },
    {
      q: 'A 30-60-90 triangle has hypotenuse 14. How long is the side across from the 60° angle? Give an exact answer.',
      a: '7√3',
      form: 'radical',
      steps: [
        'The sides are 1, √3 and 2, and the hypotenuse matches the 2.',
        'The scale factor is 14 ÷ 2 = 7, so the long leg is 7√3.',
        'Answer: 7√3',
      ],
    },
    {
      q: 'A 30-60-90 triangle has its short leg equal to 11. How long is the hypotenuse?',
      a: '22',
      steps: [
        'The hypotenuse is twice the short leg in a 30-60-90 triangle.',
        '11 × 2 = 22.',
        'Answer: 22',
      ],
    },
    {
      q: 'What is the exact value of tan 30°?',
      a: '√3/3',
      form: 'radical',
      steps: [
        'Draw the special triangle that has a 30° angle.',
        'Reading the ratio off it gives tan 30° = √3/3.',
        'Answer: √3/3',
      ],
    },
    {
      q: 'A 30-60-90 triangle has hypotenuse 18. How long is the side across from the 60° angle? Give an exact answer.',
      a: '9√3',
      form: 'radical',
      steps: [
        'The sides are 1, √3 and 2, and the hypotenuse matches the 2.',
        'The scale factor is 18 ÷ 2 = 9, so the long leg is 9√3.',
        'Answer: 9√3',
      ],
    },
    {
      q: 'A 30-60-90 triangle has its short leg equal to 9. How long is the hypotenuse?',
      a: '18',
      steps: [
        'The hypotenuse is twice the short leg in a 30-60-90 triangle.',
        '9 × 2 = 18.',
        'Answer: 18',
      ],
    },
    {
      q: 'A 45-45-90 triangle has legs of length 8. How long is the hypotenuse? Give an exact answer.',
      a: '8√2',
      form: 'radical',
      steps: [
        'In a 45-45-90 triangle the sides are 1, 1 and √2.',
        'So the hypotenuse is 8√2.',
        'Answer: 8√2',
      ],
    },
    {
      q: 'What is the exact value of sin 30°?',
      a: '1/2',
      form: 'fraction',
      steps: [
        'Draw the special triangle that has a 30° angle.',
        'Reading the ratio off it gives sin 30° = 1/2.',
        'Answer: 1/2',
      ],
    },
    {
      q: 'A square has sides of length 18. How long is its diagonal? Give an exact answer.',
      a: '18√2',
      form: 'radical',
      steps: [
        'The diagonal cuts the square into two 45-45-90 triangles with legs of length 18.',
        'The hypotenuse of each is 18√2.',
        'Answer: 18√2',
      ],
    },
    {
      q: 'A 30-60-90 triangle has hypotenuse 24. How long is the side across from the 60° angle? Give an exact answer.',
      a: '12√3',
      form: 'radical',
      steps: [
        'The sides are 1, √3 and 2, and the hypotenuse matches the 2.',
        'The scale factor is 24 ÷ 2 = 12, so the long leg is 12√3.',
        'Answer: 12√3',
      ],
    },
    {
      q: 'A 45-45-90 triangle has legs of length 2. How long is the hypotenuse? Give an exact answer.',
      a: '2√2',
      form: 'radical',
      steps: [
        'In a 45-45-90 triangle the sides are 1, 1 and √2.',
        'So the hypotenuse is 2√2.',
        'Answer: 2√2',
      ],
    },
    {
      q: 'What is the exact value of cos 45°?',
      a: '√2/2',
      form: 'radical',
      steps: [
        'Draw the special triangle that has a 45° angle.',
        'Reading the ratio off it gives cos 45° = √2/2.',
        'Answer: √2/2',
      ],
    },
    {
      q: 'A square has sides of length 3. How long is its diagonal? Give an exact answer.',
      a: '3√2',
      form: 'radical',
      steps: [
        'The diagonal cuts the square into two 45-45-90 triangles with legs of length 3.',
        'The hypotenuse of each is 3√2.',
        'Answer: 3√2',
      ],
    },
    {
      q: 'A 30-60-90 triangle has hypotenuse 4. How long is the side across from the 30° angle?',
      a: '2',
      steps: [
        'In a 30-60-90 triangle the sides are 1, √3 and 2, so the short leg is half the hypotenuse.',
        '4 ÷ 2 = 2.',
        'Answer: 2',
      ],
    },
    {
      q: 'A 45-45-90 triangle has hypotenuse 24. How long is each leg? Give an exact answer.',
      a: '12√2',
      form: 'radical',
      steps: [
        'Each leg is the hypotenuse divided by √2.',
        '24 ÷ √2 = 24√2 ÷ 2 = 12√2.',
        'Answer: 12√2',
      ],
    },
    {
      q: 'An equilateral triangle has sides of length 18. How tall is it? Give an exact answer.',
      a: '9√3',
      form: 'radical',
      steps: [
        'The height cuts it into two 30-60-90 triangles with hypotenuse 18 and short leg 9.',
        'The height is the long leg: 9√3.',
        'Answer: 9√3',
      ],
    },
    {
      q: 'An equilateral triangle has sides of length 12. What is its area? Give an exact answer.',
      a: '36√3',
      form: 'radical',
      steps: [
        'The height is 6√3, found from the 30-60-90 triangle inside it.',
        'Area = ½ × base × height = ½ × 12 × 6√3 = 36√3.',
        'Answer: 36√3',
      ],
    },
    {
      q: 'A 45-45-90 triangle has hypotenuse 26. How long is each leg? Give an exact answer.',
      a: '13√2',
      form: 'radical',
      steps: [
        'Each leg is the hypotenuse divided by √2.',
        '26 ÷ √2 = 26√2 ÷ 2 = 13√2.',
        'Answer: 13√2',
      ],
    },
    {
      q: 'A square has sides of length 5. How long is its diagonal? Give an exact answer.',
      a: '5√2',
      form: 'radical',
      steps: [
        'The diagonal cuts the square into two 45-45-90 triangles with legs of length 5.',
        'The hypotenuse of each is 5√2.',
        'Answer: 5√2',
      ],
    },
    {
      q: 'An equilateral triangle has sides of length 24. How tall is it? Give an exact answer.',
      a: '12√3',
      form: 'radical',
      steps: [
        'The height cuts it into two 30-60-90 triangles with hypotenuse 24 and short leg 12.',
        'The height is the long leg: 12√3.',
        'Answer: 12√3',
      ],
    },
    {
      q: 'An equilateral triangle has sides of length 10. What is its area? Give an exact answer.',
      a: '25√3',
      form: 'radical',
      steps: [
        'The height is 5√3, found from the 30-60-90 triangle inside it.',
        'Area = ½ × base × height = ½ × 10 × 5√3 = 25√3.',
        'Answer: 25√3',
      ],
    },
    {
      q: 'A 45-45-90 triangle has hypotenuse 20. How long is each leg? Give an exact answer.',
      a: '10√2',
      form: 'radical',
      steps: [
        'Each leg is the hypotenuse divided by √2.',
        '20 ÷ √2 = 20√2 ÷ 2 = 10√2.',
        'Answer: 10√2',
      ],
    },
    {
      q: 'A square has sides of length 12. How long is its diagonal? Give an exact answer.',
      a: '12√2',
      form: 'radical',
      steps: [
        'The diagonal cuts the square into two 45-45-90 triangles with legs of length 12.',
        'The hypotenuse of each is 12√2.',
        'Answer: 12√2',
      ],
    },
  ],
  unitcircle: [
    {
      q: 'What is the exact value of sin 150°?',
      a: '1/2',
      form: 'fraction',
      steps: [
        '150° is in quadrant 2, so by CAST sin is positive there.',
        'Its reference angle is 30°, where sin is 1/2.',
        'Answer: 1/2',
      ],
    },
    {
      q: 'Which quadrant does an angle of 195° lie in?',
      a: '3',
      steps: [
        'Each quadrant is 90° wide, counted counterclockwise from the positive x-axis.',
        '195° is between 180° and 270°, so it is in quadrant 3.',
        'Answer: 3',
      ],
    },
    {
      q: 'Is sin 240° positive? Type 1 for yes, 0 for no.',
      a: '0',
      steps: [
        '240° is in quadrant 3.',
        'CAST says only tangent is positive in quadrant 3, so sin 240° is negative.',
        'Answer: 0',
      ],
    },
    {
      q: 'What is the exact value of sin 180°?',
      a: '0',
      form: 'integer',
      steps: [
        '180° sits on an axis, where the unit-circle point is (−1, 0).',
        'Reading the ratio off that point gives 0.',
        'Answer: 0',
      ],
    },
    {
      q: 'Which quadrant does an angle of 133° lie in?',
      a: '2',
      steps: [
        'Each quadrant is 90° wide, counted counterclockwise from the positive x-axis.',
        '133° is between 90° and 180°, so it is in quadrant 2.',
        'Answer: 2',
      ],
    },
    {
      q: 'Is sin 150° positive? Type 1 for yes, 0 for no.',
      a: '1',
      steps: [
        '150° is in quadrant 2.',
        'CAST says only sine is positive in quadrant 2, so sin 150° is positive.',
        'Answer: 1',
      ],
    },
    {
      q: 'What is the exact value of sin 135°?',
      a: '√2/2',
      form: 'radical',
      steps: [
        '135° is in quadrant 2, so by CAST sin is positive there.',
        'Its reference angle is 45°, where sin is √2/2.',
        'Answer: √2/2',
      ],
    },
    {
      q: 'Which quadrant does an angle of 144° lie in?',
      a: '2',
      steps: [
        'Each quadrant is 90° wide, counted counterclockwise from the positive x-axis.',
        '144° is between 90° and 180°, so it is in quadrant 2.',
        'Answer: 2',
      ],
    },
    {
      q: 'A point sits on the unit circle at an angle of 330°. What is its x-coordinate? Give an exact answer.',
      a: '√3/2',
      form: 'radical',
      steps: [
        'On the unit circle the point at angle θ is (cos θ, sin θ), so this is cos 330°.',
        '330° is in quadrant 4 with reference angle 30°, and cosine is positive there.',
        'So the x-coordinate is √3/2.',
        'Answer: √3/2',
      ],
    },
    {
      q: 'What is the exact value of tan 180°?',
      a: '0',
      form: 'integer',
      steps: [
        '180° sits on an axis, where the unit-circle point is (−1, 0).',
        'Reading the ratio off that point gives 0.',
        'Answer: 0',
      ],
    },
    {
      q: 'Is sin 45° positive? Type 1 for yes, 0 for no.',
      a: '1',
      steps: [
        '45° is in quadrant 1.',
        'CAST says every ratio is positive there, so sin 45° is positive.',
        'Answer: 1',
      ],
    },
    {
      q: 'In which quadrant are sine and tangent both negative?',
      a: '4',
      steps: [
        'CAST, starting at quadrant 4 and going counterclockwise: Cos, All, Sin, Tan.',
        'That leaves quadrant 4.',
        'Answer: 4',
      ],
    },
    {
      q: 'A point sits on the unit circle at an angle of 135°. What is its x-coordinate? Give an exact answer.',
      a: '-√2/2',
      form: 'radical',
      steps: [
        'On the unit circle the point at angle θ is (cos θ, sin θ), so this is cos 135°.',
        '135° is in quadrant 2 with reference angle 45°, and cosine is negative there.',
        'So the x-coordinate is −√2/2.',
        'Answer: −√2/2',
      ],
    },
    {
      q: 'What is the exact value of sin 0°?',
      a: '0',
      form: 'integer',
      steps: [
        '0° sits on an axis, where the unit-circle point is (1, 0).',
        'Reading the ratio off that point gives 0.',
        'Answer: 0',
      ],
    },
    {
      q: 'Is sin 60° positive? Type 1 for yes, 0 for no.',
      a: '1',
      steps: [
        '60° is in quadrant 1.',
        'CAST says every ratio is positive there, so sin 60° is positive.',
        'Answer: 1',
      ],
    },
    {
      q: 'In which quadrant are cosine and tangent both negative?',
      a: '2',
      steps: [
        'CAST, starting at quadrant 4 and going counterclockwise: Cos, All, Sin, Tan.',
        'That leaves quadrant 2.',
        'Answer: 2',
      ],
    },
    {
      q: 'A point sits on the unit circle at an angle of 30°. What is its y-coordinate? Give an exact answer.',
      a: '1/2',
      form: 'fraction',
      steps: [
        'On the unit circle the point at angle θ is (cos θ, sin θ), so this is sin 30°.',
        '30° is in quadrant 1 with reference angle 30°, and sine is positive there.',
        'So the y-coordinate is 1/2.',
        'Answer: 1/2',
      ],
    },
    {
      q: 'A point sits on the unit circle at an angle of 150°. What is its x-coordinate? Give an exact answer.',
      a: '-√3/2',
      form: 'radical',
      steps: [
        'On the unit circle the point at angle θ is (cos θ, sin θ), so this is cos 150°.',
        '150° is in quadrant 2 with reference angle 30°, and cosine is negative there.',
        'So the x-coordinate is −√3/2.',
        'Answer: −√3/2',
      ],
    },
    {
      q: 'What is the exact value of tan 0°?',
      a: '0',
      form: 'integer',
      steps: [
        '0° sits on an axis, where the unit-circle point is (1, 0).',
        'Reading the ratio off that point gives 0.',
        'Answer: 0',
      ],
    },
    {
      q: 'In which quadrant is every ratio positive?',
      a: '1',
      steps: [
        'CAST, starting at quadrant 4 and going counterclockwise: Cos, All, Sin, Tan.',
        'That leaves quadrant 1.',
        'Answer: 1',
      ],
    },
    {
      q: 'Which quadrant does an angle of 249° lie in?',
      a: '3',
      steps: [
        'Each quadrant is 90° wide, counted counterclockwise from the positive x-axis.',
        '249° is between 180° and 270°, so it is in quadrant 3.',
        'Answer: 3',
      ],
    },
    {
      q: 'A point sits on the unit circle at an angle of 150°. What is its y-coordinate? Give an exact answer.',
      a: '1/2',
      form: 'fraction',
      steps: [
        'On the unit circle the point at angle θ is (cos θ, sin θ), so this is sin 150°.',
        '150° is in quadrant 2 with reference angle 30°, and sine is positive there.',
        'So the y-coordinate is 1/2.',
        'Answer: 1/2',
      ],
    },
    {
      q: 'What is the exact value of cos 315°?',
      a: '√2/2',
      form: 'radical',
      steps: [
        '315° is in quadrant 4, so by CAST cos is positive there.',
        'Its reference angle is 45°, where cos is √2/2.',
        'Answer: √2/2',
      ],
    },
    {
      q: 'In which quadrant is sine positive while cosine is negative?',
      a: '2',
      steps: [
        'CAST, starting at quadrant 4 and going counterclockwise: Cos, All, Sin, Tan.',
        'That leaves quadrant 2.',
        'Answer: 2',
      ],
    },
    {
      q: 'Which quadrant does an angle of 198° lie in?',
      a: '3',
      steps: [
        'Each quadrant is 90° wide, counted counterclockwise from the positive x-axis.',
        '198° is between 180° and 270°, so it is in quadrant 3.',
        'Answer: 3',
      ],
    },
  ],
  beyond90: [
    {
      q: 'What is the reference angle for 292°?',
      a: '68',
      steps: [
        '292° is in quadrant 4.',
        'In quadrant 4 the reference angle is 360° − 292° = 68°.',
        'Answer: 68',
      ],
    },
    {
      q: 'Which angle between 0° and 360° has the same arms as -472°?',
      a: '248',
      steps: [
        'Adding or taking away a full turn of 360° lands on the same place.',
        '-472° + 720° = 248°.',
        'Answer: 248',
      ],
    },
    {
      q: 'Find the exact value of cos 300°.',
      a: '1/2',
      form: 'fraction',
      steps: [
        'The reference angle is 60°, and cos 60° = 1/2.',
        '300° is in quadrant 4, where cos is positive.',
        'So cos 300° = 1/2.',
        'Answer: 1/2',
      ],
    },
    {
      q: 'What is the reference angle for 352°?',
      a: '8',
      steps: [
        '352° is in quadrant 4.',
        'In quadrant 4 the reference angle is 360° − 352° = 8°.',
        'Answer: 8',
      ],
    },
    {
      q: 'Which angle between 0° and 360° has the same arms as 828°?',
      a: '108',
      steps: [
        'Adding or taking away a full turn of 360° lands on the same place.',
        '828° − 720° = 108°.',
        'Answer: 108',
      ],
    },
    {
      q: 'Find the exact value of sin 135°.',
      a: '√2/2',
      form: 'radical',
      steps: [
        'The reference angle is 45°, and sin 45° = √2/2.',
        '135° is in quadrant 2, where sin is positive.',
        'So sin 135° = √2/2.',
        'Answer: √2/2',
      ],
    },
    {
      q: 'What is the reference angle for 255°?',
      a: '75',
      steps: [
        '255° is in quadrant 3.',
        'In quadrant 3 the reference angle is 255° − 180° = 75°.',
        'Answer: 75',
      ],
    },
    {
      q: 'Which angle between 0° and 360° has the same arms as 976°?',
      a: '256',
      steps: [
        'Adding or taking away a full turn of 360° lands on the same place.',
        '976° − 720° = 256°.',
        'Answer: 256',
      ],
    },
    {
      q: 'Find the exact value of tan 150°.',
      a: '-√3/3',
      form: 'radical',
      steps: [
        'The reference angle is 30°, and tan 30° = √3/3.',
        '150° is in quadrant 2, where tan is negative.',
        'So tan 150° = −√3/3.',
        'Answer: −√3/3',
      ],
    },
    {
      q: 'What is the reference angle for 153°?',
      a: '27',
      steps: [
        '153° is in quadrant 2.',
        'In quadrant 2 the reference angle is 180° − 153° = 27°.',
        'Answer: 27',
      ],
    },
    {
      q: 'sin 330° is the negative of sin of which acute angle, in degrees?',
      a: '30',
      steps: [
        'The size of a ratio comes from the reference angle, and for 330° that is 30°.',
        'In quadrant 4, sin is negative, so it is the negative of the acute one.',
        'Answer: 30',
      ],
    },
    {
      q: 'An angle θ has sin θ > 0 and cos θ < 0. Which quadrant is it in?',
      a: '2',
      steps: [
        'Use CAST: quadrant 1 all, quadrant 2 sine, quadrant 3 tangent, quadrant 4 cosine.',
        'Only quadrant 2 fits both.',
        'Answer: 2',
      ],
    },
    {
      q: 'Find the exact value of cos 240°.',
      a: '-1/2',
      form: 'fraction',
      steps: [
        'The reference angle is 60°, and cos 60° = 1/2.',
        '240° is in quadrant 3, where cos is negative.',
        'So cos 240° = −1/2.',
        'Answer: −1/2',
      ],
    },
    {
      q: 'What is the reference angle for 350°?',
      a: '10',
      steps: [
        '350° is in quadrant 4.',
        'In quadrant 4 the reference angle is 360° − 350° = 10°.',
        'Answer: 10',
      ],
    },
    {
      q: 'cos 210° is the negative of cos of which acute angle, in degrees?',
      a: '30',
      steps: [
        'The size of a ratio comes from the reference angle, and for 210° that is 30°.',
        'In quadrant 3, cos is negative, so it is the negative of the acute one.',
        'Answer: 30',
      ],
    },
    {
      q: 'An angle θ has sin θ < 0 and cos θ < 0. Which quadrant is it in?',
      a: '3',
      steps: [
        'Use CAST: quadrant 1 all, quadrant 2 sine, quadrant 3 tangent, quadrant 4 cosine.',
        'Only quadrant 3 fits both.',
        'Answer: 3',
      ],
    },
    {
      q: 'Find the exact value of tan 225°.',
      a: '1',
      form: 'integer',
      steps: [
        'The reference angle is 45°, and tan 45° = 1.',
        '225° is in quadrant 3, where tan is positive.',
        'So tan 225° = 1.',
        'Answer: 1',
      ],
    },
    {
      q: 'Find the exact value of tan 315°.',
      a: '-1',
      form: 'integer',
      steps: [
        'The reference angle is 45°, and tan 45° = 1.',
        '315° is in quadrant 4, where tan is negative.',
        'So tan 315° = −1.',
        'Answer: −1',
      ],
    },
    {
      q: 'sin 150° is equal to sin of which acute angle, in degrees?',
      a: '30',
      steps: [
        'The size of a ratio comes from the reference angle, and for 150° that is 30°.',
        'In quadrant 2, sin is positive, so the two are equal.',
        'Answer: 30',
      ],
    },
    {
      q: 'An angle θ has tan θ > 0 and sin θ < 0. Which quadrant is it in?',
      a: '3',
      steps: [
        'Use CAST: quadrant 1 all, quadrant 2 sine, quadrant 3 tangent, quadrant 4 cosine.',
        'Only quadrant 3 fits both.',
        'Answer: 3',
      ],
    },
    {
      q: 'Which angle between 0° and 360° has the same arms as -480°?',
      a: '240',
      steps: [
        'Adding or taking away a full turn of 360° lands on the same place.',
        '-480° + 720° = 240°.',
        'Answer: 240',
      ],
    },
    {
      q: 'Find the exact value of sin 225°.',
      a: '-√2/2',
      form: 'radical',
      steps: [
        'The reference angle is 45°, and sin 45° = √2/2.',
        '225° is in quadrant 3, where sin is negative.',
        'So sin 225° = −√2/2.',
        'Answer: −√2/2',
      ],
    },
    {
      q: 'sin 315° is the negative of sin of which acute angle, in degrees?',
      a: '45',
      steps: [
        'The size of a ratio comes from the reference angle, and for 315° that is 45°.',
        'In quadrant 4, sin is negative, so it is the negative of the acute one.',
        'Answer: 45',
      ],
    },
    {
      q: 'An angle θ has tan θ < 0 and sin θ > 0. Which quadrant is it in?',
      a: '2',
      steps: [
        'Use CAST: quadrant 1 all, quadrant 2 sine, quadrant 3 tangent, quadrant 4 cosine.',
        'Only quadrant 2 fits both.',
        'Answer: 2',
      ],
    },
    {
      q: 'Which angle between 0° and 360° has the same arms as 582°?',
      a: '222',
      steps: [
        'Adding or taking away a full turn of 360° lands on the same place.',
        '582° − 360° = 222°.',
        'Answer: 222',
      ],
    },
  ],
  graphs: [
    {
      q: 'What is the amplitude of y = 8sin(12x) − 4?',
      a: '8',
      steps: [
        'The amplitude is how far the wave reaches from its midline, which is the size of the number in front.',
        'That number is 8, so the amplitude is 8.',
        'Answer: 8',
      ],
    },
    {
      q: 'What is the period of y = 6sin(2x) − 1, in degrees?',
      a: '180',
      steps: [
        'The period is 360° divided by the number multiplying x.',
        '360 ÷ 2 = 180.',
        'Answer: 180',
      ],
    },
    {
      q: 'What is the minimum value of y = 7sin(12x) + 1?',
      a: '-6',
      steps: [
        'The midline is y = 1 and the amplitude is 7.',
        'The minimum is 1 − 7 = −6.',
        'Answer: −6',
      ],
    },
    {
      q: 'What is the amplitude of y = 5sin(4x) + 1?',
      a: '5',
      steps: [
        'The amplitude is how far the wave reaches from its midline, which is the size of the number in front.',
        'That number is 5, so the amplitude is 5.',
        'Answer: 5',
      ],
    },
    {
      q: 'What is the period of y = 5cos(12x) + 3, in degrees?',
      a: '30',
      steps: [
        'The period is 360° divided by the number multiplying x.',
        '360 ÷ 12 = 30.',
        'Answer: 30',
      ],
    },
    {
      q: 'What is the minimum value of y = 9cos(3x) − 6?',
      a: '-15',
      steps: [
        'The midline is y = −6 and the amplitude is 9.',
        'The minimum is −6 − 9 = −15.',
        'Answer: −15',
      ],
    },
    {
      q: 'What is the amplitude of y = −9cos(4x) − 2?',
      a: '9',
      steps: [
        'The amplitude is how far the wave reaches from its midline, which is the size of the number in front.',
        'That number is −9, so the amplitude is 9.',
        'Answer: 9',
      ],
    },
    {
      q: 'What is the period of y = 3cos(6x), in degrees?',
      a: '60',
      steps: [
        'The period is 360° divided by the number multiplying x.',
        '360 ÷ 6 = 60.',
        'Answer: 60',
      ],
    },
    {
      q: 'What is the minimum value of y = 2sin(9x) + 6?',
      a: '4',
      steps: [
        'The midline is y = 6 and the amplitude is 2.',
        'The minimum is 6 − 2 = 4.',
        'Answer: 4',
      ],
    },
    {
      q: 'A sine wave has a maximum of 19 and a minimum of 17. What is its amplitude?',
      a: '1',
      steps: [
        'The amplitude is half the distance from the minimum up to the maximum.',
        '(19 − 17) ÷ 2 = 1.',
        'Answer: 1',
      ],
    },
    {
      q: 'How many complete cycles of y = cos(8x) fit between 0° and 360°?',
      a: '8',
      steps: ['The period is 360 ÷ 8 = 45°.', '360 ÷ 45 = 8 cycles.', 'Answer: 8'],
    },
    {
      q: 'What is the period of y = 8sin(3x) + 4, in degrees?',
      a: '120',
      steps: [
        'The period is 360° divided by the number multiplying x.',
        '360 ÷ 3 = 120.',
        'Answer: 120',
      ],
    },
    {
      q: 'What is the maximum value of y = 7cos(5x) + 3?',
      a: '10',
      steps: [
        'The midline is y = 3 and the amplitude is 7.',
        'The maximum is 3 + 7 = 10.',
        'Answer: 10',
      ],
    },
    {
      q: 'A sine wave has a maximum of 18 and a minimum of 10. What is its midline?',
      a: '14',
      steps: [
        'The midline sits halfway between the maximum and the minimum.',
        '(18 + 10) ÷ 2 = 14.',
        'Answer: 14',
      ],
    },
    {
      q: 'How many complete cycles of y = sin(8x) fit between 0° and 360°?',
      a: '8',
      steps: ['The period is 360 ÷ 8 = 45°.', '360 ÷ 45 = 8 cycles.', 'Answer: 8'],
    },
    {
      q: 'What is the period of y = 9sin(9x) − 2, in degrees?',
      a: '40',
      steps: [
        'The period is 360° divided by the number multiplying x.',
        '360 ÷ 9 = 40.',
        'Answer: 40',
      ],
    },
    {
      q: 'What is the minimum value of y = 4sin(8x) − 5?',
      a: '-9',
      steps: [
        'The midline is y = −5 and the amplitude is 4.',
        'The minimum is −5 − 4 = −9.',
        'Answer: −9',
      ],
    },
    {
      q: 'In radians, what is the period of y = 5sin(10x)? Give your answer in terms of π.',
      a: 'π/5',
      form: 'pi',
      steps: [
        'In radians the period is 2π divided by the number multiplying x.',
        '2π ÷ 10 = π/5.',
        'Answer: π/5',
      ],
    },
    {
      q: 'A sine wave has a maximum of 15 and a minimum of −1. What is its midline?',
      a: '7',
      steps: [
        'The midline sits halfway between the maximum and the minimum.',
        '(15 + (−1)) ÷ 2 = 7.',
        'Answer: 7',
      ],
    },
    {
      q: 'How many complete cycles of y = cos(3x) fit between 0° and 360°?',
      a: '3',
      steps: ['The period is 360 ÷ 3 = 120°.', '360 ÷ 120 = 3 cycles.', 'Answer: 3'],
    },
    {
      q: 'What is the maximum value of y = 6sin(10x) − 4?',
      a: '2',
      steps: [
        'The midline is y = −4 and the amplitude is 6.',
        'The maximum is −4 + 6 = 2.',
        'Answer: 2',
      ],
    },
    {
      q: 'In radians, what is the period of y = 7sin(10x)? Give your answer in terms of π.',
      a: 'π/5',
      form: 'pi',
      steps: [
        'In radians the period is 2π divided by the number multiplying x.',
        '2π ÷ 10 = π/5.',
        'Answer: π/5',
      ],
    },
    {
      q: 'A sine wave has a maximum of 11 and a minimum of −1. What is its midline?',
      a: '5',
      steps: [
        'The midline sits halfway between the maximum and the minimum.',
        '(11 + (−1)) ÷ 2 = 5.',
        'Answer: 5',
      ],
    },
    {
      q: 'How many complete cycles of y = sin(2x) fit between 0° and 360°?',
      a: '2',
      steps: ['The period is 360 ÷ 2 = 180°.', '360 ÷ 180 = 2 cycles.', 'Answer: 2'],
    },
    {
      q: 'What is the minimum value of y = 9cos(3x) + 6?',
      a: '-3',
      steps: [
        'The midline is y = 6 and the amplitude is 9.',
        'The minimum is 6 − 9 = −3.',
        'Answer: −3',
      ],
    },
  ],
  radians: [
    {
      q: 'How many degrees is 2π radians?',
      a: '360',
      steps: ['π radians is 180°.', '2π × 180/π = 360.', 'Answer: 360'],
    },
    {
      q: 'Write π/3 radians in degrees.',
      a: '60',
      steps: ['Multiply by 180 ÷ π.', 'π/3 × 180/π = 1 × 180 ÷ 3 = 60.', 'Answer: 60'],
    },
    {
      q: 'Write 180° in radians, in terms of π.',
      a: 'π',
      form: 'pi',
      steps: ['π radians is 180°.', '180 × π/180 = π.', 'Answer: π'],
    },
    {
      q: 'Write 360° in radians, in terms of π.',
      a: '2π',
      form: 'pi',
      steps: [
        'Multiply by π ÷ 180.',
        '360 × π/180 = 360π/180, and dividing top and bottom by 180 gives 2π.',
        'Answer: 2π',
      ],
    },
    {
      q: 'Write 7π/4 radians in degrees.',
      a: '315',
      steps: ['Multiply by 180 ÷ π.', '7π/4 × 180/π = 7 × 180 ÷ 4 = 315.', 'Answer: 315'],
    },
    {
      q: 'Write 270° in radians, in terms of π.',
      a: '3π/2',
      form: 'pi',
      steps: ['π radians is 180°.', '270 × π/180 = 3π/2.', 'Answer: 3π/2'],
    },
    {
      q: 'Write 120° in radians, in terms of π.',
      a: '2π/3',
      form: 'pi',
      steps: [
        'Multiply by π ÷ 180.',
        '120 × π/180 = 120π/180, and dividing top and bottom by 60 gives 2π/3.',
        'Answer: 2π/3',
      ],
    },
    {
      q: 'Write π/6 radians in degrees.',
      a: '30',
      steps: ['Multiply by 180 ÷ π.', 'π/6 × 180/π = 1 × 180 ÷ 6 = 30.', 'Answer: 30'],
    },
    {
      q: 'Write 90° in radians, in terms of π.',
      a: 'π/2',
      form: 'pi',
      steps: [
        'Multiply by π ÷ 180.',
        '90 × π/180 = 90π/180, and dividing top and bottom by 90 gives π/2.',
        'Answer: π/2',
      ],
    },
    {
      q: 'Write π/4 radians in degrees.',
      a: '45',
      steps: ['Multiply by 180 ÷ π.', 'π/4 × 180/π = 1 × 180 ÷ 4 = 45.', 'Answer: 45'],
    },
    {
      q: 'A circle has radius 6. How long is the arc cut off by an angle of π/3 radians? Give your answer in terms of π.',
      a: '2π',
      form: 'pi',
      steps: ['Arc length is s = rθ, with θ in radians.', 's = 6 × π/3 = 2π.', 'Answer: 2π'],
    },
    {
      q: 'Which is the bigger angle, 5 radians or 100°? Type 1 for the radians, 0 for the degrees.',
      a: '1',
      steps: [
        'One radian is 180 ÷ π, a little over 57°.',
        '5 radians is about 286°, so the radians win.',
        'Answer: 1',
      ],
    },
    {
      q: 'Write 225° in radians, in terms of π.',
      a: '5π/4',
      form: 'pi',
      steps: [
        'Multiply by π ÷ 180.',
        '225 × π/180 = 225π/180, and dividing top and bottom by 45 gives 5π/4.',
        'Answer: 5π/4',
      ],
    },
    {
      q: 'Write 3π/4 radians in degrees.',
      a: '135',
      steps: ['Multiply by 180 ÷ π.', '3π/4 × 180/π = 3 × 180 ÷ 4 = 135.', 'Answer: 135'],
    },
    {
      q: 'A circle has radius 12. How long is the arc cut off by an angle of 5π/6 radians? Give your answer in terms of π.',
      a: '10π',
      form: 'pi',
      steps: ['Arc length is s = rθ, with θ in radians.', 's = 12 × 5π/6 = 10π.', 'Answer: 10π'],
    },
    {
      q: 'Which is the bigger angle, 5 radians or 40°? Type 1 for the radians, 0 for the degrees.',
      a: '1',
      steps: [
        'One radian is 180 ÷ π, a little over 57°.',
        '5 radians is about 286°, so the radians win.',
        'Answer: 1',
      ],
    },
    {
      q: 'Write 300° in radians, in terms of π.',
      a: '5π/3',
      form: 'pi',
      steps: [
        'Multiply by π ÷ 180.',
        '300 × π/180 = 300π/180, and dividing top and bottom by 60 gives 5π/3.',
        'Answer: 5π/3',
      ],
    },
    {
      q: 'A sector of a circle of radius 4 has an angle of π/4 radians. What is its area? Give your answer in terms of π.',
      a: '2π',
      form: 'pi',
      steps: ['Sector area is ½r²θ, with θ in radians.', '½ × 4² × π/4 = 2π.', 'Answer: 2π'],
    },
    {
      q: 'A circle has radius 4. How long is the arc cut off by an angle of π/2 radians? Give your answer in terms of π.',
      a: '2π',
      form: 'pi',
      steps: ['Arc length is s = rθ, with θ in radians.', 's = 4 × π/2 = 2π.', 'Answer: 2π'],
    },
    {
      q: 'Write 5π/6 radians in degrees.',
      a: '150',
      steps: ['Multiply by 180 ÷ π.', '5π/6 × 180/π = 5 × 180 ÷ 6 = 150.', 'Answer: 150'],
    },
    {
      q: 'A sector of a circle of radius 6 has an angle of π/2 radians. What is its area? Give your answer in terms of π.',
      a: '9π',
      form: 'pi',
      steps: ['Sector area is ½r²θ, with θ in radians.', '½ × 6² × π/2 = 9π.', 'Answer: 9π'],
    },
    {
      q: 'A circle has radius 8. How long is the arc cut off by an angle of π/2 radians? Give your answer in terms of π.',
      a: '4π',
      form: 'pi',
      steps: ['Arc length is s = rθ, with θ in radians.', 's = 8 × π/2 = 4π.', 'Answer: 4π'],
    },
    {
      q: 'Write π/12 radians in degrees.',
      a: '15',
      steps: ['Multiply by 180 ÷ π.', 'π/12 × 180/π = 1 × 180 ÷ 12 = 15.', 'Answer: 15'],
    },
    {
      q: 'Write 210° in radians, in terms of π.',
      a: '7π/6',
      form: 'pi',
      steps: [
        'Multiply by π ÷ 180.',
        '210 × π/180 = 210π/180, and dividing top and bottom by 30 gives 7π/6.',
        'Answer: 7π/6',
      ],
    },
    {
      q: 'A sector of a circle of radius 8 has an angle of π/2 radians. What is its area? Give your answer in terms of π.',
      a: '16π',
      form: 'pi',
      steps: ['Sector area is ½r²θ, with θ in radians.', '½ × 8² × π/2 = 16π.', 'Answer: 16π'],
    },
  ],
  identities: [
    {
      q: 'θ is acute and sin θ = 7/25. What is cos θ?',
      a: '24/25',
      form: 'fraction',
      steps: [
        'sin²θ + cos²θ = 1, so cos²θ = 1 − (7/25)² = 1 − 49/625.',
        'That is 576/625, and θ is acute, so cos θ is the positive root 24/25.',
        'Answer: 24/25',
      ],
    },
    {
      q: 'What is the value of sin²35° + cos²35°?',
      a: '1',
      steps: [
        'sin²θ + cos²θ = 1 is true for every angle.',
        'The angle makes no difference, so the value is 1.',
        'Answer: 1',
      ],
    },
    {
      q: 'θ is acute and tan θ = 11/60. What is cot θ?',
      a: '60/11',
      form: 'fraction',
      steps: [
        'cot is the reciprocal: flip the fraction over.',
        'So cot θ = 60/11.',
        'Answer: 60/11',
      ],
    },
    {
      q: 'θ is acute and cos θ = 21/29. What is sin θ?',
      a: '20/29',
      form: 'fraction',
      steps: [
        'sin²θ + cos²θ = 1, so sin²θ = 1 − (21/29)² = 1 − 441/841.',
        'That is 400/841, and θ is acute, so sin θ is the positive root 20/29.',
        'Answer: 20/29',
      ],
    },
    {
      q: 'Simplify (sin 61°) ÷ (cos 61°) × (cos 61°) ÷ (sin 61°).',
      a: '1',
      steps: [
        'The first pair is tan 61° and the second is its reciprocal.',
        'Anything times its own reciprocal is 1.',
        'Answer: 1',
      ],
    },
    {
      q: 'θ is acute and tan θ = 20/21. What is cot θ?',
      a: '21/20',
      form: 'fraction',
      steps: [
        'cot is the reciprocal: flip the fraction over.',
        'So cot θ = 21/20.',
        'Answer: 21/20',
      ],
    },
    {
      q: 'θ is acute and cos θ = 45/53. What is sin θ?',
      a: '28/53',
      form: 'fraction',
      steps: [
        'sin²θ + cos²θ = 1, so sin²θ = 1 − (45/53)² = 1 − 2025/2809.',
        'That is 784/2809, and θ is acute, so sin θ is the positive root 28/53.',
        'Answer: 28/53',
      ],
    },
    {
      q: 'Simplify (sin 60°) ÷ (cos 60°) × (cos 60°) ÷ (sin 60°).',
      a: '1',
      steps: [
        'The first pair is tan 60° and the second is its reciprocal.',
        'Anything times its own reciprocal is 1.',
        'Answer: 1',
      ],
    },
    {
      q: 'θ is acute and sin θ = 12/37. What is cos θ?',
      a: '35/37',
      form: 'fraction',
      steps: [
        'sin²θ + cos²θ = 1, so cos²θ = 1 − (12/37)² = 1 − 144/1369.',
        'That is 1225/1369, and θ is acute, so cos θ is the positive root 35/37.',
        'Answer: 35/37',
      ],
    },
    {
      q: 'θ is acute with sin θ = 7/25 and cos θ = 24/25. What is tan θ?',
      a: '7/24',
      form: 'fraction',
      steps: ['tan θ = sin θ ÷ cos θ.', '(7/25) ÷ (24/25) = 7/24.', 'Answer: 7/24'],
    },
    {
      q: 'θ is acute and cos θ = 15/17. What is sec θ?',
      a: '17/15',
      form: 'fraction',
      steps: [
        'sec is the reciprocal: flip the fraction over.',
        'So sec θ = 17/15.',
        'Answer: 17/15',
      ],
    },
    {
      q: 'Simplify (sin 31°) ÷ (cos 31°) × (cos 31°) ÷ (sin 31°).',
      a: '1',
      steps: [
        'The first pair is tan 31° and the second is its reciprocal.',
        'Anything times its own reciprocal is 1.',
        'Answer: 1',
      ],
    },
    {
      q: 'θ is acute and cos θ = 24/25. What is sin θ?',
      a: '7/25',
      form: 'fraction',
      steps: [
        'sin²θ + cos²θ = 1, so sin²θ = 1 − (24/25)² = 1 − 576/625.',
        'That is 49/625, and θ is acute, so sin θ is the positive root 7/25.',
        'Answer: 7/25',
      ],
    },
    {
      q: 'θ is acute with sin θ = 20/29 and cos θ = 21/29. What is tan θ?',
      a: '20/21',
      form: 'fraction',
      steps: ['tan θ = sin θ ÷ cos θ.', '(20/29) ÷ (21/29) = 20/21.', 'Answer: 20/21'],
    },
    {
      q: 'θ is acute and cos θ = 24/25. What is sec θ?',
      a: '25/24',
      form: 'fraction',
      steps: [
        'sec is the reciprocal: flip the fraction over.',
        'So sec θ = 25/24.',
        'Answer: 25/24',
      ],
    },
    {
      q: 'Simplify (sin 82°) ÷ (cos 82°) × (cos 82°) ÷ (sin 82°).',
      a: '1',
      steps: [
        'The first pair is tan 82° and the second is its reciprocal.',
        'Anything times its own reciprocal is 1.',
        'Answer: 1',
      ],
    },
    {
      q: 'θ is acute and cos θ = 56/65. What is sin θ?',
      a: '33/65',
      form: 'fraction',
      steps: [
        'sin²θ + cos²θ = 1, so sin²θ = 1 − (56/65)² = 1 − 3136/4225.',
        'That is 1089/4225, and θ is acute, so sin θ is the positive root 33/65.',
        'Answer: 33/65',
      ],
    },
    {
      q: 'sin θ = −11/61 and θ is in quadrant 4. What is cos θ?',
      a: '60/61',
      form: 'fraction',
      steps: [
        'sin²θ + cos²θ = 1 gives cos²θ = 1 − 121/3721 = 3600/3721, so the size is 60/61.',
        'In quadrant 4, cos is positive by CAST.',
        'Answer: 60/61',
      ],
    },
    {
      q: 'θ is acute and tan θ = 9/40. Use 1 + tan²θ = sec²θ to find sec θ.',
      a: '41/40',
      form: 'fraction',
      steps: [
        'sec²θ = 1 + (9/40)² = 1 + 81/1600 = 1681/1600.',
        'θ is acute, so sec θ is the positive root: 41/40.',
        'Answer: 41/40',
      ],
    },
    {
      q: 'sin θ = −7/25 and θ is in quadrant 3. What is cos θ?',
      a: '-24/25',
      form: 'fraction',
      steps: [
        'sin²θ + cos²θ = 1 gives cos²θ = 1 − 49/625 = 576/625, so the size is 24/25.',
        'In quadrant 3, cos is negative by CAST.',
        'Answer: −24/25',
      ],
    },
    {
      q: 'θ is acute and tan θ = 20/21. Use 1 + tan²θ = sec²θ to find sec θ.',
      a: '29/21',
      form: 'fraction',
      steps: [
        'sec²θ = 1 + (20/21)² = 1 + 400/441 = 841/441.',
        'θ is acute, so sec θ is the positive root: 29/21.',
        'Answer: 29/21',
      ],
    },
    {
      q: 'cos θ = 35/37 and θ is in quadrant 4. What is sin θ?',
      a: '-12/37',
      form: 'fraction',
      steps: [
        'sin²θ + cos²θ = 1 gives sin²θ = 1 − 1225/1369 = 144/1369, so the size is 12/37.',
        'In quadrant 4, sin is negative by CAST.',
        'Answer: −12/37',
      ],
    },
    {
      q: 'θ is acute and tan θ = 8/15. Use 1 + tan²θ = sec²θ to find sec θ.',
      a: '17/15',
      form: 'fraction',
      steps: [
        'sec²θ = 1 + (8/15)² = 1 + 64/225 = 289/225.',
        'θ is acute, so sec θ is the positive root: 17/15.',
        'Answer: 17/15',
      ],
    },
    {
      q: 'cos θ = −15/17 and θ is in quadrant 2. What is sin θ?',
      a: '8/17',
      form: 'fraction',
      steps: [
        'sin²θ + cos²θ = 1 gives sin²θ = 1 − 225/289 = 64/289, so the size is 8/17.',
        'In quadrant 2, sin is positive by CAST.',
        'Answer: 8/17',
      ],
    },
    {
      q: 'θ is acute and tan θ = 7/24. Use 1 + tan²θ = sec²θ to find sec θ.',
      a: '25/24',
      form: 'fraction',
      steps: [
        'sec²θ = 1 + (7/24)² = 1 + 49/576 = 625/576.',
        'θ is acute, so sec θ is the positive root: 25/24.',
        'Answer: 25/24',
      ],
    },
  ],
  equations: [
    {
      q: 'Solve cos θ = √2/2 for 0° ≤ θ < 360°. What is the smallest solution, in degrees?',
      a: '45',
      steps: [
        'The reference angle comes from the size of the ratio: cos⁻¹(√2/2) = 45°.',
        'The ratio is positive, so by CAST the solutions are in quadrants 1 and 4: 45° and 315°.',
        'The smallest is 45°.',
        'Answer: 45',
      ],
    },
    {
      q: 'How many solutions does cos θ = √3/2 have for 0° ≤ θ < 360°?',
      a: '2',
      steps: [
        'The reference angle is 30°.',
        'cos takes that positive value in 2 quadrants of a full turn: 30°, 330°.',
        'Answer: 2',
      ],
    },
    {
      q: 'tan θ = −√3/3 has two solutions between 0° and 360°. One is 150°. What is the other, in degrees?',
      a: '330',
      steps: [
        'The reference angle is 30°, and the ratio is negative.',
        'By CAST that puts a solution in quadrant 4 as well: 330°.',
        'Answer: 330',
      ],
    },
    {
      q: 'Solve cos θ = −√3/2 for 0° ≤ θ < 360°. What is the smallest solution, in degrees?',
      a: '150',
      steps: [
        'The reference angle comes from the size of the ratio: cos⁻¹(√3/2) = 30°.',
        'The ratio is negative, so by CAST the solutions are in quadrants 2 and 3: 150° and 210°.',
        'The smallest is 150°.',
        'Answer: 150',
      ],
    },
    {
      q: 'How many solutions does sin θ = 4 have for 0° ≤ θ < 360°?',
      a: '0',
      steps: [
        'On the unit circle the sine is a coordinate of a point on a circle of radius 1, so it never leaves −1 to 1.',
        '4 is outside that range, so there is no solution.',
        'Answer: 0',
      ],
    },
    {
      q: 'sin θ = 1/2 has two solutions between 0° and 360°. One is 30°. What is the other, in degrees?',
      a: '150',
      steps: [
        'The reference angle is 30°, and the ratio is positive.',
        'By CAST that puts a solution in quadrant 2 as well: 150°.',
        'Answer: 150',
      ],
    },
    {
      q: 'Solve tan θ = −√3/3 for 0° ≤ θ < 360°. What is the smallest solution, in degrees?',
      a: '150',
      steps: [
        'The reference angle comes from the size of the ratio: tan⁻¹(√3/3) = 30°.',
        'The ratio is negative, so by CAST the solutions are in quadrants 2 and 4: 150° and 330°.',
        'The smallest is 150°.',
        'Answer: 150',
      ],
    },
    {
      q: 'How many solutions does cos θ = −1 have for 0° ≤ θ < 360°?',
      a: '1',
      steps: [
        'The wave reaches its highest and lowest points once each in a full turn, and crosses the middle twice.',
        'Here the solution is 180°.',
        'Answer: 1',
      ],
    },
    {
      q: 'sin θ = −√3/2 has two solutions between 0° and 360°. One is 240°. What is the other, in degrees?',
      a: '300',
      steps: [
        'The reference angle is 60°, and the ratio is negative.',
        'By CAST that puts a solution in quadrant 4 as well: 300°.',
        'Answer: 300',
      ],
    },
    {
      q: 'Solve cos θ = −1/2 for 0° ≤ θ < 360° and add the solutions together. What do you get, in degrees?',
      a: '360',
      steps: ['The solutions are 120° and 240°.', '120 + 240 = 360.', 'Answer: 360'],
    },
    {
      q: 'Solve tan θ = −1 for 0° ≤ θ < 360°. What is the smallest solution, in degrees?',
      a: '135',
      steps: [
        'The reference angle comes from the size of the ratio: tan⁻¹(1) = 45°.',
        'The ratio is negative, so by CAST the solutions are in quadrants 2 and 4: 135° and 315°.',
        'The smallest is 135°.',
        'Answer: 135',
      ],
    },
    {
      q: 'How many solutions does sin θ = 0 have for 0° ≤ θ < 360°?',
      a: '2',
      steps: [
        'The wave reaches its highest and lowest points once each in a full turn, and crosses the middle twice.',
        'Here the solutions are 0° and 180°.',
        'Answer: 2',
      ],
    },
    {
      q: 'cos θ = −1/2 has two solutions between 0° and 360°. One is 120°. What is the other, in degrees?',
      a: '240',
      steps: [
        'The reference angle is 60°, and the ratio is negative.',
        'By CAST that puts a solution in quadrant 3 as well: 240°.',
        'Answer: 240',
      ],
    },
    {
      q: 'Solve tan θ = −√3 for 0° ≤ θ < 360° and add the solutions together. What do you get, in degrees?',
      a: '420',
      steps: ['The solutions are 120° and 300°.', '120 + 300 = 420.', 'Answer: 420'],
    },
    {
      q: 'Solve cos θ = 1/2 for 0° ≤ θ < 360°. What is the smallest solution, in degrees?',
      a: '60',
      steps: [
        'The reference angle comes from the size of the ratio: cos⁻¹(1/2) = 60°.',
        'The ratio is positive, so by CAST the solutions are in quadrants 1 and 4: 60° and 300°.',
        'The smallest is 60°.',
        'Answer: 60',
      ],
    },
    {
      q: 'How many solutions does sin θ = 1/2 have for 0° ≤ θ < 360°?',
      a: '2',
      steps: [
        'The reference angle is 30°.',
        'sin takes that positive value in 2 quadrants of a full turn: 30°, 150°.',
        'Answer: 2',
      ],
    },
    {
      q: 'cos θ = √2/2 has two solutions between 0° and 360°. One is 45°. What is the other, in degrees?',
      a: '315',
      steps: [
        'The reference angle is 45°, and the ratio is positive.',
        'By CAST that puts a solution in quadrant 4 as well: 315°.',
        'Answer: 315',
      ],
    },
    {
      q: 'Solve 3 tan θ = √3 for 0° ≤ θ < 360°. What is the smallest solution, in degrees?',
      a: '30',
      steps: [
        'Divide both sides by 3: tan θ = √3/3.',
        'The reference angle is 30° and the ratio is positive, so the smallest solution is 30°.',
        'Answer: 30',
      ],
    },
    {
      q: 'Solve tan θ = −1 for 0° ≤ θ < 360° and add the solutions together. What do you get, in degrees?',
      a: '450',
      steps: ['The solutions are 135° and 315°.', '135 + 315 = 450.', 'Answer: 450'],
    },
    {
      q: 'Solve cos θ = √3/2 for 0° ≤ θ < 360°. What is the smallest solution, in degrees?',
      a: '30',
      steps: [
        'The reference angle comes from the size of the ratio: cos⁻¹(√3/2) = 30°.',
        'The ratio is positive, so by CAST the solutions are in quadrants 1 and 4: 30° and 330°.',
        'The smallest is 30°.',
        'Answer: 30',
      ],
    },
    {
      q: 'cos θ = √3/2 has two solutions between 0° and 360°. One is 30°. What is the other, in degrees?',
      a: '330',
      steps: [
        'The reference angle is 30°, and the ratio is positive.',
        'By CAST that puts a solution in quadrant 4 as well: 330°.',
        'Answer: 330',
      ],
    },
    {
      q: 'Solve 4 cos θ = 2√2 for 0° ≤ θ < 360°. What is the smallest solution, in degrees?',
      a: '45',
      steps: [
        'Divide both sides by 4: cos θ = √2/2.',
        'The reference angle is 45° and the ratio is positive, so the smallest solution is 45°.',
        'Answer: 45',
      ],
    },
    {
      q: 'Solve cos θ = −√3/2 for 0° ≤ θ < 360° and add the solutions together. What do you get, in degrees?',
      a: '360',
      steps: ['The solutions are 150° and 210°.', '150 + 210 = 360.', 'Answer: 360'],
    },
    {
      q: 'Solve tan θ = 1 for 0° ≤ θ < 360°. What is the smallest solution, in degrees?',
      a: '45',
      steps: [
        'The reference angle comes from the size of the ratio: tan⁻¹(1) = 45°.',
        'The ratio is positive, so by CAST the solutions are in quadrants 1 and 3: 45° and 225°.',
        'The smallest is 45°.',
        'Answer: 45',
      ],
    },
    {
      q: 'tan θ = −1 has two solutions between 0° and 360°. One is 135°. What is the other, in degrees?',
      a: '315',
      steps: [
        'The reference angle is 45°, and the ratio is negative.',
        'By CAST that puts a solution in quadrant 4 as well: 315°.',
        'Answer: 315',
      ],
    },
  ],
};
