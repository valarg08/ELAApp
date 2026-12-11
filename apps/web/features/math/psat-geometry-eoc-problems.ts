import type { GuideProblem } from './guide-problem';

/**
 * 50 problems per Geometry EOC chapter, simple to complex (1–16 warm-up, 17–34 core, 35–50 challenge),
 * and a 50-problem final test that mixes every chapter. Generated from small templates, so every answer is computed.
 */
export const GEOMETRY_EOC_PROBLEMS: Record<string, GuideProblem[]> = {
  trig: [
    {
      q: 'In right triangle JKL the right angle is at L, LK = 12, LJ = 5 and JK = 13. What is the cosine of angle J? Give a fraction in lowest terms.',
      a: '5/13',
      form: 'fraction',
      steps: [
        'For angle J, the opposite leg is 12, the adjacent leg is 5 and the hypotenuse is 13.',
        'cosine = adjacent ÷ hypotenuse (CAH) = 5/13.',
        'It is already in lowest terms.',
        'Answer: 5/13',
      ],
      fig: {
        kind: 'poly',
        pts: [
          [0, 0],
          [8.8, 0],
          [0, 4],
        ],
        v: ['L', 'K', 'J'],
        s: ['12', '13', '5'],
        right: [0],
      },
    },
    {
      q: 'In right triangle JKL the right angle is at L, LK = 60, LJ = 63 and JK = 87. What is the tangent of angle K? Give a fraction in lowest terms.',
      a: '21/20',
      form: 'fraction',
      steps: [
        'For angle K, the opposite leg is 63, the adjacent leg is 60 and the hypotenuse is 87.',
        'tangent = opposite ÷ adjacent (TOA) = 63/60.',
        'Simplify: 63/60 = 21/20.',
        'Answer: 21/20',
      ],
      fig: {
        kind: 'poly',
        pts: [
          [0, 0],
          [3.8095238095238093, 0],
          [0, 4],
        ],
        v: ['L', 'K', 'J'],
        s: ['60', '87', '63'],
        right: [0],
      },
    },
    {
      q: 'In right triangle JKL the right angle is at L, LK = 7, LJ = 24 and JK = 25. What is the tangent of angle J? Give a fraction in lowest terms.',
      a: '7/24',
      form: 'fraction',
      steps: [
        'For angle J, the opposite leg is 7, the adjacent leg is 24 and the hypotenuse is 25.',
        'tangent = opposite ÷ adjacent (TOA) = 7/24.',
        'It is already in lowest terms.',
        'Answer: 7/24',
      ],
      fig: {
        kind: 'poly',
        pts: [
          [0, 0],
          [1.8, 0],
          [0, 4],
        ],
        v: ['L', 'K', 'J'],
        s: ['7', '25', '24'],
        right: [0],
      },
    },
    {
      q: 'In right triangle JKL the right angle is at L, LK = 96, LJ = 28 and JK = 100. What is the sine of angle K? Give a fraction in lowest terms.',
      a: '7/25',
      form: 'fraction',
      steps: [
        'For angle K, the opposite leg is 28, the adjacent leg is 96 and the hypotenuse is 100.',
        'sine = opposite ÷ hypotenuse (SOH) = 28/100.',
        'Simplify: 28/100 = 7/25.',
        'Answer: 7/25',
      ],
      fig: {
        kind: 'poly',
        pts: [
          [0, 0],
          [8.8, 0],
          [0, 4],
        ],
        v: ['L', 'K', 'J'],
        s: ['96', '100', '28'],
        right: [0],
      },
    },
    {
      q: 'In right triangle JKL the right angle is at L, LK = 56, LJ = 90 and JK = 106. What is the cosine of angle J? Give a fraction in lowest terms.',
      a: '45/53',
      form: 'fraction',
      steps: [
        'For angle J, the opposite leg is 56, the adjacent leg is 90 and the hypotenuse is 106.',
        'cosine = adjacent ÷ hypotenuse (CAH) = 90/106.',
        'Simplify: 90/106 = 45/53.',
        'Answer: 45/53',
      ],
      fig: {
        kind: 'poly',
        pts: [
          [0, 0],
          [2.488888888888889, 0],
          [0, 4],
        ],
        v: ['L', 'K', 'J'],
        s: ['56', '106', '90'],
        right: [0],
      },
    },
    {
      q: 'In right triangle JKL the right angle is at L, LK = 20, LJ = 48 and JK = 52. What is the tangent of angle K? Give a fraction in lowest terms.',
      a: '12/5',
      form: 'fraction',
      steps: [
        'For angle K, the opposite leg is 48, the adjacent leg is 20 and the hypotenuse is 52.',
        'tangent = opposite ÷ adjacent (TOA) = 48/20.',
        'Simplify: 48/20 = 12/5.',
        'Answer: 12/5',
      ],
      fig: {
        kind: 'poly',
        pts: [
          [0, 0],
          [1.8, 0],
          [0, 4],
        ],
        v: ['L', 'K', 'J'],
        s: ['20', '52', '48'],
        right: [0],
      },
    },
    {
      q: 'In right triangle JKL the right angle is at L, LK = 32, LJ = 60 and JK = 68. What is the tangent of angle K? Give a fraction in lowest terms.',
      a: '15/8',
      form: 'fraction',
      steps: [
        'For angle K, the opposite leg is 60, the adjacent leg is 32 and the hypotenuse is 68.',
        'tangent = opposite ÷ adjacent (TOA) = 60/32.',
        'Simplify: 60/32 = 15/8.',
        'Answer: 15/8',
      ],
      fig: {
        kind: 'poly',
        pts: [
          [0, 0],
          [2.1333333333333333, 0],
          [0, 4],
        ],
        v: ['L', 'K', 'J'],
        s: ['32', '68', '60'],
        right: [0],
      },
    },
    {
      q: 'In right triangle JKL the right angle is at L, LK = 60, LJ = 25 and JK = 65. What is the sine of angle J? Give a fraction in lowest terms.',
      a: '12/13',
      form: 'fraction',
      steps: [
        'For angle J, the opposite leg is 60, the adjacent leg is 25 and the hypotenuse is 65.',
        'sine = opposite ÷ hypotenuse (SOH) = 60/65.',
        'Simplify: 60/65 = 12/13.',
        'Answer: 12/13',
      ],
      fig: {
        kind: 'poly',
        pts: [
          [0, 0],
          [8.8, 0],
          [0, 4],
        ],
        v: ['L', 'K', 'J'],
        s: ['60', '65', '25'],
        right: [0],
      },
    },
    {
      q: 'In right triangle JKL the right angle is at L, LK = 90, LJ = 48 and JK = 102. What is the sine of angle K? Give a fraction in lowest terms.',
      a: '8/17',
      form: 'fraction',
      steps: [
        'For angle K, the opposite leg is 48, the adjacent leg is 90 and the hypotenuse is 102.',
        'sine = opposite ÷ hypotenuse (SOH) = 48/102.',
        'Simplify: 48/102 = 8/17.',
        'Answer: 8/17',
      ],
      fig: {
        kind: 'poly',
        pts: [
          [0, 0],
          [7.5, 0],
          [0, 4],
        ],
        v: ['L', 'K', 'J'],
        s: ['90', '102', '48'],
        right: [0],
      },
    },
    {
      q: 'In right triangle JKL the right angle is at L, LK = 75, LJ = 40 and JK = 85. What is the tangent of angle K? Give a fraction in lowest terms.',
      a: '8/15',
      form: 'fraction',
      steps: [
        'For angle K, the opposite leg is 40, the adjacent leg is 75 and the hypotenuse is 85.',
        'tangent = opposite ÷ adjacent (TOA) = 40/75.',
        'Simplify: 40/75 = 8/15.',
        'Answer: 8/15',
      ],
      fig: {
        kind: 'poly',
        pts: [
          [0, 0],
          [7.5, 0],
          [0, 4],
        ],
        v: ['L', 'K', 'J'],
        s: ['75', '85', '40'],
        right: [0],
      },
    },
    {
      q: 'In right triangle JKL the right angle is at L, LK = 20, LJ = 48 and JK = 52. What is the sine of angle J? Give a fraction in lowest terms.',
      a: '5/13',
      form: 'fraction',
      steps: [
        'For angle J, the opposite leg is 20, the adjacent leg is 48 and the hypotenuse is 52.',
        'sine = opposite ÷ hypotenuse (SOH) = 20/52.',
        'Simplify: 20/52 = 5/13.',
        'Answer: 5/13',
      ],
      fig: {
        kind: 'poly',
        pts: [
          [0, 0],
          [1.8, 0],
          [0, 4],
        ],
        v: ['L', 'K', 'J'],
        s: ['20', '52', '48'],
        right: [0],
      },
    },
    {
      q: 'In right triangle JKL the right angle is at L, LK = 80, LJ = 84 and JK = 116. What is the sine of angle K? Give a fraction in lowest terms.',
      a: '21/29',
      form: 'fraction',
      steps: [
        'For angle K, the opposite leg is 84, the adjacent leg is 80 and the hypotenuse is 116.',
        'sine = opposite ÷ hypotenuse (SOH) = 84/116.',
        'Simplify: 84/116 = 21/29.',
        'Answer: 21/29',
      ],
      fig: {
        kind: 'poly',
        pts: [
          [0, 0],
          [3.8095238095238093, 0],
          [0, 4],
        ],
        v: ['L', 'K', 'J'],
        s: ['80', '116', '84'],
        right: [0],
      },
    },
    {
      q: 'In right triangle JKL the right angle is at L, LK = 9, LJ = 12 and JK = 15. What is the sine of angle J? Give a fraction in lowest terms.',
      a: '3/5',
      form: 'fraction',
      steps: [
        'For angle J, the opposite leg is 9, the adjacent leg is 12 and the hypotenuse is 15.',
        'sine = opposite ÷ hypotenuse (SOH) = 9/15.',
        'Simplify: 9/15 = 3/5.',
        'Answer: 3/5',
      ],
      fig: {
        kind: 'poly',
        pts: [
          [0, 0],
          [3, 0],
          [0, 4],
        ],
        v: ['L', 'K', 'J'],
        s: ['9', '15', '12'],
        right: [0],
      },
    },
    {
      q: 'In right triangle JKL the right angle is at L, LK = 72, LJ = 30 and JK = 78. What is the cosine of angle K? Give a fraction in lowest terms.',
      a: '12/13',
      form: 'fraction',
      steps: [
        'For angle K, the opposite leg is 30, the adjacent leg is 72 and the hypotenuse is 78.',
        'cosine = adjacent ÷ hypotenuse (CAH) = 72/78.',
        'Simplify: 72/78 = 12/13.',
        'Answer: 12/13',
      ],
      fig: {
        kind: 'poly',
        pts: [
          [0, 0],
          [8.8, 0],
          [0, 4],
        ],
        v: ['L', 'K', 'J'],
        s: ['72', '78', '30'],
        right: [0],
      },
    },
    {
      q: 'In right triangle JKL the right angle is at L, LK = 9, LJ = 12 and JK = 15. What is the tangent of angle J? Give a fraction in lowest terms.',
      a: '3/4',
      form: 'fraction',
      steps: [
        'For angle J, the opposite leg is 9, the adjacent leg is 12 and the hypotenuse is 15.',
        'tangent = opposite ÷ adjacent (TOA) = 9/12.',
        'Simplify: 9/12 = 3/4.',
        'Answer: 3/4',
      ],
      fig: {
        kind: 'poly',
        pts: [
          [0, 0],
          [3, 0],
          [0, 4],
        ],
        v: ['L', 'K', 'J'],
        s: ['9', '15', '12'],
        right: [0],
      },
    },
    {
      q: 'In right triangle JKL the right angle is at L, LK = 12, LJ = 35 and JK = 37. What is the tangent of angle J? Give a fraction in lowest terms.',
      a: '12/35',
      form: 'fraction',
      steps: [
        'For angle J, the opposite leg is 12, the adjacent leg is 35 and the hypotenuse is 37.',
        'tangent = opposite ÷ adjacent (TOA) = 12/35.',
        'It is already in lowest terms.',
        'Answer: 12/35',
      ],
      fig: {
        kind: 'poly',
        pts: [
          [0, 0],
          [1.8, 0],
          [0, 4],
        ],
        v: ['L', 'K', 'J'],
        s: ['12', '37', '35'],
        right: [0],
      },
    },
    {
      q: 'In right triangle JKL the right angle is at L and sin K = 24/25. What is cos J?',
      a: '24/25',
      form: 'fraction',
      steps: [
        'The acute angles are complementary, and the sine of one equals the cosine of the other: cos J = sin K.',
        'cos J = 24/25.',
        'Answer: 24/25',
      ],
    },
    {
      q: 'In right triangle JKL the right angle is at L and tan J = 9/40. What is tan K?',
      a: '40/9',
      form: 'fraction',
      steps: [
        'The acute angles are complementary, so the opposite and adjacent legs swap: tan K = 1 ÷ tan J.',
        'tan K = 40/9.',
        'Answer: 40/9',
      ],
    },
    {
      q: 'In right triangle JKL the right angle is at L and sin K = 16/65. What is cos J?',
      a: '16/65',
      form: 'fraction',
      steps: [
        'The acute angles are complementary, and the sine of one equals the cosine of the other: cos J = sin K.',
        'cos J = 16/65.',
        'Answer: 16/65',
      ],
    },
    {
      q: 'In right triangle JKL the right angle is at L and sin K = 4/5. What is cos J?',
      a: '4/5',
      form: 'fraction',
      steps: [
        'The acute angles are complementary, and the sine of one equals the cosine of the other: cos J = sin K.',
        'cos J = 4/5.',
        'Answer: 4/5',
      ],
    },
    {
      q: 'In right triangle JKL the right angle is at L and tan K = 24/7. What is tan J?',
      a: '7/24',
      form: 'fraction',
      steps: [
        'The acute angles are complementary, so the opposite and adjacent legs swap: tan J = 1 ÷ tan K.',
        'tan J = 7/24.',
        'Answer: 7/24',
      ],
    },
    {
      q: 'In right triangle JKL the right angle is at L and tan K = 35/12. What is tan J?',
      a: '12/35',
      form: 'fraction',
      steps: [
        'The acute angles are complementary, so the opposite and adjacent legs swap: tan J = 1 ÷ tan K.',
        'tan J = 12/35.',
        'Answer: 12/35',
      ],
    },
    {
      q: 'In right triangle ABC the right angle is at C and tan A = 20/21. The leg AC is 63. How long is BC?',
      a: '60',
      steps: [
        'tan A = opposite ÷ adjacent = BC ÷ AC, so BC = 20/21 × 63.',
        '63 ÷ 21 = 3, and 3 × 20 = 60.',
        'Answer: 60',
      ],
    },
    {
      q: 'In right triangle ABC the right angle is at C and tan A = 8/15. The leg AC is 90. How long is BC?',
      a: '48',
      steps: [
        'tan A = opposite ÷ adjacent = BC ÷ AC, so BC = 8/15 × 90.',
        '90 ÷ 15 = 6, and 6 × 8 = 48.',
        'Answer: 48',
      ],
    },
    {
      q: 'In right triangle ABC the right angle is at C and cos A = 60/61. The hypotenuse AB is 305. How long is AC?',
      a: '300',
      steps: [
        'cos A = adjacent ÷ hypotenuse = AC ÷ AB, so AC = 60/61 × 305.',
        '305 ÷ 61 = 5, and 5 × 60 = 300.',
        'Answer: 300',
      ],
    },
    {
      q: 'In right triangle ABC the right angle is at C and cos A = 15/17. The hypotenuse AB is 68. How long is AC?',
      a: '60',
      steps: [
        'cos A = adjacent ÷ hypotenuse = AC ÷ AB, so AC = 15/17 × 68.',
        '68 ÷ 17 = 4, and 4 × 15 = 60.',
        'Answer: 60',
      ],
    },
    {
      q: 'In right triangle ABC the right angle is at C and sin A = 15/17. The hypotenuse AB is 102. How long is BC?',
      a: '90',
      steps: [
        'sin A = opposite ÷ hypotenuse = BC ÷ AB, so BC = 15/17 × 102.',
        '102 ÷ 17 = 6, and 6 × 15 = 90.',
        'Answer: 90',
      ],
    },
    {
      q: 'In right triangle ABC the right angle is at C and cos A = 12/13. The hypotenuse AB is 52. How long is AC?',
      a: '48',
      steps: [
        'cos A = adjacent ÷ hypotenuse = AC ÷ AB, so AC = 12/13 × 52.',
        '52 ÷ 13 = 4, and 4 × 12 = 48.',
        'Answer: 48',
      ],
    },
    {
      q: 'If sin (2x + 10)° = cos (3x + 10)°, what is x?',
      a: '14',
      steps: [
        'The sine of an angle equals the cosine of its complement, so the two angles add up to 90°.',
        '(2x + 10) + (3x + 10) = 90.',
        '5x + 20 = 90, so 5x = 70.',
        'x = 14.',
        'Answer: 14',
      ],
    },
    {
      q: 'If sin (4x + 10)° = cos (2x + 32)°, what is x?',
      a: '8',
      steps: [
        'The sine of an angle equals the cosine of its complement, so the two angles add up to 90°.',
        '(4x + 10) + (2x + 32) = 90.',
        '6x + 42 = 90, so 6x = 48.',
        'x = 8.',
        'Answer: 8',
      ],
    },
    {
      q: 'If sin (2x + 18)° = cos (4x + 24)°, what is x?',
      a: '8',
      steps: [
        'The sine of an angle equals the cosine of its complement, so the two angles add up to 90°.',
        '(2x + 18) + (4x + 24) = 90.',
        '6x + 42 = 90, so 6x = 48.',
        'x = 8.',
        'Answer: 8',
      ],
    },
    {
      q: 'If sin (x + 19)° = cos (x + 25)°, what is x?',
      a: '23',
      steps: [
        'The sine of an angle equals the cosine of its complement, so the two angles add up to 90°.',
        '(x + 19) + (x + 25) = 90.',
        '2x + 44 = 90, so 2x = 46.',
        'x = 23.',
        'Answer: 23',
      ],
    },
    {
      q: 'If sin (x + 12)° = cos (4x + 33)°, what is x?',
      a: '9',
      steps: [
        'The sine of an angle equals the cosine of its complement, so the two angles add up to 90°.',
        '(x + 12) + (4x + 33) = 90.',
        '5x + 45 = 90, so 5x = 45.',
        'x = 9.',
        'Answer: 9',
      ],
    },
    {
      q: 'If sin (3x)° = cos (3x + 12)°, what is x?',
      a: '13',
      steps: [
        'The sine of an angle equals the cosine of its complement, so the two angles add up to 90°.',
        '(3x) + (3x + 12) = 90.',
        '6x + 12 = 90, so 6x = 78.',
        'x = 13.',
        'Answer: 13',
      ],
    },
    {
      q: 'In a right triangle, tan A = 40/9. What is cos A? Give a fraction.',
      a: '9/41',
      form: 'fraction',
      steps: [
        'tan A = 40/9, so take opposite = 40 and adjacent = 9.',
        'The hypotenuse is √(40² + 9²) = √1681 = 41.',
        'cos A = adjacent ÷ hypotenuse = 9/41.',
        'Answer: 9/41',
      ],
    },
    {
      q: 'In a right triangle, tan A = 21/20. What is cos A? Give a fraction.',
      a: '20/29',
      form: 'fraction',
      steps: [
        'tan A = 21/20, so take opposite = 21 and adjacent = 20.',
        'The hypotenuse is √(21² + 20²) = √841 = 29.',
        'cos A = adjacent ÷ hypotenuse = 20/29.',
        'Answer: 20/29',
      ],
    },
    {
      q: 'In a right triangle, tan A = 20/21. What is sin A? Give a fraction.',
      a: '20/29',
      form: 'fraction',
      steps: [
        'tan A = 20/21, so take opposite = 20 and adjacent = 21.',
        'The hypotenuse is √(20² + 21²) = √841 = 29.',
        'sin A = opposite ÷ hypotenuse = 20/29.',
        'Answer: 20/29',
      ],
    },
    {
      q: 'In a right triangle, tan A = 9/40. What is sin A? Give a fraction.',
      a: '9/41',
      form: 'fraction',
      steps: [
        'tan A = 9/40, so take opposite = 9 and adjacent = 40.',
        'The hypotenuse is √(9² + 40²) = √1681 = 41.',
        'sin A = opposite ÷ hypotenuse = 9/41.',
        'Answer: 9/41',
      ],
    },
    {
      q: 'In a right triangle, tan A = 4/3. What is sin A? Give a fraction.',
      a: '4/5',
      form: 'fraction',
      steps: [
        'tan A = 4/3, so take opposite = 4 and adjacent = 3.',
        'The hypotenuse is √(4² + 3²) = √25 = 5.',
        'sin A = opposite ÷ hypotenuse = 4/5.',
        'Answer: 4/5',
      ],
    },
    {
      q: 'In a right triangle, tan A = 11/60. What is cos A? Give a fraction.',
      a: '60/61',
      form: 'fraction',
      steps: [
        'tan A = 11/60, so take opposite = 11 and adjacent = 60.',
        'The hypotenuse is √(11² + 60²) = √3721 = 61.',
        'cos A = adjacent ÷ hypotenuse = 60/61.',
        'Answer: 60/61',
      ],
    },
    {
      q: 'A 122-foot wire reaches from level ground to a vertical wall. Its base is 22 feet from the wall. What is the cosine of the angle it makes with the ground? Give a fraction.',
      a: '11/61',
      form: 'fraction',
      steps: [
        'The height is √(122² − 22²) = √14400 = 120.',
        'cosine = adjacent ÷ hypotenuse = 22/122 = 11/61.',
        'Answer: 11/61',
      ],
    },
    {
      q: 'A 10-foot ladder reaches from level ground to a vertical wall. Its base is 8 feet from the wall. How many feet above the ground does it touch the wall?',
      a: '6',
      steps: [
        'The wall, the ground and the line form a right triangle, with the line as the hypotenuse.',
        'height² = 10² − 8² = 100 − 64 = 36.',
        'height = 6.',
        'Answer: 6',
      ],
    },
    {
      q: "A 58-foot ramp rises from level ground to a platform. The ramp's base is 40 feet from the platform's wall. How many feet above the ground does it touch the wall?",
      a: '42',
      steps: [
        'The wall, the ground and the line form a right triangle, with the line as the hypotenuse.',
        'height² = 58² − 40² = 3364 − 1600 = 1764.',
        'height = 42.',
        'Answer: 42',
      ],
    },
    {
      q: 'A 41-foot wire reaches from level ground to a vertical wall. Its base is 9 feet from the wall. How many feet above the ground does it touch the wall?',
      a: '40',
      steps: [
        'The wall, the ground and the line form a right triangle, with the line as the hypotenuse.',
        'height² = 41² − 9² = 1681 − 81 = 1600.',
        'height = 40.',
        'Answer: 40',
      ],
    },
    {
      q: 'A 26-foot ladder reaches from level ground to a vertical wall. Its base is 24 feet from the wall. What is the cosine of the angle it makes with the ground? Give a fraction.',
      a: '12/13',
      form: 'fraction',
      steps: [
        'The height is √(26² − 24²) = √100 = 10.',
        'cosine = adjacent ÷ hypotenuse = 24/26 = 12/13.',
        'Answer: 12/13',
      ],
    },
    {
      q: 'A 41-foot wire reaches from level ground to a vertical wall. Its base is 9 feet from the wall. What is the cosine of the angle it makes with the ground? Give a fraction.',
      a: '9/41',
      form: 'fraction',
      steps: [
        'The height is √(41² − 9²) = √1600 = 40.',
        'cosine = adjacent ÷ hypotenuse = 9/41 = 9/41.',
        'Answer: 9/41',
      ],
    },
    {
      q: 'In right triangle ABC the right angle is at C, sin A = 4/5 and the hypotenuse is 35. How long is the leg AC?',
      a: '21',
      steps: [
        'Scale the 4-3-5 triangle: 35 ÷ 5 = 7.',
        'The side opposite A is 28 and the hypotenuse is 35.',
        'AC² = 35² − 28² = 441, so AC = 21.',
        'Answer: 21',
      ],
    },
    {
      q: 'In right triangle ABC the right angle is at C, sin A = 11/61 and the hypotenuse is 305. How long is the leg AC?',
      a: '300',
      steps: [
        'Scale the 11-60-61 triangle: 305 ÷ 61 = 5.',
        'The side opposite A is 55 and the hypotenuse is 305.',
        'AC² = 305² − 55² = 90000, so AC = 300.',
        'Answer: 300',
      ],
    },
    {
      q: 'In right triangle ABC the right angle is at C, sin A = 12/37 and the hypotenuse is 296. How long is the leg AC?',
      a: '280',
      steps: [
        'Scale the 12-35-37 triangle: 296 ÷ 37 = 8.',
        'The side opposite A is 96 and the hypotenuse is 296.',
        'AC² = 296² − 96² = 78400, so AC = 280.',
        'Answer: 280',
      ],
    },
    {
      q: 'In right triangle ABC the right angle is at C, sin A = 8/17 and the hypotenuse is 85. How long is the leg AC?',
      a: '75',
      steps: [
        'Scale the 8-15-17 triangle: 85 ÷ 17 = 5.',
        'The side opposite A is 40 and the hypotenuse is 85.',
        'AC² = 85² − 40² = 5625, so AC = 75.',
        'Answer: 75',
      ],
    },
  ],
  segment: [
    {
      q: 'Segment MN has endpoints M(5, −1) and N(23, −7). Point P is on MN so that MP : PN = 1 : 2. What is the x-coordinate of P?',
      a: '11',
      steps: [
        'MP : PN = 1 : 2, so the segment is 1 + 2 = 3 equal steps and P is 1 of them from M.',
        'The change in x from M to N is 23 − 5 = 18.',
        'P is 1/3 of the way: 1/3 × 18 = 6.',
        '5 + 6 = 11.',
        'Answer: 11',
      ],
      fig: {
        kind: 'grid',
        x: [-1, 24],
        y: [-8, 1],
        pts: [
          {
            at: [5, -1],
            label: 'M (5, −1)',
          },
          {
            at: [11, -3],
            label: 'P',
          },
          {
            at: [23, -7],
            label: 'N (23, −7)',
          },
        ],
        lines: [
          {
            pts: [
              [5, -1],
              [11, -3],
              [23, -7],
            ],
          },
        ],
      },
    },
    {
      q: 'Segment MN has endpoints M(8, 2) and N(3, −3). Point P is on MN so that MP : PN = 4 : 1. What is the y-coordinate of P?',
      a: '-2',
      steps: [
        'MP : PN = 4 : 1, so the segment is 4 + 1 = 5 equal steps and P is 4 of them from M.',
        'The change in y from M to N is −3 − 2 = −5.',
        'P is 4/5 of the way: 4/5 × −5 = −4.',
        '2 + −4 = −2.',
        'Answer: −2',
      ],
      fig: {
        kind: 'grid',
        x: [-1, 9],
        y: [-4, 3],
        pts: [
          {
            at: [8, 2],
            label: 'M (8, 2)',
          },
          {
            at: [4, -2],
            label: 'P',
          },
          {
            at: [3, -3],
            label: 'N (3, −3)',
          },
        ],
        lines: [
          {
            pts: [
              [8, 2],
              [4, -2],
              [3, -3],
            ],
          },
        ],
      },
    },
    {
      q: 'Segment MN has endpoints M(−1, −7) and N(3, −27). Point P is on MN so that MP : PN = 3 : 1. What is the x-coordinate of P?',
      a: '2',
      steps: [
        'MP : PN = 3 : 1, so the segment is 3 + 1 = 4 equal steps and P is 3 of them from M.',
        'The change in x from M to N is 3 − −1 = 4.',
        'P is 3/4 of the way: 3/4 × 4 = 3.',
        '−1 + 3 = 2.',
        'Answer: 2',
      ],
      fig: {
        kind: 'grid',
        x: [-2, 4],
        y: [-28, 1],
        pts: [
          {
            at: [-1, -7],
            label: 'M (−1, −7)',
          },
          {
            at: [2, -22],
            label: 'P',
          },
          {
            at: [3, -27],
            label: 'N (3, −27)',
          },
        ],
        lines: [
          {
            pts: [
              [-1, -7],
              [2, -22],
              [3, -27],
            ],
          },
        ],
      },
    },
    {
      q: 'Segment MN has endpoints M(4, −5) and N(9, −30). Point P is on MN so that MP : PN = 1 : 4. What is the x-coordinate of P?',
      a: '5',
      steps: [
        'MP : PN = 1 : 4, so the segment is 1 + 4 = 5 equal steps and P is 1 of them from M.',
        'The change in x from M to N is 9 − 4 = 5.',
        'P is 1/5 of the way: 1/5 × 5 = 1.',
        '4 + 1 = 5.',
        'Answer: 5',
      ],
      fig: {
        kind: 'grid',
        x: [-1, 10],
        y: [-31, 1],
        pts: [
          {
            at: [4, -5],
            label: 'M (4, −5)',
          },
          {
            at: [5, -10],
            label: 'P',
          },
          {
            at: [9, -30],
            label: 'N (9, −30)',
          },
        ],
        lines: [
          {
            pts: [
              [4, -5],
              [5, -10],
              [9, -30],
            ],
          },
        ],
      },
    },
    {
      q: 'Segment MN has endpoints M(−7, 2) and N(35, −40). Point P is on MN so that MP : PN = 3 : 4. What is the x-coordinate of P?',
      a: '11',
      steps: [
        'MP : PN = 3 : 4, so the segment is 3 + 4 = 7 equal steps and P is 3 of them from M.',
        'The change in x from M to N is 35 − −7 = 42.',
        'P is 3/7 of the way: 3/7 × 42 = 18.',
        '−7 + 18 = 11.',
        'Answer: 11',
      ],
      fig: {
        kind: 'grid',
        x: [-8, 36],
        y: [-41, 3],
        pts: [
          {
            at: [-7, 2],
            label: 'M (−7, 2)',
          },
          {
            at: [11, -16],
            label: 'P',
          },
          {
            at: [35, -40],
            label: 'N (35, −40)',
          },
        ],
        lines: [
          {
            pts: [
              [-7, 2],
              [11, -16],
              [35, -40],
            ],
          },
        ],
      },
    },
    {
      q: 'Segment MN has endpoints M(−6, 0) and N(19, −30). Point P is on MN so that MP : PN = 2 : 3. What is the x-coordinate of P?',
      a: '4',
      steps: [
        'MP : PN = 2 : 3, so the segment is 2 + 3 = 5 equal steps and P is 2 of them from M.',
        'The change in x from M to N is 19 − −6 = 25.',
        'P is 2/5 of the way: 2/5 × 25 = 10.',
        '−6 + 10 = 4.',
        'Answer: 4',
      ],
      fig: {
        kind: 'grid',
        x: [-7, 20],
        y: [-31, 1],
        pts: [
          {
            at: [-6, 0],
            label: 'M (−6, 0)',
          },
          {
            at: [4, -12],
            label: 'P',
          },
          {
            at: [19, -30],
            label: 'N (19, −30)',
          },
        ],
        lines: [
          {
            pts: [
              [-6, 0],
              [4, -12],
              [19, -30],
            ],
          },
        ],
      },
    },
    {
      q: 'Segment MN has endpoints M(−1, −1) and N(23, 19). Point P is on MN so that MP : PN = 3 : 1. What is the x-coordinate of P?',
      a: '17',
      steps: [
        'MP : PN = 3 : 1, so the segment is 3 + 1 = 4 equal steps and P is 3 of them from M.',
        'The change in x from M to N is 23 − −1 = 24.',
        'P is 3/4 of the way: 3/4 × 24 = 18.',
        '−1 + 18 = 17.',
        'Answer: 17',
      ],
      fig: {
        kind: 'grid',
        x: [-2, 24],
        y: [-2, 20],
        pts: [
          {
            at: [-1, -1],
            label: 'M (−1, −1)',
          },
          {
            at: [17, 14],
            label: 'P',
          },
          {
            at: [23, 19],
            label: 'N (23, 19)',
          },
        ],
        lines: [
          {
            pts: [
              [-1, -1],
              [17, 14],
              [23, 19],
            ],
          },
        ],
      },
    },
    {
      q: 'Segment MN has endpoints M(5, 9) and N(−16, 37). Point P is on MN so that MP : PN = 4 : 3. What is the y-coordinate of P?',
      a: '25',
      steps: [
        'MP : PN = 4 : 3, so the segment is 4 + 3 = 7 equal steps and P is 4 of them from M.',
        'The change in y from M to N is 37 − 9 = 28.',
        'P is 4/7 of the way: 4/7 × 28 = 16.',
        '9 + 16 = 25.',
        'Answer: 25',
      ],
      fig: {
        kind: 'grid',
        x: [-17, 6],
        y: [-1, 38],
        pts: [
          {
            at: [5, 9],
            label: 'M (5, 9)',
          },
          {
            at: [-7, 25],
            label: 'P',
          },
          {
            at: [-16, 37],
            label: 'N (−16, 37)',
          },
        ],
        lines: [
          {
            pts: [
              [5, 9],
              [-7, 25],
              [-16, 37],
            ],
          },
        ],
      },
    },
    {
      q: 'Segment MN has endpoints M(−1, 9) and N(24, 34). Point P is on MN so that MP : PN = 1 : 4. What is the x-coordinate of P?',
      a: '4',
      steps: [
        'MP : PN = 1 : 4, so the segment is 1 + 4 = 5 equal steps and P is 1 of them from M.',
        'The change in x from M to N is 24 − −1 = 25.',
        'P is 1/5 of the way: 1/5 × 25 = 5.',
        '−1 + 5 = 4.',
        'Answer: 4',
      ],
      fig: {
        kind: 'grid',
        x: [-2, 25],
        y: [-1, 35],
        pts: [
          {
            at: [-1, 9],
            label: 'M (−1, 9)',
          },
          {
            at: [4, 14],
            label: 'P',
          },
          {
            at: [24, 34],
            label: 'N (24, 34)',
          },
        ],
        lines: [
          {
            pts: [
              [-1, 9],
              [4, 14],
              [24, 34],
            ],
          },
        ],
      },
    },
    {
      q: 'Segment MN has endpoints M(−4, −6) and N(−24, −18). Point P is on MN so that MP : PN = 1 : 3. What is the x-coordinate of P?',
      a: '-9',
      steps: [
        'MP : PN = 1 : 3, so the segment is 1 + 3 = 4 equal steps and P is 1 of them from M.',
        'The change in x from M to N is −24 − −4 = −20.',
        'P is 1/4 of the way: 1/4 × −20 = −5.',
        '−4 + −5 = −9.',
        'Answer: −9',
      ],
      fig: {
        kind: 'grid',
        x: [-25, 1],
        y: [-19, 1],
        pts: [
          {
            at: [-4, -6],
            label: 'M (−4, −6)',
          },
          {
            at: [-9, -9],
            label: 'P',
          },
          {
            at: [-24, -18],
            label: 'N (−24, −18)',
          },
        ],
        lines: [
          {
            pts: [
              [-4, -6],
              [-9, -9],
              [-24, -18],
            ],
          },
        ],
      },
    },
    {
      q: 'Segment MN has endpoints M(−7, 2) and N(1, 14). Point P is on MN so that MP : PN = 3 : 1. What is the y-coordinate of P?',
      a: '11',
      steps: [
        'MP : PN = 3 : 1, so the segment is 3 + 1 = 4 equal steps and P is 3 of them from M.',
        'The change in y from M to N is 14 − 2 = 12.',
        'P is 3/4 of the way: 3/4 × 12 = 9.',
        '2 + 9 = 11.',
        'Answer: 11',
      ],
      fig: {
        kind: 'grid',
        x: [-8, 2],
        y: [-1, 15],
        pts: [
          {
            at: [-7, 2],
            label: 'M (−7, 2)',
          },
          {
            at: [-1, 11],
            label: 'P',
          },
          {
            at: [1, 14],
            label: 'N (1, 14)',
          },
        ],
        lines: [
          {
            pts: [
              [-7, 2],
              [-1, 11],
              [1, 14],
            ],
          },
        ],
      },
    },
    {
      q: 'Segment MN has endpoints M(−8, 8) and N(7, −12). Point P is on MN so that MP : PN = 3 : 2. What is the x-coordinate of P?',
      a: '1',
      steps: [
        'MP : PN = 3 : 2, so the segment is 3 + 2 = 5 equal steps and P is 3 of them from M.',
        'The change in x from M to N is 7 − −8 = 15.',
        'P is 3/5 of the way: 3/5 × 15 = 9.',
        '−8 + 9 = 1.',
        'Answer: 1',
      ],
      fig: {
        kind: 'grid',
        x: [-9, 8],
        y: [-13, 9],
        pts: [
          {
            at: [-8, 8],
            label: 'M (−8, 8)',
          },
          {
            at: [1, -4],
            label: 'P',
          },
          {
            at: [7, -12],
            label: 'N (7, −12)',
          },
        ],
        lines: [
          {
            pts: [
              [-8, 8],
              [1, -4],
              [7, -12],
            ],
          },
        ],
      },
    },
    {
      q: 'Segment MN has endpoints M(5, −4) and N(−15, −19). Point P is on MN so that MP : PN = 1 : 4. What is the x-coordinate of P?',
      a: '1',
      steps: [
        'MP : PN = 1 : 4, so the segment is 1 + 4 = 5 equal steps and P is 1 of them from M.',
        'The change in x from M to N is −15 − 5 = −20.',
        'P is 1/5 of the way: 1/5 × −20 = −4.',
        '5 + −4 = 1.',
        'Answer: 1',
      ],
      fig: {
        kind: 'grid',
        x: [-16, 6],
        y: [-20, 1],
        pts: [
          {
            at: [5, -4],
            label: 'M (5, −4)',
          },
          {
            at: [1, -7],
            label: 'P',
          },
          {
            at: [-15, -19],
            label: 'N (−15, −19)',
          },
        ],
        lines: [
          {
            pts: [
              [5, -4],
              [1, -7],
              [-15, -19],
            ],
          },
        ],
      },
    },
    {
      q: 'Segment MN has endpoints M(4, −7) and N(−11, 23). Point P is on MN so that MP : PN = 1 : 4. What is the x-coordinate of P?',
      a: '1',
      steps: [
        'MP : PN = 1 : 4, so the segment is 1 + 4 = 5 equal steps and P is 1 of them from M.',
        'The change in x from M to N is −11 − 4 = −15.',
        'P is 1/5 of the way: 1/5 × −15 = −3.',
        '4 + −3 = 1.',
        'Answer: 1',
      ],
      fig: {
        kind: 'grid',
        x: [-12, 5],
        y: [-8, 24],
        pts: [
          {
            at: [4, -7],
            label: 'M (4, −7)',
          },
          {
            at: [1, -1],
            label: 'P',
          },
          {
            at: [-11, 23],
            label: 'N (−11, 23)',
          },
        ],
        lines: [
          {
            pts: [
              [4, -7],
              [1, -1],
              [-11, 23],
            ],
          },
        ],
      },
    },
    {
      q: 'Segment MN has endpoints M(−9, 9) and N(−33, 21). Point P is on MN so that MP : PN = 3 : 1. What is the x-coordinate of P?',
      a: '-27',
      steps: [
        'MP : PN = 3 : 1, so the segment is 3 + 1 = 4 equal steps and P is 3 of them from M.',
        'The change in x from M to N is −33 − −9 = −24.',
        'P is 3/4 of the way: 3/4 × −24 = −18.',
        '−9 + −18 = −27.',
        'Answer: −27',
      ],
      fig: {
        kind: 'grid',
        x: [-34, 1],
        y: [-1, 22],
        pts: [
          {
            at: [-9, 9],
            label: 'M (−9, 9)',
          },
          {
            at: [-27, 18],
            label: 'P',
          },
          {
            at: [-33, 21],
            label: 'N (−33, 21)',
          },
        ],
        lines: [
          {
            pts: [
              [-9, 9],
              [-27, 18],
              [-33, 21],
            ],
          },
        ],
      },
    },
    {
      q: 'Segment MN has endpoints M(−8, −8) and N(12, 12). Point P is on MN so that MP : PN = 1 : 3. What is the x-coordinate of P?',
      a: '-3',
      steps: [
        'MP : PN = 1 : 3, so the segment is 1 + 3 = 4 equal steps and P is 1 of them from M.',
        'The change in x from M to N is 12 − −8 = 20.',
        'P is 1/4 of the way: 1/4 × 20 = 5.',
        '−8 + 5 = −3.',
        'Answer: −3',
      ],
      fig: {
        kind: 'grid',
        x: [-9, 13],
        y: [-9, 13],
        pts: [
          {
            at: [-8, -8],
            label: 'M (−8, −8)',
          },
          {
            at: [-3, -3],
            label: 'P',
          },
          {
            at: [12, 12],
            label: 'N (12, 12)',
          },
        ],
        lines: [
          {
            pts: [
              [-8, -8],
              [-3, -3],
              [12, 12],
            ],
          },
        ],
      },
    },
    {
      q: 'Point P is 3/4 of the way from M(−1, 1) to N(−21, −11) along segment MN. What is the x-coordinate of P?',
      a: '-16',
      steps: [
        'The change in x from M to N is −21 − −1 = −20.',
        '3/4 of −20 is −15.',
        '−1 + −15 = −16.',
        'Answer: −16',
      ],
    },
    {
      q: 'Point P is 3/5 of the way from M(−9, 1) to N(21, −24) along segment MN. What is the x-coordinate of P?',
      a: '9',
      steps: [
        'The change in x from M to N is 21 − −9 = 30.',
        '3/5 of 30 is 18.',
        '−9 + 18 = 9.',
        'Answer: 9',
      ],
    },
    {
      q: 'Point P is 1/5 of the way from M(8, −1) to N(−12, −6) along segment MN. What is the y-coordinate of P?',
      a: '-2',
      steps: [
        'The change in y from M to N is −6 − −1 = −5.',
        '1/5 of −5 is −1.',
        '−1 + −1 = −2.',
        'Answer: −2',
      ],
    },
    {
      q: 'Point P is 1/3 of the way from M(−8, −3) to N(7, 15) along segment MN. What is the y-coordinate of P?',
      a: '3',
      steps: [
        'The change in y from M to N is 15 − −3 = 18.',
        '1/3 of 18 is 6.',
        '−3 + 6 = 3.',
        'Answer: 3',
      ],
    },
    {
      q: 'Point P is 1/4 of the way from M(−1, 3) to N(19, −17) along segment MN. What is the x-coordinate of P?',
      a: '4',
      steps: [
        'The change in x from M to N is 19 − −1 = 20.',
        '1/4 of 20 is 5.',
        '−1 + 5 = 4.',
        'Answer: 4',
      ],
    },
    {
      q: 'Point P is 1/5 of the way from M(9, −1) to N(29, 4) along segment MN. What is the x-coordinate of P?',
      a: '13',
      steps: [
        'The change in x from M to N is 29 − 9 = 20.',
        '1/5 of 20 is 4.',
        '9 + 4 = 13.',
        'Answer: 13',
      ],
    },
    {
      q: 'M is (0, −3) and N is (−18, −15). Point P is on segment MN with MP : PN = 2 : 1. What is the sum of the coordinates of P?',
      a: '-23',
      steps: [
        'P is 2/3 of the way from M to N.',
        'x: 0 + 2/3 × −18 = −12.',
        'y: −3 + 2/3 × −12 = −11.',
        '−12 + −11 = −23.',
        'Answer: −23',
      ],
    },
    {
      q: 'M is (7, 0) and N is (42, 14). Point P is on segment MN with MP : PN = 4 : 3. What is the sum of the coordinates of P?',
      a: '35',
      steps: [
        'P is 4/7 of the way from M to N.',
        'x: 7 + 4/7 × 35 = 27.',
        'y: 0 + 4/7 × 14 = 8.',
        '27 + 8 = 35.',
        'Answer: 35',
      ],
    },
    {
      q: 'M is (8, 6) and N is (20, 22). Point P is on segment MN with MP : PN = 3 : 1. What is the sum of the coordinates of P?',
      a: '35',
      steps: [
        'P is 3/4 of the way from M to N.',
        'x: 8 + 3/4 × 12 = 17.',
        'y: 6 + 3/4 × 16 = 18.',
        '17 + 18 = 35.',
        'Answer: 35',
      ],
    },
    {
      q: 'M is (2, −6) and N is (6, −2). Point P is on segment MN with MP : PN = 3 : 1. What is the sum of the coordinates of P?',
      a: '2',
      steps: [
        'P is 3/4 of the way from M to N.',
        'x: 2 + 3/4 × 4 = 5.',
        'y: −6 + 3/4 × 4 = −3.',
        '5 + −3 = 2.',
        'Answer: 2',
      ],
    },
    {
      q: 'M is (−3, −8) and N is (21, −24). Point P is on segment MN with MP : PN = 1 : 3. What is the sum of the coordinates of P?',
      a: '-9',
      steps: [
        'P is 1/4 of the way from M to N.',
        'x: −3 + 1/4 × 24 = 3.',
        'y: −8 + 1/4 × −16 = −12.',
        '3 + −12 = −9.',
        'Answer: −9',
      ],
    },
    {
      q: 'M is (−7, 2) and N is (3, −28). Point P is on segment MN with MP : PN = 1 : 4. What is the sum of the coordinates of P?',
      a: '-9',
      steps: [
        'P is 1/5 of the way from M to N.',
        'x: −7 + 1/5 × 10 = −5.',
        'y: 2 + 1/5 × −30 = −4.',
        '−5 + −4 = −9.',
        'Answer: −9',
      ],
    },
    {
      q: 'Points M(6, −1) and N(18, −1) are the endpoints of a segment. P is on MN with MP : PN = 2 : 1. How long is MP?',
      a: '8',
      steps: [
        'The segment is horizontal, so MN = 12.',
        '2 + 1 = 3 equal parts, each 12 ÷ 3 = 4.',
        'MP = 2 × 4 = 8.',
        'Answer: 8',
      ],
    },
    {
      q: 'Points M(3, 2) and N(18, 2) are the endpoints of a segment. P is on MN with MP : PN = 2 : 1. How long is MP?',
      a: '10',
      steps: [
        'The segment is horizontal, so MN = 15.',
        '2 + 1 = 3 equal parts, each 15 ÷ 3 = 5.',
        'MP = 2 × 5 = 10.',
        'Answer: 10',
      ],
    },
    {
      q: 'Points M(−4, 7) and N(−4, 27) are the endpoints of a segment. P is on MN with MP : PN = 4 : 1. How long is MP?',
      a: '16',
      steps: [
        'The segment is vertical, so MN = 20.',
        '4 + 1 = 5 equal parts, each 20 ÷ 5 = 4.',
        'MP = 4 × 4 = 16.',
        'Answer: 16',
      ],
    },
    {
      q: 'Points M(−8, −8) and N(−8, 22) are the endpoints of a segment. P is on MN with MP : PN = 4 : 1. How long is MP?',
      a: '24',
      steps: [
        'The segment is vertical, so MN = 30.',
        '4 + 1 = 5 equal parts, each 30 ÷ 5 = 6.',
        'MP = 4 × 6 = 24.',
        'Answer: 24',
      ],
    },
    {
      q: 'Points M(0, 0) and N(5, 0) are the endpoints of a segment. P is on MN with MP : PN = 4 : 1. How long is MP?',
      a: '4',
      steps: [
        'The segment is horizontal, so MN = 5.',
        '4 + 1 = 5 equal parts, each 5 ÷ 5 = 1.',
        'MP = 4 × 1 = 4.',
        'Answer: 4',
      ],
    },
    {
      q: 'Points M(−3, 4) and N(−3, 32) are the endpoints of a segment. P is on MN with MP : PN = 3 : 4. How long is MP?',
      a: '12',
      steps: [
        'The segment is vertical, so MN = 28.',
        '3 + 4 = 7 equal parts, each 28 ÷ 7 = 4.',
        'MP = 3 × 4 = 12.',
        'Answer: 12',
      ],
    },
    {
      q: 'Point P(−24, −8) is on segment MN with MP : PN = 3 : 2. M is (−9, −2). What is the x-coordinate of N?',
      a: '-34',
      steps: [
        'The x-change from M to P is −24 − −9 = −15, which is 3 of the 5 equal parts.',
        'One part is −15 ÷ 3 = −5.',
        'All 5 parts: 5 × −5 = −25, so N is −9 + −25 = −34.',
        'Answer: −34',
      ],
    },
    {
      q: 'Point P(16, 10) is on segment MN with MP : PN = 2 : 3. M is (6, 0). What is the x-coordinate of N?',
      a: '31',
      steps: [
        'The x-change from M to P is 16 − 6 = 10, which is 2 of the 5 equal parts.',
        'One part is 10 ÷ 2 = 5.',
        'All 5 parts: 5 × 5 = 25, so N is 6 + 25 = 31.',
        'Answer: 31',
      ],
    },
    {
      q: 'Point P(−17, −7) is on segment MN with MP : PN = 3 : 4. M is (−2, 5). What is the x-coordinate of N?',
      a: '-37',
      steps: [
        'The x-change from M to P is −17 − −2 = −15, which is 3 of the 7 equal parts.',
        'One part is −15 ÷ 3 = −5.',
        'All 7 parts: 7 × −5 = −35, so N is −2 + −35 = −37.',
        'Answer: −37',
      ],
    },
    {
      q: 'Point P(21, −4) is on segment MN with MP : PN = 4 : 1. M is (5, 8). What is the x-coordinate of N?',
      a: '25',
      steps: [
        'The x-change from M to P is 21 − 5 = 16, which is 4 of the 5 equal parts.',
        'One part is 16 ÷ 4 = 4.',
        'All 5 parts: 5 × 4 = 20, so N is 5 + 20 = 25.',
        'Answer: 25',
      ],
    },
    {
      q: 'Point P(−2, 12) is on segment MN with MP : PN = 2 : 3. M is (−8, 6). What is the y-coordinate of N?',
      a: '21',
      steps: [
        'The y-change from M to P is 12 − 6 = 6, which is 2 of the 5 equal parts.',
        'One part is 6 ÷ 2 = 3.',
        'All 5 parts: 5 × 3 = 15, so N is 6 + 15 = 21.',
        'Answer: 21',
      ],
    },
    {
      q: 'Point P(−22, −23) is on segment MN with MP : PN = 4 : 1. M is (−2, −7). What is the y-coordinate of N?',
      a: '-27',
      steps: [
        'The y-change from M to P is −23 − −7 = −16, which is 4 of the 5 equal parts.',
        'One part is −16 ÷ 4 = −4.',
        'All 5 parts: 5 × −4 = −20, so N is −7 + −20 = −27.',
        'Answer: −27',
      ],
    },
    {
      q: 'Segment MN has endpoints M(−6, 7) and N(−16, 17), and P(−8, 9) is on it. What is MP ÷ PN? Give a fraction.',
      a: '1/4',
      form: 'fraction',
      steps: [
        'Use the x-values: MP is −8 − −6 = −2 and PN is −16 − −8 = −8.',
        'MP ÷ PN = −2/−8 = 1/4.',
        'Answer: 1/4',
      ],
    },
    {
      q: 'Segment MN has endpoints M(4, 0) and N(−16, 20), and P(−12, 16) is on it. What is MP ÷ PN? Give a fraction.',
      a: '4',
      steps: [
        'Use the x-values: MP is −12 − 4 = −16 and PN is −16 − −12 = −4.',
        'MP ÷ PN = −16/−4 = 4.',
        'Answer: 4',
      ],
    },
    {
      q: 'Segment MN has endpoints M(6, −5) and N(2, 7), and P(5, −2) is on it. What is MP ÷ PN? Give a fraction.',
      a: '1/3',
      form: 'fraction',
      steps: [
        'Use the x-values: MP is 5 − 6 = −1 and PN is 2 − 5 = −3.',
        'MP ÷ PN = −1/−3 = 1/3.',
        'Answer: 1/3',
      ],
    },
    {
      q: 'Segment MN has endpoints M(−1, 1) and N(24, −29), and P(19, −23) is on it. What is MP ÷ PN? Give a fraction.',
      a: '4',
      steps: [
        'Use the x-values: MP is 19 − −1 = 20 and PN is 24 − 19 = 5.',
        'MP ÷ PN = 20/5 = 4.',
        'Answer: 4',
      ],
    },
    {
      q: 'Segment MN has endpoints M(−6, 7) and N(15, 21), and P(6, 15) is on it. What is MP ÷ PN? Give a fraction.',
      a: '4/3',
      form: 'fraction',
      steps: [
        'Use the x-values: MP is 6 − −6 = 12 and PN is 15 − 6 = 9.',
        'MP ÷ PN = 12/9 = 4/3.',
        'Answer: 4/3',
      ],
    },
    {
      q: 'M is (−5, −8) and N is (2, −11). P is on segment MN with MP : PN = 1 : 3. What is the x-coordinate of P? Give a fraction if it is not a whole number.',
      a: '-13/4',
      form: 'fraction',
      steps: [
        'P is 1/4 of the way from M to N.',
        'x-change: 2 − −5 = 7, and 1/4 × 7 = 7/4.',
        '−5 + 7/4 = −13/4.',
        'Answer: −13/4',
      ],
    },
    {
      q: 'M is (2, 5) and N is (4, 14). P is on segment MN with MP : PN = 1 : 4. What is the x-coordinate of P? Give a fraction if it is not a whole number.',
      a: '12/5',
      form: 'fraction',
      steps: [
        'P is 1/5 of the way from M to N.',
        'x-change: 4 − 2 = 2, and 1/5 × 2 = 2/5.',
        '2 + 2/5 = 12/5.',
        'Answer: 12/5',
      ],
    },
    {
      q: 'M is (−8, 0) and N is (−10, −2). P is on segment MN with MP : PN = 1 : 3. What is the x-coordinate of P? Give a fraction if it is not a whole number.',
      a: '-17/2',
      form: 'fraction',
      steps: [
        'P is 1/4 of the way from M to N.',
        'x-change: −10 − −8 = −2, and 1/4 × −2 = −2/4.',
        '−8 + −2/4 = −17/2.',
        'Answer: −17/2',
      ],
    },
    {
      q: 'M is (4, 8) and N is (10, 13). P is on segment MN with MP : PN = 3 : 4. What is the x-coordinate of P? Give a fraction if it is not a whole number.',
      a: '46/7',
      form: 'fraction',
      steps: [
        'P is 3/7 of the way from M to N.',
        'x-change: 10 − 4 = 6, and 3/7 × 6 = 18/7.',
        '4 + 18/7 = 46/7.',
        'Answer: 46/7',
      ],
    },
    {
      q: 'M is (2, −8) and N is (−3, −3). P is on segment MN with MP : PN = 3 : 4. What is the x-coordinate of P? Give a fraction if it is not a whole number.',
      a: '-1/7',
      form: 'fraction',
      steps: [
        'P is 3/7 of the way from M to N.',
        'x-change: −3 − 2 = −5, and 3/7 × −5 = −15/7.',
        '2 + −15/7 = −1/7.',
        'Answer: −1/7',
      ],
    },
  ],
  dilation: [
    {
      q: 'A figure is dilated by a scale factor of 5. A radius of the original figure is 4 units. What is the matching length in the image?',
      a: '20',
      steps: [
        'A dilation multiplies every length by the scale factor.',
        '4 × 5 = 20.',
        'Answer: 20',
      ],
    },
    {
      q: 'A figure is dilated by a scale factor of 4. A radius of the original figure is 4 units. What is the matching length in the image?',
      a: '16',
      steps: [
        'A dilation multiplies every length by the scale factor.',
        '4 × 4 = 16.',
        'Answer: 16',
      ],
    },
    {
      q: 'A figure is dilated by a scale factor of 1/3. A height of the original figure is 33 units. What is the matching length in the image?',
      a: '11',
      steps: [
        'A dilation multiplies every length by the scale factor.',
        '33 × 1/3 = 11.',
        'Answer: 11',
      ],
    },
    {
      q: 'A figure is dilated by a scale factor of 1/2. A side of the original figure is 12 units. What is the matching length in the image?',
      a: '6',
      steps: [
        'A dilation multiplies every length by the scale factor.',
        '12 × 1/2 = 6.',
        'Answer: 6',
      ],
    },
    {
      q: 'A figure is dilated by a scale factor of 4/3. A height of the original figure is 9 units. What is the matching length in the image?',
      a: '12',
      steps: [
        'A dilation multiplies every length by the scale factor.',
        '9 × 4/3 = 12.',
        'Answer: 12',
      ],
    },
    {
      q: 'A figure is dilated by a scale factor of 5. A diagonal of the original figure is 11 units. What is the matching length in the image?',
      a: '55',
      steps: [
        'A dilation multiplies every length by the scale factor.',
        '11 × 5 = 55.',
        'Answer: 55',
      ],
    },
    {
      q: 'A polygon is dilated by a scale factor of 7/2. Is the image larger than the original (1), smaller than the original (2), or the same size (3)?',
      a: '1',
      steps: [
        'Compare the scale factor with 1.',
        '7/2 is greater than 1, so every length grows: the image is larger.',
        'Answer: 1',
      ],
    },
    {
      q: 'A triangle is dilated by a scale factor of 3/2. Is the image larger than the original (1), smaller than the original (2), or the same size (3)?',
      a: '1',
      steps: [
        'Compare the scale factor with 1.',
        '3/2 is greater than 1, so every length grows: the image is larger.',
        'Answer: 1',
      ],
    },
    {
      q: 'A polygon is dilated by a scale factor of 4/5. Is the image larger than the original (1), smaller than the original (2), or the same size (3)?',
      a: '2',
      steps: [
        'Compare the scale factor with 1.',
        '4/5 is between 0 and 1, so every length shrinks: the image is smaller.',
        'Answer: 2',
      ],
    },
    {
      q: 'A triangle is dilated by a scale factor of 1/10. Is the image larger than the original (1), smaller than the original (2), or the same size (3)?',
      a: '2',
      steps: [
        'Compare the scale factor with 1.',
        '1/10 is between 0 and 1, so every length shrinks: the image is smaller.',
        'Answer: 2',
      ],
    },
    {
      q: 'A figure is dilated by a scale factor of 1/5. Is the image larger than the original (1), smaller than the original (2), or the same size (3)?',
      a: '2',
      steps: [
        'Compare the scale factor with 1.',
        '1/5 is between 0 and 1, so every length shrinks: the image is smaller.',
        'Answer: 2',
      ],
    },
    {
      q: 'Point (−2, −5) is dilated about the origin by a scale factor of 3. What is the x-coordinate of the image?',
      a: '-6',
      steps: [
        'A dilation about the origin multiplies both coordinates by the scale factor.',
        '−2 × 3 = −6.',
        'Answer: −6',
      ],
    },
    {
      q: 'Point (4, −10) is dilated about the origin by a scale factor of 1/2. What is the x-coordinate of the image?',
      a: '2',
      steps: [
        'A dilation about the origin multiplies both coordinates by the scale factor.',
        '4 × 1/2 = 2.',
        'Answer: 2',
      ],
    },
    {
      q: 'Point (8, −4) is dilated about the origin by a scale factor of 3/2. What is the x-coordinate of the image?',
      a: '12',
      steps: [
        'A dilation about the origin multiplies both coordinates by the scale factor.',
        '8 × 3/2 = 12.',
        'Answer: 12',
      ],
    },
    {
      q: 'Point (9, 18) is dilated about the origin by a scale factor of 2/3. What is the x-coordinate of the image?',
      a: '6',
      steps: [
        'A dilation about the origin multiplies both coordinates by the scale factor.',
        '9 × 2/3 = 6.',
        'Answer: 6',
      ],
    },
    {
      q: 'Point (−12, 4) is dilated about the origin by a scale factor of 3/2. What is the x-coordinate of the image?',
      a: '-18',
      steps: [
        'A dilation about the origin multiplies both coordinates by the scale factor.',
        '−12 × 3/2 = −18.',
        'Answer: −18',
      ],
    },
    {
      q: 'A figure with an area of 20 square units is dilated by a scale factor of 5/2. What is the area of the image?',
      a: '125',
      steps: [
        'Areas are multiplied by the scale factor squared.',
        '5/2² = 25/4.',
        '20 × 25/4 = 125.',
        'Answer: 125',
      ],
    },
    {
      q: 'A figure with an area of 16 square units is dilated by a scale factor of 3/2. What is the area of the image?',
      a: '36',
      steps: [
        'Areas are multiplied by the scale factor squared.',
        '3/2² = 9/4.',
        '16 × 9/4 = 36.',
        'Answer: 36',
      ],
    },
    {
      q: 'A figure with an area of 45 square units is dilated by a scale factor of 2/3. What is the area of the image?',
      a: '20',
      steps: [
        'Areas are multiplied by the scale factor squared.',
        '2/3² = 4/9.',
        '45 × 4/9 = 20.',
        'Answer: 20',
      ],
    },
    {
      q: 'A figure with an area of 27 square units is dilated by a scale factor of 2/3. What is the area of the image?',
      a: '12',
      steps: [
        'Areas are multiplied by the scale factor squared.',
        '2/3² = 4/9.',
        '27 × 4/9 = 12.',
        'Answer: 12',
      ],
    },
    {
      q: 'A figure with an area of 144 square units is dilated by a scale factor of 3/4. What is the area of the image?',
      a: '81',
      steps: [
        'Areas are multiplied by the scale factor squared.',
        '3/4² = 9/16.',
        '144 × 9/16 = 81.',
        'Answer: 81',
      ],
    },
    {
      q: 'A figure with an area of 7 square units is dilated by a scale factor of 2. What is the area of the image?',
      a: '28',
      steps: [
        'Areas are multiplied by the scale factor squared.',
        '2² = 4/1.',
        '7 × 4/1 = 28.',
        'Answer: 28',
      ],
    },
    {
      q: 'A solid with a volume of 243 cubic units is dilated by a scale factor of 4/3. What is the volume of the image?',
      a: '576',
      steps: [
        'Volumes are multiplied by the scale factor cubed.',
        '4/3³ = 64/27.',
        '243 × 64/27 = 576.',
        'Answer: 576',
      ],
    },
    {
      q: 'A solid with a volume of 2 cubic units is dilated by a scale factor of 4. What is the volume of the image?',
      a: '128',
      steps: [
        'Volumes are multiplied by the scale factor cubed.',
        '4³ = 64/1.',
        '2 × 64/1 = 128.',
        'Answer: 128',
      ],
    },
    {
      q: 'A solid with a volume of 16 cubic units is dilated by a scale factor of 3/2. What is the volume of the image?',
      a: '54',
      steps: [
        'Volumes are multiplied by the scale factor cubed.',
        '3/2³ = 27/8.',
        '16 × 27/8 = 54.',
        'Answer: 54',
      ],
    },
    {
      q: 'A solid with a volume of 6 cubic units is dilated by a scale factor of 5. What is the volume of the image?',
      a: '750',
      steps: [
        'Volumes are multiplied by the scale factor cubed.',
        '5³ = 125/1.',
        '6 × 125/1 = 750.',
        'Answer: 750',
      ],
    },
    {
      q: 'A solid with a volume of 64 cubic units is dilated by a scale factor of 5/2. What is the volume of the image?',
      a: '1000',
      steps: [
        'Volumes are multiplied by the scale factor cubed.',
        '5/2³ = 125/8.',
        '64 × 125/8 = 1000.',
        'Answer: 1000',
      ],
    },
    {
      q: 'A solid with a volume of 81 cubic units is dilated by a scale factor of 4/3. What is the volume of the image?',
      a: '192',
      steps: [
        'Volumes are multiplied by the scale factor cubed.',
        '4/3³ = 64/27.',
        '81 × 64/27 = 192.',
        'Answer: 192',
      ],
    },
    {
      q: 'A polygon with a perimeter of 8 units is dilated by a scale factor of 1/2. What is the perimeter of the image?',
      a: '4',
      steps: [
        'Lengths, and so perimeters, are multiplied by the scale factor.',
        '1/2 = 1/2.',
        '8 × 1/2 = 4.',
        'Answer: 4',
      ],
    },
    {
      q: 'A polygon with a perimeter of 15 units is dilated by a scale factor of 1/3. What is the perimeter of the image?',
      a: '5',
      steps: [
        'Lengths, and so perimeters, are multiplied by the scale factor.',
        '1/3 = 1/3.',
        '15 × 1/3 = 5.',
        'Answer: 5',
      ],
    },
    {
      q: 'A polygon with a perimeter of 9 units is dilated by a scale factor of 3. What is the perimeter of the image?',
      a: '27',
      steps: [
        'Lengths, and so perimeters, are multiplied by the scale factor.',
        '3 = 3.',
        '9 × 3 = 27.',
        'Answer: 27',
      ],
    },
    {
      q: 'A polygon with a perimeter of 18 units is dilated by a scale factor of 5/2. What is the perimeter of the image?',
      a: '45',
      steps: [
        'Lengths, and so perimeters, are multiplied by the scale factor.',
        '5/2 = 5/2.',
        '18 × 5/2 = 45.',
        'Answer: 45',
      ],
    },
    {
      q: 'A polygon with a perimeter of 4 units is dilated by a scale factor of 2. What is the perimeter of the image?',
      a: '8',
      steps: [
        'Lengths, and so perimeters, are multiplied by the scale factor.',
        '2 = 2.',
        '4 × 2 = 8.',
        'Answer: 8',
      ],
    },
    {
      q: 'A polygon with a perimeter of 4 units is dilated by a scale factor of 3/2. What is the perimeter of the image?',
      a: '6',
      steps: [
        'Lengths, and so perimeters, are multiplied by the scale factor.',
        '3/2 = 3/2.',
        '4 × 3/2 = 6.',
        'Answer: 6',
      ],
    },
    {
      q: 'A figure has area 1 and its dilation has area 25. What is the scale factor? Give a fraction or whole number.',
      a: '5',
      steps: [
        'The area ratio is 25/1 = 25/1.',
        'The scale factor is the square root: √(25/1) = 5.',
        'Answer: 5',
      ],
    },
    {
      q: 'A figure has area 27 and its dilation has area 12. What is the scale factor? Give a fraction or whole number.',
      a: '2/3',
      form: 'fraction',
      steps: [
        'The area ratio is 12/27 = 4/9.',
        'The scale factor is the square root: √(4/9) = 2/3.',
        'Answer: 2/3',
      ],
    },
    {
      q: 'A figure has area 2 and its dilation has area 50. What is the scale factor? Give a fraction or whole number.',
      a: '5',
      steps: [
        'The area ratio is 50/2 = 25/1.',
        'The scale factor is the square root: √(25/1) = 5.',
        'Answer: 5',
      ],
    },
    {
      q: 'A figure has area 9 and its dilation has area 4. What is the scale factor? Give a fraction or whole number.',
      a: '2/3',
      form: 'fraction',
      steps: [
        'The area ratio is 4/9 = 4/9.',
        'The scale factor is the square root: √(4/9) = 2/3.',
        'Answer: 2/3',
      ],
    },
    {
      q: 'A figure has area 36 and its dilation has area 4. What is the scale factor? Give a fraction or whole number.',
      a: '1/3',
      form: 'fraction',
      steps: [
        'The area ratio is 4/36 = 1/9.',
        'The scale factor is the square root: √(1/9) = 1/3.',
        'Answer: 1/3',
      ],
    },
    {
      q: 'A figure has volume 256 and its dilation has volume 108. What is the scale factor? Give a fraction or whole number.',
      a: '3/4',
      form: 'fraction',
      steps: [
        'The volume ratio is 108/256 = 27/64.',
        'The scale factor is the cube root: ∛(27/64) = 3/4.',
        'Answer: 3/4',
      ],
    },
    {
      q: 'A figure has volume 16 and its dilation has volume 2. What is the scale factor? Give a fraction or whole number.',
      a: '1/2',
      form: 'fraction',
      steps: [
        'The volume ratio is 2/16 = 1/8.',
        'The scale factor is the cube root: ∛(1/8) = 1/2.',
        'Answer: 1/2',
      ],
    },
    {
      q: 'A figure has volume 375 and its dilation has volume 24. What is the scale factor? Give a fraction or whole number.',
      a: '2/5',
      form: 'fraction',
      steps: [
        'The volume ratio is 24/375 = 8/125.',
        'The scale factor is the cube root: ∛(8/125) = 2/5.',
        'Answer: 2/5',
      ],
    },
    {
      q: 'A figure has volume 24 and its dilation has volume 375. What is the scale factor? Give a fraction or whole number.',
      a: '5/2',
      form: 'fraction',
      steps: [
        'The volume ratio is 375/24 = 125/8.',
        'The scale factor is the cube root: ∛(125/8) = 5/2.',
        'Answer: 5/2',
      ],
    },
    {
      q: 'A three-dimensional figure is dilated by a scale factor of 7/2. Does this result in no change in area? Answer 1 for yes, 0 for no.',
      a: '0',
      steps: [
        'Area is multiplied by a power of 7/2, which is greater than 1, so it grows.',
        'So the true statement is "increase", and this one is false.',
        'Answer: 0',
      ],
    },
    {
      q: 'A three-dimensional figure is dilated by a scale factor of 1. Does this result in an decrease in volume? Answer 1 for yes, 0 for no.',
      a: '0',
      steps: [
        'Volume is multiplied by a power of 1, which is equal to 1, so it stays the same.',
        'So the true statement is "no change", and this one is false.',
        'Answer: 0',
      ],
    },
    {
      q: 'A three-dimensional figure is dilated by a scale factor of 3/2. Does this result in an increase in area? Answer 1 for yes, 0 for no.',
      a: '1',
      steps: [
        'Area is multiplied by a power of 3/2, which is greater than 1, so it grows.',
        'So the true statement is "increase", and this one is true.',
        'Answer: 1',
      ],
    },
    {
      q: 'A three-dimensional figure is dilated by a scale factor of 5/4. Does this result in no change in volume? Answer 1 for yes, 0 for no.',
      a: '0',
      steps: [
        'Volume is multiplied by a power of 5/4, which is greater than 1, so it grows.',
        'So the true statement is "increase", and this one is false.',
        'Answer: 0',
      ],
    },
    {
      q: 'A figure has an area of 18 square units. After a dilation by a scale factor of 4/3, by how many square units does the area increase?',
      a: '14',
      steps: ['New area = 18 × (4/3)² = 18 × 16/9 = 32.', 'Increase = 32 − 18 = 14.', 'Answer: 14'],
    },
    {
      q: 'A figure has an area of 8 square units. After a dilation by a scale factor of 5/2, by how many square units does the area increase?',
      a: '42',
      steps: ['New area = 8 × (5/2)² = 8 × 25/4 = 50.', 'Increase = 50 − 8 = 42.', 'Answer: 42'],
    },
    {
      q: 'A figure has an area of 4 square units. After a dilation by a scale factor of 3, by how many square units does the area increase?',
      a: '32',
      steps: ['New area = 4 × (3)² = 4 × 9/1 = 36.', 'Increase = 36 − 4 = 32.', 'Answer: 32'],
    },
  ],
  transversal: [
    {
      q: 'In the figure, the two horizontal lines are parallel and are cut by a transversal. Angle 3 and angle 6 are alternate interior angles. Angle 3 measures 78°. What does angle 6 measure?',
      a: '78',
      steps: ['Alternate interior angles are equal.', 'Angle 6 = 78°.', 'Answer: 78'],
      fig: {
        kind: 'transversal',
        angle: 78,
        marks: [
          {
            line: 'top',
            quad: 3,
            text: '78°',
          },
          {
            line: 'bottom',
            quad: 1,
            text: '?',
          },
        ],
      },
    },
    {
      q: 'In the figure, the two horizontal lines are parallel and are cut by a transversal. Angle 2 and angle 8 are consecutive (same-side) exterior angles. Angle 2 measures 114°. What does angle 8 measure?',
      a: '66',
      steps: [
        'Consecutive (same-side) exterior angles add up to 180°.',
        'Angle 8 = 180° − 114° = 66°.',
        'Answer: 66',
      ],
      fig: {
        kind: 'transversal',
        angle: 114,
        marks: [
          {
            line: 'top',
            quad: 1,
            text: '114°',
          },
          {
            line: 'bottom',
            quad: 4,
            text: '?',
          },
        ],
      },
    },
    {
      q: 'In the figure, the two horizontal lines are parallel and are cut by a transversal. Angle 3 and angle 2 are vertical angles. Angle 3 measures 92°. What does angle 2 measure?',
      a: '92',
      steps: ['Vertical angles are equal.', 'Angle 2 = 92°.', 'Answer: 92'],
      fig: {
        kind: 'transversal',
        angle: 92,
        marks: [
          {
            line: 'top',
            quad: 1,
            text: '?',
          },
          {
            line: 'top',
            quad: 3,
            text: '92°',
          },
        ],
      },
    },
    {
      q: 'In the figure, the two horizontal lines are parallel and are cut by a transversal. Angle 3 and angle 6 are alternate interior angles. Angle 3 measures 61°. What does angle 6 measure?',
      a: '61',
      steps: ['Alternate interior angles are equal.', 'Angle 6 = 61°.', 'Answer: 61'],
      fig: {
        kind: 'transversal',
        angle: 61,
        marks: [
          {
            line: 'top',
            quad: 3,
            text: '61°',
          },
          {
            line: 'bottom',
            quad: 1,
            text: '?',
          },
        ],
      },
    },
    {
      q: 'In the figure, the two horizontal lines are parallel and are cut by a transversal. Angle 7 and angle 6 are vertical angles. Angle 7 measures 41°. What does angle 6 measure?',
      a: '41',
      steps: ['Vertical angles are equal.', 'Angle 6 = 41°.', 'Answer: 41'],
      fig: {
        kind: 'transversal',
        angle: 41,
        marks: [
          {
            line: 'bottom',
            quad: 1,
            text: '?',
          },
          {
            line: 'bottom',
            quad: 3,
            text: '41°',
          },
        ],
      },
    },
    {
      q: 'In the figure, the two horizontal lines are parallel and are cut by a transversal. Angle 4 and angle 2 are a linear pair (they form a straight line). Angle 4 measures 125°. What does angle 2 measure?',
      a: '55',
      steps: [
        'A linear pair (they form a straight line) add up to 180°.',
        'Angle 2 = 180° − 125° = 55°.',
        'Answer: 55',
      ],
      fig: {
        kind: 'transversal',
        angle: 55,
        marks: [
          {
            line: 'top',
            quad: 1,
            text: '?',
          },
          {
            line: 'top',
            quad: 4,
            text: '125°',
          },
        ],
      },
    },
    {
      q: 'In the figure, the two horizontal lines are parallel and are cut by a transversal. Angle 1 and angle 4 are vertical angles. Angle 1 measures 44°. What does angle 4 measure?',
      a: '44',
      steps: ['Vertical angles are equal.', 'Angle 4 = 44°.', 'Answer: 44'],
      fig: {
        kind: 'transversal',
        angle: 136,
        marks: [
          {
            line: 'top',
            quad: 2,
            text: '44°',
          },
          {
            line: 'top',
            quad: 4,
            text: '?',
          },
        ],
      },
    },
    {
      q: 'In the figure, the two horizontal lines are parallel and are cut by a transversal. Angle 4 and angle 5 are alternate interior angles. Angle 4 measures 130°. What does angle 5 measure?',
      a: '130',
      steps: ['Alternate interior angles are equal.', 'Angle 5 = 130°.', 'Answer: 130'],
      fig: {
        kind: 'transversal',
        angle: 50,
        marks: [
          {
            line: 'top',
            quad: 4,
            text: '130°',
          },
          {
            line: 'bottom',
            quad: 2,
            text: '?',
          },
        ],
      },
    },
    {
      q: 'In the figure, the two horizontal lines are parallel and are cut by a transversal. Angle 7 and angle 2 are alternate exterior angles. Angle 7 measures 96°. What does angle 2 measure?',
      a: '96',
      steps: ['Alternate exterior angles are equal.', 'Angle 2 = 96°.', 'Answer: 96'],
      fig: {
        kind: 'transversal',
        angle: 96,
        marks: [
          {
            line: 'top',
            quad: 1,
            text: '?',
          },
          {
            line: 'bottom',
            quad: 3,
            text: '96°',
          },
        ],
      },
    },
    {
      q: 'In the figure, the two horizontal lines are parallel and are cut by a transversal. Angle 7 and angle 1 are consecutive (same-side) exterior angles. Angle 7 measures 111°. What does angle 1 measure?',
      a: '69',
      steps: [
        'Consecutive (same-side) exterior angles add up to 180°.',
        'Angle 1 = 180° − 111° = 69°.',
        'Answer: 69',
      ],
      fig: {
        kind: 'transversal',
        angle: 111,
        marks: [
          {
            line: 'top',
            quad: 2,
            text: '?',
          },
          {
            line: 'bottom',
            quad: 3,
            text: '111°',
          },
        ],
      },
    },
    {
      q: 'In the figure, the two horizontal lines are parallel and are cut by a transversal. Angle 6 and angle 3 are alternate interior angles. Angle 6 measures 95°. What does angle 3 measure?',
      a: '95',
      steps: ['Alternate interior angles are equal.', 'Angle 3 = 95°.', 'Answer: 95'],
      fig: {
        kind: 'transversal',
        angle: 95,
        marks: [
          {
            line: 'top',
            quad: 3,
            text: '?',
          },
          {
            line: 'bottom',
            quad: 1,
            text: '95°',
          },
        ],
      },
    },
    {
      q: 'In the figure, the two horizontal lines are parallel and are cut by a transversal. Angle 2 and angle 6 are corresponding angles. Angle 2 measures 50°. What does angle 6 measure?',
      a: '50',
      steps: ['Corresponding angles are equal.', 'Angle 6 = 50°.', 'Answer: 50'],
      fig: {
        kind: 'transversal',
        angle: 50,
        marks: [
          {
            line: 'top',
            quad: 1,
            text: '50°',
          },
          {
            line: 'bottom',
            quad: 1,
            text: '?',
          },
        ],
      },
    },
    {
      q: 'In the figure, the two horizontal lines are parallel and are cut by a transversal. Angle 4 and angle 8 are corresponding angles. Angle 4 measures 118°. What does angle 8 measure?',
      a: '118',
      steps: ['Corresponding angles are equal.', 'Angle 8 = 118°.', 'Answer: 118'],
      fig: {
        kind: 'transversal',
        angle: 62,
        marks: [
          {
            line: 'top',
            quad: 4,
            text: '118°',
          },
          {
            line: 'bottom',
            quad: 4,
            text: '?',
          },
        ],
      },
    },
    {
      q: 'In the figure, the two horizontal lines are parallel and are cut by a transversal. Angle 8 and angle 2 are consecutive (same-side) exterior angles. Angle 8 measures 131°. What does angle 2 measure?',
      a: '49',
      steps: [
        'Consecutive (same-side) exterior angles add up to 180°.',
        'Angle 2 = 180° − 131° = 49°.',
        'Answer: 49',
      ],
      fig: {
        kind: 'transversal',
        angle: 49,
        marks: [
          {
            line: 'top',
            quad: 1,
            text: '?',
          },
          {
            line: 'bottom',
            quad: 4,
            text: '131°',
          },
        ],
      },
    },
    {
      q: 'In the figure, the two horizontal lines are parallel and are cut by a transversal. Angle 3 and angle 6 are alternate interior angles. Angle 3 measures 76°. What does angle 6 measure?',
      a: '76',
      steps: ['Alternate interior angles are equal.', 'Angle 6 = 76°.', 'Answer: 76'],
      fig: {
        kind: 'transversal',
        angle: 76,
        marks: [
          {
            line: 'top',
            quad: 3,
            text: '76°',
          },
          {
            line: 'bottom',
            quad: 1,
            text: '?',
          },
        ],
      },
    },
    {
      q: 'In the figure, the two horizontal lines are parallel and are cut by a transversal. Angle 2 and angle 7 are alternate exterior angles. Angle 2 measures 54°. What does angle 7 measure?',
      a: '54',
      steps: ['Alternate exterior angles are equal.', 'Angle 7 = 54°.', 'Answer: 54'],
      fig: {
        kind: 'transversal',
        angle: 54,
        marks: [
          {
            line: 'top',
            quad: 1,
            text: '54°',
          },
          {
            line: 'bottom',
            quad: 3,
            text: '?',
          },
        ],
      },
    },
    {
      q: 'In the figure, the two horizontal lines are parallel and are cut by a transversal. Angle 6 measures (3x + 20)° and angle 7 measures (4x + 15)°. They are vertical angles. What is x?',
      a: '5',
      steps: [
        'Vertical angles are equal.',
        '3x + 20 = 4x + 15.',
        'Solve: x = 5.',
        'Check: angle 6 is 35° and angle 7 is 35°.',
        'Answer: 5',
      ],
      fig: {
        kind: 'transversal',
        angle: 74,
        marks: [
          {
            line: 'bottom',
            quad: 1,
            text: '(3x + 20)°',
          },
          {
            line: 'bottom',
            quad: 3,
            text: '(4x + 15)°',
          },
        ],
      },
    },
    {
      q: 'In the figure, the two horizontal lines are parallel and are cut by a transversal. Angle 8 measures (6x + 21)° and angle 7 measures (5x + 49)°. They are a linear pair (they form a straight line). What is x?',
      a: '10',
      steps: [
        'A linear pair (they form a straight line) add up to 180°.',
        '(6x + 21) + (5x + 49) = 180.',
        'Solve: x = 10.',
        'Check: angle 8 is 81° and angle 7 is 99°.',
        'Answer: 10',
      ],
      fig: {
        kind: 'transversal',
        angle: 104,
        marks: [
          {
            line: 'bottom',
            quad: 3,
            text: '(5x + 49)°',
          },
          {
            line: 'bottom',
            quad: 4,
            text: '(6x + 21)°',
          },
        ],
      },
    },
    {
      q: 'In the figure, the two horizontal lines are parallel and are cut by a transversal. Angle 8 measures (3x + 19)° and angle 1 measures (2x + 49)°. They are alternate exterior angles. What is x?',
      a: '30',
      steps: [
        'Alternate exterior angles are equal.',
        '3x + 19 = 2x + 49.',
        'Solve: x = 30.',
        'Check: angle 8 is 109° and angle 1 is 109°.',
        'Answer: 30',
      ],
      fig: {
        kind: 'transversal',
        angle: 91,
        marks: [
          {
            line: 'top',
            quad: 2,
            text: '(2x + 49)°',
          },
          {
            line: 'bottom',
            quad: 4,
            text: '(3x + 19)°',
          },
        ],
      },
    },
    {
      q: 'In the figure, the two horizontal lines are parallel and are cut by a transversal. Angle 1 measures (3x + 17)° and angle 5 measures (6x − 43)°. They are corresponding angles. What is x?',
      a: '20',
      steps: [
        'Corresponding angles are equal.',
        '3x + 17 = 6x − 43.',
        'Solve: x = 20.',
        'Check: angle 1 is 77° and angle 5 is 77°.',
        'Answer: 20',
      ],
      fig: {
        kind: 'transversal',
        angle: 59,
        marks: [
          {
            line: 'top',
            quad: 2,
            text: '(3x + 17)°',
          },
          {
            line: 'bottom',
            quad: 2,
            text: '(6x − 43)°',
          },
        ],
      },
    },
    {
      q: 'In the figure, the two horizontal lines are parallel and are cut by a transversal. Angle 5 measures (6x + 13)° and angle 3 measures (2x + 15)°. They are consecutive (same-side) interior angles. What is x?',
      a: '19',
      steps: [
        'Consecutive (same-side) interior angles add up to 180°.',
        '(6x + 13) + (2x + 15) = 180.',
        'Solve: x = 19.',
        'Check: angle 5 is 127° and angle 3 is 53°.',
        'Answer: 19',
      ],
      fig: {
        kind: 'transversal',
        angle: 62,
        marks: [
          {
            line: 'top',
            quad: 3,
            text: '(2x + 15)°',
          },
          {
            line: 'bottom',
            quad: 2,
            text: '(6x + 13)°',
          },
        ],
      },
    },
    {
      q: 'In the figure, the two horizontal lines are parallel and are cut by a transversal. Angle 7 measures (x + 12)° and angle 2 measures (3x − 22)°. They are alternate exterior angles. What is x?',
      a: '17',
      steps: [
        'Alternate exterior angles are equal.',
        'x + 12 = 3x − 22.',
        'Solve: x = 17.',
        'Check: angle 7 is 29° and angle 2 is 29°.',
        'Answer: 17',
      ],
      fig: {
        kind: 'transversal',
        angle: 80,
        marks: [
          {
            line: 'top',
            quad: 1,
            text: '(3x − 22)°',
          },
          {
            line: 'bottom',
            quad: 3,
            text: '(x + 12)°',
          },
        ],
      },
    },
    {
      q: 'In the figure, the two horizontal lines are parallel and are cut by a transversal. Angle 2 measures (3x + 20)° and angle 6 measures (5x − 6)°. They are corresponding angles. What is x?',
      a: '13',
      steps: [
        'Corresponding angles are equal.',
        '3x + 20 = 5x − 6.',
        'Solve: x = 13.',
        'Check: angle 2 is 59° and angle 6 is 59°.',
        'Answer: 13',
      ],
      fig: {
        kind: 'transversal',
        angle: 80,
        marks: [
          {
            line: 'top',
            quad: 1,
            text: '(3x + 20)°',
          },
          {
            line: 'bottom',
            quad: 1,
            text: '(5x − 6)°',
          },
        ],
      },
    },
    {
      q: 'In the figure, the two horizontal lines are parallel and are cut by a transversal. Angle 6 measures (3x + 15)° and angle 3 measures (4x − 6)°. They are alternate interior angles. What is x?',
      a: '21',
      steps: [
        'Alternate interior angles are equal.',
        '3x + 15 = 4x − 6.',
        'Solve: x = 21.',
        'Check: angle 6 is 78° and angle 3 is 78°.',
        'Answer: 21',
      ],
      fig: {
        kind: 'transversal',
        angle: 129,
        marks: [
          {
            line: 'top',
            quad: 3,
            text: '(4x − 6)°',
          },
          {
            line: 'bottom',
            quad: 1,
            text: '(3x + 15)°',
          },
        ],
      },
    },
    {
      q: 'In the figure, the two horizontal lines are parallel and are cut by a transversal. Angle 7 measures (2x + 25)° and angle 3 measures (5x − 59)°. They are corresponding angles. What is x?',
      a: '28',
      steps: [
        'Corresponding angles are equal.',
        '2x + 25 = 5x − 59.',
        'Solve: x = 28.',
        'Check: angle 7 is 81° and angle 3 is 81°.',
        'Answer: 28',
      ],
      fig: {
        kind: 'transversal',
        angle: 104,
        marks: [
          {
            line: 'top',
            quad: 3,
            text: '(5x − 59)°',
          },
          {
            line: 'bottom',
            quad: 3,
            text: '(2x + 25)°',
          },
        ],
      },
    },
    {
      q: 'In the figure, the two horizontal lines are parallel and are cut by a transversal. Angle 7 measures (3x + 24)° and angle 3 measures (x + 54)°. They are corresponding angles. What is x?',
      a: '15',
      steps: [
        'Corresponding angles are equal.',
        '3x + 24 = x + 54.',
        'Solve: x = 15.',
        'Check: angle 7 is 69° and angle 3 is 69°.',
        'Answer: 15',
      ],
      fig: {
        kind: 'transversal',
        angle: 119,
        marks: [
          {
            line: 'top',
            quad: 3,
            text: '(x + 54)°',
          },
          {
            line: 'bottom',
            quad: 3,
            text: '(3x + 24)°',
          },
        ],
      },
    },
    {
      q: 'In the figure, the two horizontal lines are parallel and are cut by a transversal. Angle 4 measures (5x + 3)° and angle 5 measures (x + 19)°. They are alternate interior angles. What is x?',
      a: '4',
      steps: [
        'Alternate interior angles are equal.',
        '5x + 3 = x + 19.',
        'Solve: x = 4.',
        'Check: angle 4 is 23° and angle 5 is 23°.',
        'Answer: 4',
      ],
      fig: {
        kind: 'transversal',
        angle: 130,
        marks: [
          {
            line: 'top',
            quad: 4,
            text: '(5x + 3)°',
          },
          {
            line: 'bottom',
            quad: 2,
            text: '(x + 19)°',
          },
        ],
      },
    },
    {
      q: 'In the figure, the two horizontal lines are parallel and are cut by a transversal. Angle 8 measures (4x + 24)° and angle 2 measures (x + 6)°. They are consecutive (same-side) exterior angles. What is x?',
      a: '30',
      steps: [
        'Consecutive (same-side) exterior angles add up to 180°.',
        '(4x + 24) + (x + 6) = 180.',
        'Solve: x = 30.',
        'Check: angle 8 is 144° and angle 2 is 36°.',
        'Answer: 30',
      ],
      fig: {
        kind: 'transversal',
        angle: 57,
        marks: [
          {
            line: 'top',
            quad: 1,
            text: '(x + 6)°',
          },
          {
            line: 'bottom',
            quad: 4,
            text: '(4x + 24)°',
          },
        ],
      },
    },
    {
      q: 'In the figure, the two horizontal lines are parallel and are cut by a transversal. Angle 1 measures (4x + 20)° and angle 7 measures (3x − 22)°. They are consecutive (same-side) exterior angles. What is the measure of angle 1, in degrees?',
      a: '124',
      steps: [
        'Consecutive (same-side) exterior angles add up to 180°.',
        '(4x + 20) + (3x − 22) = 180.',
        'Solve: x = 26.',
        'Angle 1 = 4(26) + 20 = 124°.',
        'Answer: 124',
      ],
      fig: {
        kind: 'transversal',
        angle: 58,
        marks: [
          {
            line: 'top',
            quad: 2,
            text: '(4x + 20)°',
          },
          {
            line: 'bottom',
            quad: 3,
            text: '(3x − 22)°',
          },
        ],
      },
    },
    {
      q: 'In the figure, the two horizontal lines are parallel and are cut by a transversal. Angle 5 measures (2x)° and angle 8 measures (3x − 19)°. They are vertical angles. What is the measure of angle 5, in degrees?',
      a: '38',
      steps: [
        'Vertical angles are equal.',
        '2x = 3x − 19.',
        'Solve: x = 19.',
        'Angle 5 = 2(19) + 0 = 38°.',
        'Answer: 38',
      ],
      fig: {
        kind: 'transversal',
        angle: 91,
        marks: [
          {
            line: 'bottom',
            quad: 2,
            text: '(2x)°',
          },
          {
            line: 'bottom',
            quad: 4,
            text: '(3x − 19)°',
          },
        ],
      },
    },
    {
      q: 'In the figure, the two horizontal lines are parallel and are cut by a transversal. Angle 6 measures (4x + 14)° and angle 3 measures (6x − 44)°. They are alternate interior angles. What is the measure of angle 6, in degrees?',
      a: '130',
      steps: [
        'Alternate interior angles are equal.',
        '4x + 14 = 6x − 44.',
        'Solve: x = 29.',
        'Angle 6 = 4(29) + 14 = 130°.',
        'Answer: 130',
      ],
      fig: {
        kind: 'transversal',
        angle: 116,
        marks: [
          {
            line: 'top',
            quad: 3,
            text: '(6x − 44)°',
          },
          {
            line: 'bottom',
            quad: 1,
            text: '(4x + 14)°',
          },
        ],
      },
    },
    {
      q: 'In the figure, the two horizontal lines are parallel and are cut by a transversal. Angle 4 measures (3x + 3)° and angle 5 measures (6x − 15)°. They are alternate interior angles. What is the measure of angle 4, in degrees?',
      a: '21',
      steps: [
        'Alternate interior angles are equal.',
        '3x + 3 = 6x − 15.',
        'Solve: x = 6.',
        'Angle 4 = 3(6) + 3 = 21°.',
        'Answer: 21',
      ],
      fig: {
        kind: 'transversal',
        angle: 95,
        marks: [
          {
            line: 'top',
            quad: 4,
            text: '(3x + 3)°',
          },
          {
            line: 'bottom',
            quad: 2,
            text: '(6x − 15)°',
          },
        ],
      },
    },
    {
      q: 'In the figure, the two horizontal lines are parallel and are cut by a transversal. Angle 4 measures (6x + 3)° and angle 3 measures (6x + 45)°. They are a linear pair (they form a straight line). What is the measure of angle 4, in degrees?',
      a: '69',
      steps: [
        'A linear pair (they form a straight line) add up to 180°.',
        '(6x + 3) + (6x + 45) = 180.',
        'Solve: x = 11.',
        'Angle 4 = 6(11) + 3 = 69°.',
        'Answer: 69',
      ],
      fig: {
        kind: 'transversal',
        angle: 51,
        marks: [
          {
            line: 'top',
            quad: 3,
            text: '(6x + 45)°',
          },
          {
            line: 'top',
            quad: 4,
            text: '(6x + 3)°',
          },
        ],
      },
    },
    {
      q: 'In the figure, the two horizontal lines are parallel and are cut by a transversal. Angle 4 measures (4x + 3)° and angle 1 measures (3x + 28)°. They are vertical angles. What is the measure of angle 4, in degrees?',
      a: '103',
      steps: [
        'Vertical angles are equal.',
        '4x + 3 = 3x + 28.',
        'Solve: x = 25.',
        'Angle 4 = 4(25) + 3 = 103°.',
        'Answer: 103',
      ],
      fig: {
        kind: 'transversal',
        angle: 73,
        marks: [
          {
            line: 'top',
            quad: 2,
            text: '(3x + 28)°',
          },
          {
            line: 'top',
            quad: 4,
            text: '(4x + 3)°',
          },
        ],
      },
    },
    {
      q: 'In the figure, the two horizontal lines are parallel and are cut by a transversal. Angle 8 measures 66°, angle 4 measures x°, and angle 2 measures (x + y)°. What is x?',
      a: '66',
      steps: [
        'Angles 8 and 4 are corresponding angles, so they are equal: x = 66.',
        'Angles 8 and 2 are consecutive (same-side) exterior angles, so they add up to 180°: x + y + 66 = 180, so x + y = 114.',
        'So x = 66 and x + y = 114, which gives y = 114 − 66 = 48.',
        'Answer: 66',
      ],
      fig: {
        kind: 'transversal',
        angle: 114,
        marks: [
          {
            line: 'top',
            quad: 1,
            text: '(x + y)°',
          },
          {
            line: 'top',
            quad: 4,
            text: 'x°',
          },
          {
            line: 'bottom',
            quad: 4,
            text: '66°',
          },
        ],
      },
    },
    {
      q: 'In the figure, the two horizontal lines are parallel and are cut by a transversal. Angle 7 measures 88°, angle 6 measures x°, and angle 1 measures (x + y)°. What is x?',
      a: '88',
      steps: [
        'Angles 7 and 6 are vertical angles, so they are equal: x = 88.',
        'Angles 7 and 1 are consecutive (same-side) exterior angles, so they add up to 180°: x + y + 88 = 180, so x + y = 92.',
        'So x = 88 and x + y = 92, which gives y = 92 − 88 = 4.',
        'Answer: 88',
      ],
      fig: {
        kind: 'transversal',
        angle: 88,
        marks: [
          {
            line: 'top',
            quad: 2,
            text: '(x + y)°',
          },
          {
            line: 'bottom',
            quad: 1,
            text: 'x°',
          },
          {
            line: 'bottom',
            quad: 3,
            text: '88°',
          },
        ],
      },
    },
    {
      q: 'In the figure, the two horizontal lines are parallel and are cut by a transversal. Angle 4 measures 102°, angle 8 measures x°, and angle 3 measures (x + y)°. What is x?',
      a: '102',
      steps: [
        'Angles 4 and 8 are corresponding angles, so they are equal: x = 102.',
        'Angles 4 and 3 are a linear pair (they form a straight line), so they add up to 180°: x + y + 102 = 180, so x + y = 78.',
        'So x = 102 and x + y = 78, which gives y = 78 − 102 = −24.',
        'Answer: 102',
      ],
      fig: {
        kind: 'transversal',
        angle: 78,
        marks: [
          {
            line: 'top',
            quad: 3,
            text: '(x + y)°',
          },
          {
            line: 'top',
            quad: 4,
            text: '102°',
          },
          {
            line: 'bottom',
            quad: 4,
            text: 'x°',
          },
        ],
      },
    },
    {
      q: 'In the figure, the two horizontal lines are parallel and are cut by a transversal. Angle 1 measures 133°, angle 3 measures x°, and angle 5 measures (x + y)°. What is y?',
      a: '86',
      steps: [
        'Angles 1 and 3 are a linear pair (they form a straight line), so they add up to 180°: x + 133 = 180, so x = 47.',
        'Angles 1 and 5 are corresponding angles, so they are equal: x + y = 133.',
        'So x = 47 and x + y = 133, which gives y = 133 − 47 = 86.',
        'Answer: 86',
      ],
      fig: {
        kind: 'transversal',
        angle: 47,
        marks: [
          {
            line: 'top',
            quad: 2,
            text: '133°',
          },
          {
            line: 'top',
            quad: 3,
            text: 'x°',
          },
          {
            line: 'bottom',
            quad: 2,
            text: '(x + y)°',
          },
        ],
      },
    },
    {
      q: 'In the figure, the two horizontal lines are parallel and are cut by a transversal. Angle 3 measures 107°, angle 5 measures x°, and angle 7 measures (x + y)°. What is y?',
      a: '34',
      steps: [
        'Angles 3 and 5 are consecutive (same-side) interior angles, so they add up to 180°: x + 107 = 180, so x = 73.',
        'Angles 3 and 7 are corresponding angles, so they are equal: x + y = 107.',
        'So x = 73 and x + y = 107, which gives y = 107 − 73 = 34.',
        'Answer: 34',
      ],
      fig: {
        kind: 'transversal',
        angle: 107,
        marks: [
          {
            line: 'top',
            quad: 3,
            text: '107°',
          },
          {
            line: 'bottom',
            quad: 2,
            text: 'x°',
          },
          {
            line: 'bottom',
            quad: 3,
            text: '(x + y)°',
          },
        ],
      },
    },
    {
      q: 'In the figure, the two horizontal lines are parallel and are cut by a transversal. Angle 6 measures 52°, angle 4 measures x°, and angle 2 measures (x + y)°. What is y?',
      a: '-76',
      steps: [
        'Angles 6 and 4 are consecutive (same-side) interior angles, so they add up to 180°: x + 52 = 180, so x = 128.',
        'Angles 6 and 2 are corresponding angles, so they are equal: x + y = 52.',
        'So x = 128 and x + y = 52, which gives y = 52 − 128 = −76.',
        'Answer: −76',
      ],
      fig: {
        kind: 'transversal',
        angle: 52,
        marks: [
          {
            line: 'top',
            quad: 1,
            text: '(x + y)°',
          },
          {
            line: 'top',
            quad: 4,
            text: 'x°',
          },
          {
            line: 'bottom',
            quad: 1,
            text: '52°',
          },
        ],
      },
    },
    {
      q: 'In the figure, the two horizontal lines are parallel and are cut by a transversal. Angle 4 measures 114°, angle 6 measures x°, and angle 5 measures (x + y)°. What is x?',
      a: '66',
      steps: [
        'Angles 4 and 6 are consecutive (same-side) interior angles, so they add up to 180°: x + 114 = 180, so x = 66.',
        'Angles 4 and 5 are alternate interior angles, so they are equal: x + y = 114.',
        'So x = 66 and x + y = 114, which gives y = 114 − 66 = 48.',
        'Answer: 66',
      ],
      fig: {
        kind: 'transversal',
        angle: 66,
        marks: [
          {
            line: 'top',
            quad: 4,
            text: '114°',
          },
          {
            line: 'bottom',
            quad: 2,
            text: '(x + y)°',
          },
          {
            line: 'bottom',
            quad: 1,
            text: 'x°',
          },
        ],
      },
    },
    {
      q: 'In the figure, the two horizontal lines are parallel and are cut by a transversal. Angle 3 measures 101°, angle 7 measures x°, and angle 1 measures (x + y)°. What is y?',
      a: '-22',
      steps: [
        'Angles 3 and 7 are corresponding angles, so they are equal: x = 101.',
        'Angles 3 and 1 are a linear pair (they form a straight line), so they add up to 180°: x + y + 101 = 180, so x + y = 79.',
        'So x = 101 and x + y = 79, which gives y = 79 − 101 = −22.',
        'Answer: −22',
      ],
      fig: {
        kind: 'transversal',
        angle: 101,
        marks: [
          {
            line: 'top',
            quad: 2,
            text: '(x + y)°',
          },
          {
            line: 'top',
            quad: 3,
            text: '101°',
          },
          {
            line: 'bottom',
            quad: 3,
            text: 'x°',
          },
        ],
      },
    },
    {
      q: 'In the figure, the two horizontal lines are parallel and are cut by a transversal. Angle 4 measures 88°, angle 2 measures x°, and angle 8 measures (x + y)°. What is x?',
      a: '92',
      steps: [
        'Angles 4 and 2 are a linear pair (they form a straight line), so they add up to 180°: x + 88 = 180, so x = 92.',
        'Angles 4 and 8 are corresponding angles, so they are equal: x + y = 88.',
        'So x = 92 and x + y = 88, which gives y = 88 − 92 = −4.',
        'Answer: 92',
      ],
      fig: {
        kind: 'transversal',
        angle: 92,
        marks: [
          {
            line: 'top',
            quad: 1,
            text: 'x°',
          },
          {
            line: 'top',
            quad: 4,
            text: '88°',
          },
          {
            line: 'bottom',
            quad: 4,
            text: '(x + y)°',
          },
        ],
      },
    },
    {
      q: 'In the figure, the two horizontal lines are parallel and are cut by a transversal. Angle 1 measures 70°, angle 5 measures x°, and angle 7 measures (x + y)°. What is x?',
      a: '70',
      steps: [
        'Angles 1 and 5 are corresponding angles, so they are equal: x = 70.',
        'Angles 1 and 7 are consecutive (same-side) exterior angles, so they add up to 180°: x + y + 70 = 180, so x + y = 110.',
        'So x = 70 and x + y = 110, which gives y = 110 − 70 = 40.',
        'Answer: 70',
      ],
      fig: {
        kind: 'transversal',
        angle: 110,
        marks: [
          {
            line: 'top',
            quad: 2,
            text: '70°',
          },
          {
            line: 'bottom',
            quad: 2,
            text: 'x°',
          },
          {
            line: 'bottom',
            quad: 3,
            text: '(x + y)°',
          },
        ],
      },
    },
    {
      q: 'In the figure, the two horizontal lines are parallel and are cut by a transversal. Angle 3 measures 121°, angle 6 measures x°, and angle 5 measures (x + y)°. What is x?',
      a: '121',
      steps: [
        'Angles 3 and 6 are alternate interior angles, so they are equal: x = 121.',
        'Angles 3 and 5 are consecutive (same-side) interior angles, so they add up to 180°: x + y + 121 = 180, so x + y = 59.',
        'So x = 121 and x + y = 59, which gives y = 59 − 121 = −62.',
        'Answer: 121',
      ],
      fig: {
        kind: 'transversal',
        angle: 121,
        marks: [
          {
            line: 'top',
            quad: 3,
            text: '121°',
          },
          {
            line: 'bottom',
            quad: 2,
            text: '(x + y)°',
          },
          {
            line: 'bottom',
            quad: 1,
            text: 'x°',
          },
        ],
      },
    },
    {
      q: 'In the figure, the two horizontal lines are parallel and are cut by a transversal. Angle 2 measures 89°, angle 3 measures x°, and angle 4 measures (x + y)°. What is y?',
      a: '2',
      steps: [
        'Angles 2 and 3 are vertical angles, so they are equal: x = 89.',
        'Angles 2 and 4 are a linear pair (they form a straight line), so they add up to 180°: x + y + 89 = 180, so x + y = 91.',
        'So x = 89 and x + y = 91, which gives y = 91 − 89 = 2.',
        'Answer: 2',
      ],
      fig: {
        kind: 'transversal',
        angle: 89,
        marks: [
          {
            line: 'top',
            quad: 1,
            text: '89°',
          },
          {
            line: 'top',
            quad: 3,
            text: 'x°',
          },
          {
            line: 'top',
            quad: 4,
            text: '(x + y)°',
          },
        ],
      },
    },
    {
      q: 'In the figure, the two horizontal lines are parallel and are cut by a transversal. Angle 3 measures 132°, angle 5 measures x°, and angle 2 measures (x + y)°. What is y?',
      a: '84',
      steps: [
        'Angles 3 and 5 are consecutive (same-side) interior angles, so they add up to 180°: x + 132 = 180, so x = 48.',
        'Angles 3 and 2 are vertical angles, so they are equal: x + y = 132.',
        'So x = 48 and x + y = 132, which gives y = 132 − 48 = 84.',
        'Answer: 84',
      ],
      fig: {
        kind: 'transversal',
        angle: 132,
        marks: [
          {
            line: 'top',
            quad: 1,
            text: '(x + y)°',
          },
          {
            line: 'top',
            quad: 3,
            text: '132°',
          },
          {
            line: 'bottom',
            quad: 2,
            text: 'x°',
          },
        ],
      },
    },
    {
      q: 'In the figure, the two horizontal lines are parallel and are cut by a transversal. Angle 2 measures 74°, angle 3 measures x°, and angle 4 measures (x + y)°. What is y?',
      a: '32',
      steps: [
        'Angles 2 and 3 are vertical angles, so they are equal: x = 74.',
        'Angles 2 and 4 are a linear pair (they form a straight line), so they add up to 180°: x + y + 74 = 180, so x + y = 106.',
        'So x = 74 and x + y = 106, which gives y = 106 − 74 = 32.',
        'Answer: 32',
      ],
      fig: {
        kind: 'transversal',
        angle: 74,
        marks: [
          {
            line: 'top',
            quad: 1,
            text: '74°',
          },
          {
            line: 'top',
            quad: 3,
            text: 'x°',
          },
          {
            line: 'top',
            quad: 4,
            text: '(x + y)°',
          },
        ],
      },
    },
    {
      q: 'In the figure, the two horizontal lines are parallel and are cut by a transversal. Angle 7 measures 68°, angle 1 measures x°, and angle 3 measures (x + y)°. What is y?',
      a: '-44',
      steps: [
        'Angles 7 and 1 are consecutive (same-side) exterior angles, so they add up to 180°: x + 68 = 180, so x = 112.',
        'Angles 7 and 3 are corresponding angles, so they are equal: x + y = 68.',
        'So x = 112 and x + y = 68, which gives y = 68 − 112 = −44.',
        'Answer: −44',
      ],
      fig: {
        kind: 'transversal',
        angle: 68,
        marks: [
          {
            line: 'top',
            quad: 2,
            text: 'x°',
          },
          {
            line: 'top',
            quad: 3,
            text: '(x + y)°',
          },
          {
            line: 'bottom',
            quad: 3,
            text: '68°',
          },
        ],
      },
    },
    {
      q: 'In the figure, the two horizontal lines are parallel and are cut by a transversal. Angle 5 measures 119°, angle 4 measures x°, and angle 6 measures (x + y)°. What is x?',
      a: '119',
      steps: [
        'Angles 5 and 4 are alternate interior angles, so they are equal: x = 119.',
        'Angles 5 and 6 are a linear pair (they form a straight line), so they add up to 180°: x + y + 119 = 180, so x + y = 61.',
        'So x = 119 and x + y = 61, which gives y = 61 − 119 = −58.',
        'Answer: 119',
      ],
      fig: {
        kind: 'transversal',
        angle: 61,
        marks: [
          {
            line: 'top',
            quad: 4,
            text: 'x°',
          },
          {
            line: 'bottom',
            quad: 2,
            text: '119°',
          },
          {
            line: 'bottom',
            quad: 1,
            text: '(x + y)°',
          },
        ],
      },
    },
  ],
  parallelogram: [
    {
      q: 'Is it true that in every rectangle, each diagonal bisects a pair of opposite angles? Answer 1 for yes, 0 for no.',
      a: '0',
      steps: [
        'Only rhombuses (and squares) have diagonals that bisect the angles. A rectangle does not always have this property.',
        'Answer: 0',
      ],
    },
    {
      q: 'A statement says that for all rectangles, all four angles are right angles. Is it always true? Answer 1 for yes, 0 for no.',
      a: '1',
      steps: [
        'Only rectangles (and squares) have four right angles. A rectangle is one of those shapes, so it is true here.',
        'Answer: 1',
      ],
    },
    {
      q: 'A statement says that for all rectangles, the diagonals are congruent. Is it always true? Answer 1 for yes, 0 for no.',
      a: '1',
      steps: [
        'Only rectangles (and squares) have congruent diagonals. A rectangle is one of those shapes, so it is true here.',
        'Answer: 1',
      ],
    },
    {
      q: 'Is it true that in every parallelogram, the diagonals are perpendicular? Answer 1 for yes, 0 for no.',
      a: '0',
      steps: [
        'Only rhombuses (and squares) have perpendicular diagonals. A parallelogram does not always have this property.',
        'Answer: 0',
      ],
    },
    {
      q: 'A statement says that for all parallelograms, each diagonal bisects a pair of opposite angles. Is it always true? Answer 1 for yes, 0 for no.',
      a: '0',
      steps: [
        'Only rhombuses (and squares) have diagonals that bisect the angles. A parallelogram does not always have this property.',
        'Answer: 0',
      ],
    },
    {
      q: 'A statement says that for all rhombuses, consecutive angles are supplementary. Is it always true? Answer 1 for yes, 0 for no.',
      a: '1',
      steps: [
        'This is true for every parallelogram, and a rhombus is a parallelogram, so it is true here.',
        'Answer: 1',
      ],
    },
    {
      q: 'A statement says that for all squares, each diagonal bisects a pair of opposite angles. Is it always true? Answer 1 for yes, 0 for no.',
      a: '1',
      steps: [
        'Only rhombuses (and squares) have diagonals that bisect the angles. A square is one of those shapes, so it is true here.',
        'Answer: 1',
      ],
    },
    {
      q: 'A statement says that for all rhombuses, opposite angles are congruent. Is it always true? Answer 1 for yes, 0 for no.',
      a: '1',
      steps: [
        'This is true for every parallelogram, and a rhombus is a parallelogram, so it is true here.',
        'Answer: 1',
      ],
    },
    {
      q: 'Is it true that in every rhombus, each diagonal bisects a pair of opposite angles? Answer 1 for yes, 0 for no.',
      a: '1',
      steps: [
        'Only rhombuses (and squares) have diagonals that bisect the angles. A rhombus is one of those shapes, so it is true here.',
        'Answer: 1',
      ],
    },
    {
      q: 'A statement says that for all parallelograms, consecutive angles are supplementary. Is it always true? Answer 1 for yes, 0 for no.',
      a: '1',
      steps: [
        'This is true for every parallelogram, and a parallelogram is a parallelogram, so it is true here.',
        'Answer: 1',
      ],
    },
    {
      q: 'A statement says that for all parallelograms, opposite sides are congruent. Is it always true? Answer 1 for yes, 0 for no.',
      a: '1',
      steps: [
        'This is true for every parallelogram, and a parallelogram is a parallelogram, so it is true here.',
        'Answer: 1',
      ],
    },
    {
      q: 'Is it true that in every rhombus, the diagonals bisect each other? Answer 1 for yes, 0 for no.',
      a: '1',
      steps: [
        'This is true for every parallelogram, and a rhombus is a parallelogram, so it is true here.',
        'Answer: 1',
      ],
    },
    {
      q: 'A statement says that for all rhombuses, opposite sides are congruent. Is it always true? Answer 1 for yes, 0 for no.',
      a: '1',
      steps: [
        'This is true for every parallelogram, and a rhombus is a parallelogram, so it is true here.',
        'Answer: 1',
      ],
    },
    {
      q: 'Is it true that in every rectangle, all four angles are right angles? Answer 1 for yes, 0 for no.',
      a: '1',
      steps: [
        'Only rectangles (and squares) have four right angles. A rectangle is one of those shapes, so it is true here.',
        'Answer: 1',
      ],
    },
    {
      q: 'A statement says that for all parallelograms, all four angles are right angles. Is it always true? Answer 1 for yes, 0 for no.',
      a: '0',
      steps: [
        'Only rectangles (and squares) have four right angles. A parallelogram does not always have this property.',
        'Answer: 0',
      ],
    },
    {
      q: 'A statement says that for all rhombuses, all four angles are right angles. Is it always true? Answer 1 for yes, 0 for no.',
      a: '0',
      steps: [
        'Only rectangles (and squares) have four right angles. A rhombus does not always have this property.',
        'Answer: 0',
      ],
    },
    {
      q: 'In parallelogram ABCD, angle A measures 81°. What is the measure of angle D?',
      a: '99',
      steps: [
        'Angles A and D are consecutive angles, so they are supplementary: 180° − 81° = 99°.',
        'Answer: 99',
      ],
    },
    {
      q: 'In parallelogram ABCD, angle A measures 65°. What is the measure of angle B?',
      a: '115',
      steps: [
        'Angles A and B are consecutive angles, so they are supplementary: 180° − 65° = 115°.',
        'Answer: 115',
      ],
    },
    {
      q: 'In parallelogram ABCD, angle A measures 75°. What is the measure of angle C?',
      a: '75',
      steps: ['Angles A and C are opposite angles, so they are congruent: 75°.', 'Answer: 75'],
    },
    {
      q: 'In parallelogram ABCD, angle A measures 117°. What is the measure of angle C?',
      a: '117',
      steps: ['Angles A and C are opposite angles, so they are congruent: 117°.', 'Answer: 117'],
    },
    {
      q: 'In parallelogram ABCD, angle A measures 103°. What is the measure of angle D?',
      a: '77',
      steps: [
        'Angles A and D are consecutive angles, so they are supplementary: 180° − 103° = 77°.',
        'Answer: 77',
      ],
    },
    {
      q: 'In parallelogram ABCD, angle A measures 135°. What is the measure of angle C?',
      a: '135',
      steps: ['Angles A and C are opposite angles, so they are congruent: 135°.', 'Answer: 135'],
    },
    {
      q: 'In parallelogram ABCD, AB = 4x + 1 and CD = 6x − 25. What is x?',
      a: '13',
      steps: [
        'Opposite sides of a parallelogram are congruent, so AB = CD.',
        '4x + 1 = 6x − 25, so x = 13.',
        'Check: both sides are 53.',
        'Answer: 13',
      ],
    },
    {
      q: 'In parallelogram ABCD, AB = 2x + 5 and CD = x + 11. What is x?',
      a: '6',
      steps: [
        'Opposite sides of a parallelogram are congruent, so AB = CD.',
        '2x + 5 = x + 11, so x = 6.',
        'Check: both sides are 17.',
        'Answer: 6',
      ],
    },
    {
      q: 'In parallelogram ABCD, AB = 2x and CD = 4x − 10. What is x?',
      a: '5',
      steps: [
        'Opposite sides of a parallelogram are congruent, so AB = CD.',
        '2x = 4x − 10, so x = 5.',
        'Check: both sides are 10.',
        'Answer: 5',
      ],
    },
    {
      q: 'In parallelogram ABCD, AB = 2x + 12 and CD = 5x − 15. How long is AB?',
      a: '30',
      steps: [
        'Opposite sides of a parallelogram are congruent, so AB = CD.',
        '2x + 12 = 5x − 15, so x = 9.',
        'AB = 2(9) + 12 = 30.',
        'Answer: 30',
      ],
    },
    {
      q: 'In parallelogram ABCD, AB = 2x + 5 and CD = 5x − 16. How long is AB?',
      a: '19',
      steps: [
        'Opposite sides of a parallelogram are congruent, so AB = CD.',
        '2x + 5 = 5x − 16, so x = 7.',
        'AB = 2(7) + 5 = 19.',
        'Answer: 19',
      ],
    },
    {
      q: 'In parallelogram ABCD, AB = 4x + 1 and CD = 2x + 23. What is x?',
      a: '11',
      steps: [
        'Opposite sides of a parallelogram are congruent, so AB = CD.',
        '4x + 1 = 2x + 23, so x = 11.',
        'Check: both sides are 45.',
        'Answer: 11',
      ],
    },
    {
      q: 'The diagonals of parallelogram ABCD meet at E. AE = 5x + 1 and EC = 6x − 13. What is x?',
      a: '14',
      steps: [
        'The diagonals of a parallelogram bisect each other, so AE = EC.',
        '5x + 1 = 6x − 13, so x = 14.',
        'Check: AE = EC = 71.',
        'Answer: 14',
      ],
    },
    {
      q: 'The diagonals of parallelogram ABCD meet at E. AE = 2x + 8 and EC = 3x − 1. How long is diagonal AC?',
      a: '52',
      steps: [
        'The diagonals of a parallelogram bisect each other, so AE = EC.',
        '2x + 8 = 3x − 1, so x = 9.',
        'AE = 26, so AC = 2 × 26 = 52.',
        'Answer: 52',
      ],
    },
    {
      q: 'The diagonals of parallelogram ABCD meet at E. AE = 4x and EC = 3x + 9. How long is diagonal AC?',
      a: '72',
      steps: [
        'The diagonals of a parallelogram bisect each other, so AE = EC.',
        '4x = 3x + 9, so x = 9.',
        'AE = 36, so AC = 2 × 36 = 72.',
        'Answer: 72',
      ],
    },
    {
      q: 'The diagonals of parallelogram ABCD meet at E. AE = 6x + 3 and EC = 4x + 13. How long is diagonal AC?',
      a: '66',
      steps: [
        'The diagonals of a parallelogram bisect each other, so AE = EC.',
        '6x + 3 = 4x + 13, so x = 5.',
        'AE = 33, so AC = 2 × 33 = 66.',
        'Answer: 66',
      ],
    },
    {
      q: 'The diagonals of parallelogram ABCD meet at E. AE = 4x + 8 and EC = x + 17. What is x?',
      a: '3',
      steps: [
        'The diagonals of a parallelogram bisect each other, so AE = EC.',
        '4x + 8 = x + 17, so x = 3.',
        'Check: AE = EC = 20.',
        'Answer: 3',
      ],
    },
    {
      q: 'The diagonals of parallelogram ABCD meet at E. AE = 4x + 9 and EC = 5x + 4. How long is diagonal AC?',
      a: '58',
      steps: [
        'The diagonals of a parallelogram bisect each other, so AE = EC.',
        '4x + 9 = 5x + 4, so x = 5.',
        'AE = 29, so AC = 2 × 29 = 58.',
        'Answer: 58',
      ],
    },
    {
      q: 'The diagonals of a rhombus are 6 and 8. How long is one side of the rhombus?',
      a: '5',
      steps: [
        'The diagonals of a rhombus are perpendicular and bisect each other, making four right triangles.',
        'Each right triangle has legs 3 and 4.',
        'Side² = 3² + 4² = 25, so the side is 5.',
        'Answer: 5',
      ],
    },
    {
      q: 'The diagonals of a rhombus are 32 and 60. How long is one side of the rhombus?',
      a: '34',
      steps: [
        'The diagonals of a rhombus are perpendicular and bisect each other, making four right triangles.',
        'Each right triangle has legs 16 and 30.',
        'Side² = 16² + 30² = 1156, so the side is 34.',
        'Answer: 34',
      ],
    },
    {
      q: 'The diagonals of a rhombus are 12 and 16. How long is one side of the rhombus?',
      a: '10',
      steps: [
        'The diagonals of a rhombus are perpendicular and bisect each other, making four right triangles.',
        'Each right triangle has legs 6 and 8.',
        'Side² = 6² + 8² = 100, so the side is 10.',
        'Answer: 10',
      ],
    },
    {
      q: 'The diagonals of a rhombus are 24 and 70. How long is one side of the rhombus?',
      a: '37',
      steps: [
        'The diagonals of a rhombus are perpendicular and bisect each other, making four right triangles.',
        'Each right triangle has legs 12 and 35.',
        'Side² = 12² + 35² = 1369, so the side is 37.',
        'Answer: 37',
      ],
    },
    {
      q: 'The diagonals of a rhombus are 48 and 36. How long is one side of the rhombus?',
      a: '30',
      steps: [
        'The diagonals of a rhombus are perpendicular and bisect each other, making four right triangles.',
        'Each right triangle has legs 24 and 18.',
        'Side² = 24² + 18² = 900, so the side is 30.',
        'Answer: 30',
      ],
    },
    {
      q: 'A rhombus has diagonals of 32 and 16. What is its area?',
      a: '256',
      steps: [
        'The area of a rhombus is half the product of its diagonals.',
        '32 × 16 ÷ 2 = 256.',
        'Answer: 256',
      ],
    },
    {
      q: 'A rhombus has diagonals of 16 and 18. What is its area?',
      a: '144',
      steps: [
        'The area of a rhombus is half the product of its diagonals.',
        '16 × 18 ÷ 2 = 144.',
        'Answer: 144',
      ],
    },
    {
      q: 'A rhombus has diagonals of 20 and 6. What is its area?',
      a: '60',
      steps: [
        'The area of a rhombus is half the product of its diagonals.',
        '20 × 6 ÷ 2 = 60.',
        'Answer: 60',
      ],
    },
    {
      q: 'A rhombus has diagonals of 32 and 7. What is its area?',
      a: '112',
      steps: [
        'The area of a rhombus is half the product of its diagonals.',
        '32 × 7 ÷ 2 = 112.',
        'Answer: 112',
      ],
    },
    {
      q: 'A rhombus has diagonals of 28 and 6. What is its area?',
      a: '84',
      steps: [
        'The area of a rhombus is half the product of its diagonals.',
        '28 × 6 ÷ 2 = 84.',
        'Answer: 84',
      ],
    },
    {
      q: 'In parallelogram ABCD, angle A measures (3x + 28)° and angle B measures (4x − 23)°. What is the measure of angle B?',
      a: '77',
      steps: [
        'Angles A and B are consecutive angles, so they add up to 180°.',
        '(3x + 28) + (4x − 23) = 180, so x = 25.',
        'Angle B = 4(25) + −23 = 77°.',
        'Answer: 77',
      ],
    },
    {
      q: 'In parallelogram ABCD, angle A measures (4x + 16)° and angle B measures (4x − 4)°. What is the measure of angle B?',
      a: '80',
      steps: [
        'Angles A and B are consecutive angles, so they add up to 180°.',
        '(4x + 16) + (4x − 4) = 180, so x = 21.',
        'Angle B = 4(21) + −4 = 80°.',
        'Answer: 80',
      ],
    },
    {
      q: 'In parallelogram ABCD, angle A measures (x + 27)° and angle B measures (5x + 15)°. What is the measure of angle B?',
      a: '130',
      steps: [
        'Angles A and B are consecutive angles, so they add up to 180°.',
        '(x + 27) + (5x + 15) = 180, so x = 23.',
        'Angle B = 5(23) + 15 = 130°.',
        'Answer: 130',
      ],
    },
    {
      q: 'A rectangle has a diagonal of 25 and a width of 20. What is its length?',
      a: '15',
      steps: ['The length² = 25² − 20² = 625 − 400 = 225.', 'So the length is 15.', 'Answer: 15'],
    },
    {
      q: 'A rectangle has a diagonal of 65 and a width of 60. What is its length?',
      a: '25',
      steps: ['The length² = 65² − 60² = 4225 − 3600 = 625.', 'So the length is 25.', 'Answer: 25'],
    },
    {
      q: 'A rectangle has a diagonal of 82 and a length of 80. What is its width?',
      a: '18',
      steps: ['The width² = 82² − 80² = 6724 − 6400 = 324.', 'So the width is 18.', 'Answer: 18'],
    },
  ],
  logic: [
    {
      q: 'A true statement is given: “If an angle is a right angle, then the angle measures 90°.” Which numbered statement is its inverse? 1. If an angle is a right angle, then the angle measures 90°. 2. If the angle does not measure 90°, then an angle is not a right angle. 3. If an angle is not a right angle, then the angle does not measure 90°. 4. If the angle measures 90°, then an angle is a right angle. Answer with the number.',
      a: '3',
      steps: [
        'The inverse negates both parts: “if not p, then not q”.',
        'That is statement 3: “If an angle is not a right angle, then the angle does not measure 90°.”',
        'Answer: 3',
      ],
    },
    {
      q: 'A true statement is given: “If two angles are vertical angles, then the angles are congruent.” Which numbered statement is its inverse? 1. If two angles are not vertical angles, then the angles are not congruent. 2. If the angles are not congruent, then two angles are not vertical angles. 3. If two angles are vertical angles, then the angles are congruent. 4. If the angles are congruent, then two angles are vertical angles. Answer with the number.',
      a: '1',
      steps: [
        'The inverse negates both parts: “if not p, then not q”.',
        'That is statement 1: “If two angles are not vertical angles, then the angles are not congruent.”',
        'Answer: 1',
      ],
    },
    {
      q: 'A true statement is given: “If two given shapes are circles, then the shapes are similar.” Which numbered statement is its converse? 1. If the shapes are similar, then two given shapes are circles. 2. If the shapes are not similar, then two given shapes are not circles. 3. If two given shapes are circles, then the shapes are similar. 4. If two given shapes are not circles, then the shapes are not similar. Answer with the number.',
      a: '1',
      steps: [
        'The converse switches the two parts: “if q, then p”.',
        'That is statement 1: “If the shapes are similar, then two given shapes are circles.”',
        'Answer: 1',
      ],
    },
    {
      q: 'A true statement is given: “If a triangle has three equal angles, then the triangle is equilateral.” Which numbered statement is its inverse? 1. If a triangle does not have three equal angles, then the triangle is not equilateral. 2. If the triangle is not equilateral, then a triangle does not have three equal angles. 3. If the triangle is equilateral, then a triangle has three equal angles. 4. If a triangle has three equal angles, then the triangle is equilateral. Answer with the number.',
      a: '1',
      steps: [
        'The inverse negates both parts: “if not p, then not q”.',
        'That is statement 1: “If a triangle does not have three equal angles, then the triangle is not equilateral.”',
        'Answer: 1',
      ],
    },
    {
      q: 'A true statement is given: “If two given shapes are circles, then the shapes are similar.” Which numbered statement is its converse? 1. If two given shapes are not circles, then the shapes are not similar. 2. If two given shapes are circles, then the shapes are similar. 3. If the shapes are similar, then two given shapes are circles. 4. If the shapes are not similar, then two given shapes are not circles. Answer with the number.',
      a: '3',
      steps: [
        'The converse switches the two parts: “if q, then p”.',
        'That is statement 3: “If the shapes are similar, then two given shapes are circles.”',
        'Answer: 3',
      ],
    },
    {
      q: 'A true statement is given: “If a number is divisible by 6, then the number is even.” Which numbered statement is its inverse? 1. If the number is not even, then a number is not divisible by 6. 2. If a number is not divisible by 6, then the number is not even. 3. If a number is divisible by 6, then the number is even. 4. If the number is even, then a number is divisible by 6. Answer with the number.',
      a: '2',
      steps: [
        'The inverse negates both parts: “if not p, then not q”.',
        'That is statement 2: “If a number is not divisible by 6, then the number is not even.”',
        'Answer: 2',
      ],
    },
    {
      q: 'A true statement is given: “If an angle is a right angle, then the angle measures 90°.” Which numbered statement is its converse? 1. If an angle is not a right angle, then the angle does not measure 90°. 2. If an angle is a right angle, then the angle measures 90°. 3. If the angle does not measure 90°, then an angle is not a right angle. 4. If the angle measures 90°, then an angle is a right angle. Answer with the number.',
      a: '4',
      steps: [
        'The converse switches the two parts: “if q, then p”.',
        'That is statement 4: “If the angle measures 90°, then an angle is a right angle.”',
        'Answer: 4',
      ],
    },
    {
      q: 'A true statement is given: “If a triangle is equilateral, then the triangle is isosceles.” Which numbered statement is its converse? 1. If the triangle is isosceles, then a triangle is equilateral. 2. If the triangle is not isosceles, then a triangle is not equilateral. 3. If a triangle is not equilateral, then the triangle is not isosceles. 4. If a triangle is equilateral, then the triangle is isosceles. Answer with the number.',
      a: '1',
      steps: [
        'The converse switches the two parts: “if q, then p”.',
        'That is statement 1: “If the triangle is isosceles, then a triangle is equilateral.”',
        'Answer: 1',
      ],
    },
    {
      q: 'A true statement is given: “If a triangle has three equal angles, then the triangle is equilateral.” Which numbered statement is its converse? 1. If the triangle is not equilateral, then a triangle does not have three equal angles. 2. If a triangle has three equal angles, then the triangle is equilateral. 3. If a triangle does not have three equal angles, then the triangle is not equilateral. 4. If the triangle is equilateral, then a triangle has three equal angles. Answer with the number.',
      a: '4',
      steps: [
        'The converse switches the two parts: “if q, then p”.',
        'That is statement 4: “If the triangle is equilateral, then a triangle has three equal angles.”',
        'Answer: 4',
      ],
    },
    {
      q: 'A true statement is given: “If a number is divisible by 6, then the number is even.” Which numbered statement is its contrapositive? 1. If the number is even, then a number is divisible by 6. 2. If a number is not divisible by 6, then the number is not even. 3. If a number is divisible by 6, then the number is even. 4. If the number is not even, then a number is not divisible by 6. Answer with the number.',
      a: '4',
      steps: [
        'The contrapositive switches the parts and negates both: “if not q, then not p”.',
        'That is statement 4: “If the number is not even, then a number is not divisible by 6.”',
        'Answer: 4',
      ],
    },
    {
      q: 'A true statement is given: “If a number is divisible by 6, then the number is even.” Which numbered statement is its inverse? 1. If a number is divisible by 6, then the number is even. 2. If the number is even, then a number is divisible by 6. 3. If a number is not divisible by 6, then the number is not even. 4. If the number is not even, then a number is not divisible by 6. Answer with the number.',
      a: '3',
      steps: [
        'The inverse negates both parts: “if not p, then not q”.',
        'That is statement 3: “If a number is not divisible by 6, then the number is not even.”',
        'Answer: 3',
      ],
    },
    {
      q: 'A true statement is given: “If an angle is a right angle, then the angle measures 90°.” Which numbered statement is its converse? 1. If the angle measures 90°, then an angle is a right angle. 2. If an angle is a right angle, then the angle measures 90°. 3. If the angle does not measure 90°, then an angle is not a right angle. 4. If an angle is not a right angle, then the angle does not measure 90°. Answer with the number.',
      a: '1',
      steps: [
        'The converse switches the two parts: “if q, then p”.',
        'That is statement 1: “If the angle measures 90°, then an angle is a right angle.”',
        'Answer: 1',
      ],
    },
    {
      q: 'A true statement is given: “If two lines cut by a transversal are parallel, then the alternate interior angles are congruent.” Which numbered statement is its converse? 1. If two lines cut by a transversal are not parallel, then the alternate interior angles are not congruent. 2. If two lines cut by a transversal are parallel, then the alternate interior angles are congruent. 3. If the alternate interior angles are not congruent, then two lines cut by a transversal are not parallel. 4. If the alternate interior angles are congruent, then two lines cut by a transversal are parallel. Answer with the number.',
      a: '4',
      steps: [
        'The converse switches the two parts: “if q, then p”.',
        'That is statement 4: “If the alternate interior angles are congruent, then two lines cut by a transversal are parallel.”',
        'Answer: 4',
      ],
    },
    {
      q: 'A true statement is given: “If two lines cut by a transversal are parallel, then the alternate interior angles are congruent.” Which numbered statement is its inverse? 1. If the alternate interior angles are not congruent, then two lines cut by a transversal are not parallel. 2. If two lines cut by a transversal are parallel, then the alternate interior angles are congruent. 3. If the alternate interior angles are congruent, then two lines cut by a transversal are parallel. 4. If two lines cut by a transversal are not parallel, then the alternate interior angles are not congruent. Answer with the number.',
      a: '4',
      steps: [
        'The inverse negates both parts: “if not p, then not q”.',
        'That is statement 4: “If two lines cut by a transversal are not parallel, then the alternate interior angles are not congruent.”',
        'Answer: 4',
      ],
    },
    {
      q: 'A true statement is given: “If a shape is a triangle, then the shape has exactly three sides.” Which numbered statement is its converse? 1. If the shape has exactly three sides, then a shape is a triangle. 2. If the shape does not have exactly three sides, then a shape is not a triangle. 3. If a shape is a triangle, then the shape has exactly three sides. 4. If a shape is not a triangle, then the shape does not have exactly three sides. Answer with the number.',
      a: '1',
      steps: [
        'The converse switches the two parts: “if q, then p”.',
        'That is statement 1: “If the shape has exactly three sides, then a shape is a triangle.”',
        'Answer: 1',
      ],
    },
    {
      q: 'A true statement is given: “If a polygon is a hexagon, then the polygon has six sides.” Which numbered statement is its contrapositive? 1. If a polygon is not a hexagon, then the polygon does not have six sides. 2. If the polygon does not have six sides, then a polygon is not a hexagon. 3. If a polygon is a hexagon, then the polygon has six sides. 4. If the polygon has six sides, then a polygon is a hexagon. Answer with the number.',
      a: '2',
      steps: [
        'The contrapositive switches the parts and negates both: “if not q, then not p”.',
        'That is statement 2: “If the polygon does not have six sides, then a polygon is not a hexagon.”',
        'Answer: 2',
      ],
    },
    {
      q: 'The statement “If a triangle has three equal angles, then the triangle is equilateral.” is true. Is its converse, “If the triangle is equilateral, then a triangle has three equal angles.”, true? Answer 1 for yes, 0 for no.',
      a: '1',
      steps: [
        'The converse can be true or false, so test it.',
        'It is true: A triangle with three equal sides has three equal angles.',
        'Answer: 1',
      ],
    },
    {
      q: 'The statement “If an angle is a right angle, then the angle measures 90°.” is true. Is its converse, “If the angle measures 90°, then an angle is a right angle.”, true? Answer 1 for yes, 0 for no.',
      a: '1',
      steps: [
        'The converse can be true or false, so test it.',
        'It is true: Every angle that measures 90° is a right angle.',
        'Answer: 1',
      ],
    },
    {
      q: 'The statement “If a number is a multiple of 4, then the number is even.” is true. Is its contrapositive, “If the number is not even, then a number is not a multiple of 4.”, true? Answer 1 for yes, 0 for no.',
      a: '1',
      steps: [
        'A statement and its contrapositive always have the same truth value, so the contrapositive of a true statement is true.',
        'It is true.',
        'Answer: 1',
      ],
    },
    {
      q: 'The statement “If a quadrilateral is a square, then the quadrilateral is a rectangle.” is true. Is its inverse, “If a quadrilateral is not a square, then the quadrilateral is not a rectangle.”, true? Answer 1 for yes, 0 for no.',
      a: '0',
      steps: [
        'The inverse and the converse always have the same truth value, so look at the converse.',
        'It is false. Counterexample: A rectangle that is 2 by 5 is not a square.',
        'Answer: 0',
      ],
    },
    {
      q: 'The statement “If a number is a multiple of 4, then the number is even.” is true. Is its inverse, “If a number is not a multiple of 4, then the number is not even.”, true? Answer 1 for yes, 0 for no.',
      a: '0',
      steps: [
        'The inverse and the converse always have the same truth value, so look at the converse.',
        'It is false. Counterexample: The number 6 is even, but it is not a multiple of 4.',
        'Answer: 0',
      ],
    },
    {
      q: 'The statement “If a number is divisible by 6, then the number is even.” is true. Is its contrapositive, “If the number is not even, then a number is not divisible by 6.”, true? Answer 1 for yes, 0 for no.',
      a: '1',
      steps: [
        'A statement and its contrapositive always have the same truth value, so the contrapositive of a true statement is true.',
        'It is true.',
        'Answer: 1',
      ],
    },
    {
      q: 'The statement “If a quadrilateral is a rectangle, then its diagonals bisect each other.” is true. Is its converse, “If its diagonals bisect each other, then a quadrilateral is a rectangle.”, true? Answer 1 for yes, 0 for no.',
      a: '0',
      steps: [
        'The converse can be true or false, so test it.',
        'It is false. Counterexample: A parallelogram that is not a rectangle has diagonals that bisect each other.',
        'Answer: 0',
      ],
    },
    {
      q: 'The statement “If a number is a multiple of 10, then the number is a multiple of 5.” is true. Is its inverse, “If a number is not a multiple of 10, then the number is not a multiple of 5.”, true? Answer 1 for yes, 0 for no.',
      a: '0',
      steps: [
        'The inverse and the converse always have the same truth value, so look at the converse.',
        'It is false. Counterexample: The number 15 is a multiple of 5, but it is not a multiple of 10.',
        'Answer: 0',
      ],
    },
    {
      q: 'The statement “If two given shapes are circles, then the shapes are similar.” is true. Is its converse, “If the shapes are similar, then two given shapes are circles.”, true? Answer 1 for yes, 0 for no.',
      a: '0',
      steps: [
        'The converse can be true or false, so test it.',
        'It is false. Counterexample: Two squares are similar, but they are not circles.',
        'Answer: 0',
      ],
    },
    {
      q: 'The statement “If a polygon is a hexagon, then the polygon has six sides.” is true. Is its contrapositive, “If the polygon does not have six sides, then a polygon is not a hexagon.”, true? Answer 1 for yes, 0 for no.',
      a: '1',
      steps: [
        'A statement and its contrapositive always have the same truth value, so the contrapositive of a true statement is true.',
        'It is true.',
        'Answer: 1',
      ],
    },
    {
      q: 'The statement “If a quadrilateral is a rectangle, then its diagonals bisect each other.” is true. Is its contrapositive, “If its diagonals do not bisect each other, then a quadrilateral is not a rectangle.”, true? Answer 1 for yes, 0 for no.',
      a: '1',
      steps: [
        'A statement and its contrapositive always have the same truth value, so the contrapositive of a true statement is true.',
        'It is true.',
        'Answer: 1',
      ],
    },
    {
      q: 'The statement “If a polygon is a hexagon, then the polygon has six sides.” is true. Is its inverse, “If a polygon is not a hexagon, then the polygon does not have six sides.”, true? Answer 1 for yes, 0 for no.',
      a: '1',
      steps: [
        'The inverse and the converse always have the same truth value, so look at the converse.',
        'It is true: Every polygon with six sides is a hexagon.',
        'Answer: 1',
      ],
    },
    {
      q: 'The statement “If a quadrilateral is a square, then the quadrilateral is a rectangle.” is true. Is its contrapositive, “If the quadrilateral is not a rectangle, then a quadrilateral is not a square.”, true? Answer 1 for yes, 0 for no.',
      a: '1',
      steps: [
        'A statement and its contrapositive always have the same truth value, so the contrapositive of a true statement is true.',
        'It is true.',
        'Answer: 1',
      ],
    },
    {
      q: 'The statement “If two lines cut by a transversal are parallel, then the alternate interior angles are congruent.” is true. Is its converse, “If the alternate interior angles are congruent, then two lines cut by a transversal are parallel.”, true? Answer 1 for yes, 0 for no.',
      a: '1',
      steps: [
        'The converse can be true or false, so test it.',
        'It is true: If the alternate interior angles are congruent, the lines are parallel.',
        'Answer: 1',
      ],
    },
    {
      q: 'The statement “If a triangle is equilateral, then the triangle is isosceles.” is true. Is its contrapositive, “If the triangle is not isosceles, then a triangle is not equilateral.”, true? Answer 1 for yes, 0 for no.',
      a: '1',
      steps: [
        'A statement and its contrapositive always have the same truth value, so the contrapositive of a true statement is true.',
        'It is true.',
        'Answer: 1',
      ],
    },
    {
      q: 'The statement “If two lines cut by a transversal are parallel, then the alternate interior angles are congruent.” is true. Is its inverse, “If two lines cut by a transversal are not parallel, then the alternate interior angles are not congruent.”, true? Answer 1 for yes, 0 for no.',
      a: '1',
      steps: [
        'The inverse and the converse always have the same truth value, so look at the converse.',
        'It is true: If the alternate interior angles are congruent, the lines are parallel.',
        'Answer: 1',
      ],
    },
    {
      q: 'The statement “If a triangle is equilateral, then the triangle is isosceles.” is true. Is its converse, “If the triangle is isosceles, then a triangle is equilateral.”, true? Answer 1 for yes, 0 for no.',
      a: '0',
      steps: [
        'The converse can be true or false, so test it.',
        'It is false. Counterexample: A triangle with sides 5, 5 and 8 is isosceles but not equilateral.',
        'Answer: 0',
      ],
    },
    {
      q: 'The statement “If a figure is a rhombus, then the figure is a parallelogram.” is true. Is its inverse, “If a figure is not a rhombus, then the figure is not a parallelogram.”, true? Answer 1 for yes, 0 for no.',
      a: '0',
      steps: [
        'The inverse and the converse always have the same truth value, so look at the converse.',
        'It is false. Counterexample: A rectangle that is not a square is a parallelogram, but it is not a rhombus.',
        'Answer: 0',
      ],
    },
    {
      q: 'The statement “If two angles are vertical angles, then the angles are congruent.” is true. Of its converse, its inverse and its contrapositive, how many are true?',
      a: '1',
      steps: [
        'The contrapositive is true, because it always matches the original.',
        'The converse “If the angles are congruent, then two angles are vertical angles.” is false (Two separate 40° angles are congruent, but they are not vertical angles.), and the inverse has the same truth value, so it is false too.',
        'Count: 1.',
        'Answer: 1',
      ],
    },
    {
      q: 'The statement “If a number is a multiple of 4, then the number is even.” is true. Of its converse, its inverse and its contrapositive, how many are true?',
      a: '1',
      steps: [
        'The contrapositive is true, because it always matches the original.',
        'The converse “If the number is even, then a number is a multiple of 4.” is false (The number 6 is even, but it is not a multiple of 4.), and the inverse has the same truth value, so it is false too.',
        'Count: 1.',
        'Answer: 1',
      ],
    },
    {
      q: 'The statement “If two lines cut by a transversal are parallel, then the alternate interior angles are congruent.” is true. Of its converse, its inverse and its contrapositive, how many are true?',
      a: '3',
      steps: [
        'The contrapositive is true, because it always matches the original.',
        'The converse “If the alternate interior angles are congruent, then two lines cut by a transversal are parallel.” is true (If the alternate interior angles are congruent, the lines are parallel.), and the inverse has the same truth value, so it is true too.',
        'Count: 3.',
        'Answer: 3',
      ],
    },
    {
      q: 'The statement “If a figure is a rhombus, then the figure is a parallelogram.” is true. Of the statement, its converse, its inverse and its contrapositive, how many are true?',
      a: '2',
      steps: [
        'The contrapositive is true, because it always matches the original.',
        'The converse “If the figure is a parallelogram, then a figure is a rhombus.” is false (A rectangle that is not a square is a parallelogram, but it is not a rhombus.), and the inverse has the same truth value, so it is false too.',
        'Count the original too: 2.',
        'Answer: 2',
      ],
    },
    {
      q: 'The statement “If a polygon is a hexagon, then the polygon has six sides.” is true. Of its converse, its inverse and its contrapositive, how many are true?',
      a: '3',
      steps: [
        'The contrapositive is true, because it always matches the original.',
        'The converse “If the polygon has six sides, then a polygon is a hexagon.” is true (Every polygon with six sides is a hexagon.), and the inverse has the same truth value, so it is true too.',
        'Count: 3.',
        'Answer: 3',
      ],
    },
    {
      q: 'The statement “If a quadrilateral is a rectangle, then its diagonals bisect each other.” is true. Of the statement, its converse, its inverse and its contrapositive, how many are true?',
      a: '2',
      steps: [
        'The contrapositive is true, because it always matches the original.',
        'The converse “If its diagonals bisect each other, then a quadrilateral is a rectangle.” is false (A parallelogram that is not a rectangle has diagonals that bisect each other.), and the inverse has the same truth value, so it is false too.',
        'Count the original too: 2.',
        'Answer: 2',
      ],
    },
    {
      q: 'The statement “If a triangle is equilateral, then the triangle is isosceles.” is true. Of the statement, its converse, its inverse and its contrapositive, how many are true?',
      a: '2',
      steps: [
        'The contrapositive is true, because it always matches the original.',
        'The converse “If the triangle is isosceles, then a triangle is equilateral.” is false (A triangle with sides 5, 5 and 8 is isosceles but not equilateral.), and the inverse has the same truth value, so it is false too.',
        'Count the original too: 2.',
        'Answer: 2',
      ],
    },
    {
      q: 'The statement “If two triangles are congruent, then the triangles are similar.” is true. Of its converse, its inverse and its contrapositive, how many are true?',
      a: '1',
      steps: [
        'The contrapositive is true, because it always matches the original.',
        'The converse “If the triangles are similar, then two triangles are congruent.” is false (A small triangle and a larger copy of it are similar, but they are not congruent.), and the inverse has the same truth value, so it is false too.',
        'Count: 1.',
        'Answer: 1',
      ],
    },
    {
      q: 'The statement “If two given shapes are circles, then the shapes are similar.” is true. Of the statement, its converse, its inverse and its contrapositive, how many are true?',
      a: '2',
      steps: [
        'The contrapositive is true, because it always matches the original.',
        'The converse “If the shapes are similar, then two given shapes are circles.” is false (Two squares are similar, but they are not circles.), and the inverse has the same truth value, so it is false too.',
        'Count the original too: 2.',
        'Answer: 2',
      ],
    },
    {
      q: 'The statement “If two angles are vertical angles, then the angles are congruent.” is true. Of the statement, its converse, its inverse and its contrapositive, how many are true?',
      a: '2',
      steps: [
        'The contrapositive is true, because it always matches the original.',
        'The converse “If the angles are congruent, then two angles are vertical angles.” is false (Two separate 40° angles are congruent, but they are not vertical angles.), and the inverse has the same truth value, so it is false too.',
        'Count the original too: 2.',
        'Answer: 2',
      ],
    },
    {
      q: 'The statement “If a number is divisible by 6, then the number is even.” is true. Of the statement, its converse, its inverse and its contrapositive, how many are true?',
      a: '2',
      steps: [
        'The contrapositive is true, because it always matches the original.',
        'The converse “If the number is even, then a number is divisible by 6.” is false (The number 4 is even, but it is not divisible by 6.), and the inverse has the same truth value, so it is false too.',
        'Count the original too: 2.',
        'Answer: 2',
      ],
    },
    {
      q: 'The statement “If a number is divisible by 6, then the number is even.” is true. Of its converse, its inverse and its contrapositive, how many are true?',
      a: '1',
      steps: [
        'The contrapositive is true, because it always matches the original.',
        'The converse “If the number is even, then a number is divisible by 6.” is false (The number 4 is even, but it is not divisible by 6.), and the inverse has the same truth value, so it is false too.',
        'Count: 1.',
        'Answer: 1',
      ],
    },
    {
      q: 'The statement “If a number is a multiple of 10, then the number is a multiple of 5.” is true. Of the statement, its converse, its inverse and its contrapositive, how many are true?',
      a: '2',
      steps: [
        'The contrapositive is true, because it always matches the original.',
        'The converse “If the number is a multiple of 5, then a number is a multiple of 10.” is false (The number 15 is a multiple of 5, but it is not a multiple of 10.), and the inverse has the same truth value, so it is false too.',
        'Count the original too: 2.',
        'Answer: 2',
      ],
    },
    {
      q: 'The statement “If a polygon is a pentagon, then the polygon has five sides.” is true. Of its converse, its inverse and its contrapositive, how many are true?',
      a: '3',
      steps: [
        'The contrapositive is true, because it always matches the original.',
        'The converse “If the polygon has five sides, then a polygon is a pentagon.” is true (Every polygon with five sides is a pentagon.), and the inverse has the same truth value, so it is true too.',
        'Count: 3.',
        'Answer: 3',
      ],
    },
    {
      q: 'The statement “If a number ends in 0, then the number is divisible by 5.” is true. Of the statement, its converse, its inverse and its contrapositive, how many are true?',
      a: '2',
      steps: [
        'The contrapositive is true, because it always matches the original.',
        'The converse “If the number is divisible by 5, then a number ends in 0.” is false (The number 15 is divisible by 5, but it does not end in 0.), and the inverse has the same truth value, so it is false too.',
        'Count the original too: 2.',
        'Answer: 2',
      ],
    },
    {
      q: 'The statement “If a shape is a triangle, then the shape has exactly three sides.” is true. Of its converse, its inverse and its contrapositive, how many are true?',
      a: '3',
      steps: [
        'The contrapositive is true, because it always matches the original.',
        'The converse “If the shape has exactly three sides, then a shape is a triangle.” is true (Any shape with exactly three sides is a triangle.), and the inverse has the same truth value, so it is true too.',
        'Count: 3.',
        'Answer: 3',
      ],
    },
  ],
  congruence: [
    {
      q: 'A transformation moves every point (x, y) to (x + 8, y − 6). Is the image always congruent to the original figure? Answer 1 for yes, 0 for no.',
      a: '1',
      steps: [
        'Congruent images come from rigid motions (translations, reflections, rotations), which keep every distance. Stretching or shrinking does not.',
        'Test it: the unit segment along the x-axis becomes length 1 and the unit segment along the y-axis becomes length 1.',
        'Distances are kept, so the image is congruent.',
        'Answer: 1',
      ],
    },
    {
      q: 'A transformation moves every point (x, y) to (3x, y). Is the image always congruent to the original figure? Answer 1 for yes, 0 for no.',
      a: '0',
      steps: [
        'Congruent images come from rigid motions (translations, reflections, rotations), which keep every distance. Stretching or shrinking does not.',
        'Test it: the unit segment along the x-axis becomes length 3 and the unit segment along the y-axis becomes length 1.',
        'Distances change, so the image is not congruent.',
        'Answer: 0',
      ],
    },
    {
      q: 'A transformation moves every point (x, y) to (−x, y + 4). Is the image always congruent to the original figure? Answer 1 for yes, 0 for no.',
      a: '1',
      steps: [
        'Congruent images come from rigid motions (translations, reflections, rotations), which keep every distance. Stretching or shrinking does not.',
        'Test it: the unit segment along the x-axis becomes length 1 and the unit segment along the y-axis becomes length 1.',
        'Distances are kept, so the image is congruent.',
        'Answer: 1',
      ],
    },
    {
      q: 'A transformation moves every point (x, y) to (x, 2y). Is the image always congruent to the original figure? Answer 1 for yes, 0 for no.',
      a: '0',
      steps: [
        'Congruent images come from rigid motions (translations, reflections, rotations), which keep every distance. Stretching or shrinking does not.',
        'Test it: the unit segment along the x-axis becomes length 1 and the unit segment along the y-axis becomes length 2.',
        'Distances change, so the image is not congruent.',
        'Answer: 0',
      ],
    },
    {
      q: 'A transformation moves every point (x, y) to (−y, x). Is the image always congruent to the original figure? Answer 1 for yes, 0 for no.',
      a: '1',
      steps: [
        'Congruent images come from rigid motions (translations, reflections, rotations), which keep every distance. Stretching or shrinking does not.',
        'Test it: the unit segment along the x-axis becomes length 1 and the unit segment along the y-axis becomes length 1.',
        'Distances are kept, so the image is congruent.',
        'Answer: 1',
      ],
    },
    {
      q: 'A transformation moves every point (x, y) to (−x, −y). Is the image always congruent to the original figure? Answer 1 for yes, 0 for no.',
      a: '1',
      steps: [
        'Congruent images come from rigid motions (translations, reflections, rotations), which keep every distance. Stretching or shrinking does not.',
        'Test it: the unit segment along the x-axis becomes length 1 and the unit segment along the y-axis becomes length 1.',
        'Distances are kept, so the image is congruent.',
        'Answer: 1',
      ],
    },
    {
      q: 'A transformation moves every point (x, y) to (x + y, y). Is the image always congruent to the original figure? Answer 1 for yes, 0 for no.',
      a: '0',
      steps: [
        'Congruent images come from rigid motions (translations, reflections, rotations), which keep every distance. Stretching or shrinking does not.',
        'Test it: the unit segment along the x-axis becomes length 1 and the unit segment along the y-axis becomes length 1.41.',
        'Distances change, so the image is not congruent.',
        'Answer: 0',
      ],
    },
    {
      q: 'A transformation moves every point (x, y) to (x, −y). Is the image always congruent to the original figure? Answer 1 for yes, 0 for no.',
      a: '1',
      steps: [
        'Congruent images come from rigid motions (translations, reflections, rotations), which keep every distance. Stretching or shrinking does not.',
        'Test it: the unit segment along the x-axis becomes length 1 and the unit segment along the y-axis becomes length 1.',
        'Distances are kept, so the image is congruent.',
        'Answer: 1',
      ],
    },
    {
      q: 'A transformation moves every point (x, y) to (x − 2, −y). Is the image always congruent to the original figure? Answer 1 for yes, 0 for no.',
      a: '1',
      steps: [
        'Congruent images come from rigid motions (translations, reflections, rotations), which keep every distance. Stretching or shrinking does not.',
        'Test it: the unit segment along the x-axis becomes length 1 and the unit segment along the y-axis becomes length 1.',
        'Distances are kept, so the image is congruent.',
        'Answer: 1',
      ],
    },
    {
      q: 'A transformation moves every point (x, y) to (−x, y). Is the image always congruent to the original figure? Answer 1 for yes, 0 for no.',
      a: '1',
      steps: [
        'Congruent images come from rigid motions (translations, reflections, rotations), which keep every distance. Stretching or shrinking does not.',
        'Test it: the unit segment along the x-axis becomes length 1 and the unit segment along the y-axis becomes length 1.',
        'Distances are kept, so the image is congruent.',
        'Answer: 1',
      ],
    },
    {
      q: 'A transformation moves every point (x, y) to (3x, y). What is the x-coordinate of the image of (−1, 0)?',
      a: '-3',
      steps: ['Put x = −1 and y = 0 into (3x, y).', 'The image is (−3, 0).', 'Answer: −3'],
    },
    {
      q: 'A transformation moves every point (x, y) to (−x, y + 4). What is the y-coordinate of the image of (−2, 1)?',
      a: '5',
      steps: ['Put x = −2 and y = 1 into (−x, y + 4).', 'The image is (2, 5).', 'Answer: 5'],
    },
    {
      q: 'A transformation moves every point (x, y) to (−x, y + 2). What is the y-coordinate of the image of (1, 4)?',
      a: '6',
      steps: ['Put x = 1 and y = 4 into (−x, y + 2).', 'The image is (−1, 6).', 'Answer: 6'],
    },
    {
      q: 'A transformation moves every point (x, y) to (x, 2y). What is the y-coordinate of the image of (0, −6)?',
      a: '-12',
      steps: ['Put x = 0 and y = −6 into (x, 2y).', 'The image is (0, −12).', 'Answer: −12'],
    },
    {
      q: 'A transformation moves every point (x, y) to (x + y, y). What is the x-coordinate of the image of (3, 9)?',
      a: '12',
      steps: ['Put x = 3 and y = 9 into (x + y, y).', 'The image is (12, 9).', 'Answer: 12'],
    },
    {
      q: 'A transformation moves every point (x, y) to (−x, y). What is the x-coordinate of the image of (−4, −3)?',
      a: '4',
      steps: ['Put x = −4 and y = −3 into (−x, y).', 'The image is (4, −3).', 'Answer: 4'],
    },
    {
      q: 'Triangle JKL is congruent to triangle MNP. JK = 2x + 13 and MN = 25. What is x?',
      a: '6',
      steps: [
        'In the congruence statement the letters match in order, so side JK corresponds to side MN.',
        'Corresponding sides are congruent: 2x + 13 = 25.',
        '2x = 12, so x = 6.',
        'Answer: 6',
      ],
    },
    {
      q: 'Triangle JKL is congruent to triangle MNP. JL = 4x + 10 and MP = 82. What is x?',
      a: '18',
      steps: [
        'In the congruence statement the letters match in order, so side JL corresponds to side MP.',
        'Corresponding sides are congruent: 4x + 10 = 82.',
        '4x = 72, so x = 18.',
        'Answer: 18',
      ],
    },
    {
      q: 'Triangle JKL is congruent to triangle MNP. JL = 3x + 14 and MP = 26. What is x?',
      a: '4',
      steps: [
        'In the congruence statement the letters match in order, so side JL corresponds to side MP.',
        'Corresponding sides are congruent: 3x + 14 = 26.',
        '3x = 12, so x = 4.',
        'Answer: 4',
      ],
    },
    {
      q: 'Triangle JKL is congruent to triangle MNP. KL = 3x + 6 and NP = 21. What is x?',
      a: '5',
      steps: [
        'In the congruence statement the letters match in order, so side KL corresponds to side NP.',
        'Corresponding sides are congruent: 3x + 6 = 21.',
        '3x = 15, so x = 5.',
        'Answer: 5',
      ],
    },
    {
      q: 'Triangle ABC is congruent to triangle DEF. AC = 5x + 13 and DF = 88. What is x?',
      a: '15',
      steps: [
        'In the congruence statement the letters match in order, so side AC corresponds to side DF.',
        'Corresponding sides are congruent: 5x + 13 = 88.',
        '5x = 75, so x = 15.',
        'Answer: 15',
      ],
    },
    {
      q: 'Triangle JKL is congruent to triangle MNP. JL = 4x + 3 and MP = 47. What is x?',
      a: '11',
      steps: [
        'In the congruence statement the letters match in order, so side JL corresponds to side MP.',
        'Corresponding sides are congruent: 4x + 3 = 47.',
        '4x = 44, so x = 11.',
        'Answer: 11',
      ],
    },
    {
      q: 'Pentagon ABCDE is congruent to pentagon VWXYZ. In pentagon ABCDE, AB = 15, BC = 21, CD = 6, DE = 23, EA = 10. How long is side XY?',
      a: '6',
      steps: [
        'The letters of the two names match in order, so side CD corresponds to side XY.',
        'Side XY is the same side as XY, so it is 6.',
        'Answer: 6',
      ],
    },
    {
      q: 'Rectangle JKLM is congruent to rectangle WXYZ. In rectangle JKLM, JK = 18 and KL = 19. How long is side YZ?',
      a: '18',
      steps: [
        'The letters of the two names match in order, so side LM corresponds to side YZ.',
        'Side YZ is the same side as YZ, so it is 18.',
        'Answer: 18',
      ],
    },
    {
      q: 'Quadrilateral WXYZ is congruent to quadrilateral EFGH. In quadrilateral WXYZ, WX = 13, XY = 5, YZ = 23, ZW = 13. How long is side HE?',
      a: '13',
      steps: [
        'The letters of the two names match in order, so side ZW corresponds to side HE.',
        'Side HE is the same side as HE, so it is 13.',
        'Answer: 13',
      ],
    },
    {
      q: 'Triangle ABC is congruent to triangle DEF. In triangle ABC, AB = 10, BC = 21, CA = 21. How long is side ED?',
      a: '10',
      steps: [
        'The letters of the two names match in order, so side AB corresponds to side DE.',
        'Side ED is the same side as DE, so it is 10.',
        'Answer: 10',
      ],
    },
    {
      q: 'Rectangle JKLM is congruent to rectangle WXYZ. In rectangle JKLM, JK = 15 and KL = 20. How long is side YZ?',
      a: '15',
      steps: [
        'The letters of the two names match in order, so side LM corresponds to side YZ.',
        'Side YZ is the same side as YZ, so it is 15.',
        'Answer: 15',
      ],
    },
    {
      q: 'Quadrilateral ABCD is congruent to quadrilateral PQRS. In quadrilateral ABCD, AB = 8, BC = 15, CD = 23, DA = 6. How long is side SR?',
      a: '23',
      steps: [
        'The letters of the two names match in order, so side CD corresponds to side RS.',
        'Side SR is the same side as RS, so it is 23.',
        'Answer: 23',
      ],
    },
    {
      q: 'The rule (x, y) → (x + a, y + b) maps S(1, 4) to (7, 0). What is a + b?',
      a: '2',
      steps: ['a = 7 − 1 = 6 and b = 0 − 4 = −4.', 'a + b = 2.', 'Answer: 2'],
    },
    {
      q: 'The rule (x, y) → (x + a, y + b) maps S(6, −5) to (11, −3). What is a + b?',
      a: '7',
      steps: ['a = 11 − 6 = 5 and b = −3 − −5 = 2.', 'a + b = 7.', 'Answer: 7'],
    },
    {
      q: 'The rule (x, y) → (x + a, −y) maps S(−6, −3) to (1, 3). What is a?',
      a: '7',
      steps: [
        'The x-coordinate goes from −6 to 1, a change of 7.',
        'The y-coordinate just changes sign: −3 → 3.',
        'a = 7.',
        'Answer: 7',
      ],
    },
    {
      q: 'The rule (x, y) → (x + a, −y) maps S(6, −2) to (2, 2). What is a?',
      a: '-4',
      steps: [
        'The x-coordinate goes from 6 to 2, a change of −4.',
        'The y-coordinate just changes sign: −2 → 2.',
        'a = −4.',
        'Answer: −4',
      ],
    },
    {
      q: 'The rule (x, y) → (x + a, −y) maps S(0, −5) to (5, 5). What is a?',
      a: '5',
      steps: [
        'The x-coordinate goes from 0 to 5, a change of 5.',
        'The y-coordinate just changes sign: −5 → 5.',
        'a = 5.',
        'Answer: 5',
      ],
    },
    {
      q: 'The rule (x, y) → (−x, y + b) maps S(−4, 1) to (4, −4). What is b?',
      a: '-5',
      steps: ['The y-coordinate goes from 1 to −4, a change of −5.', 'b = −5.', 'Answer: −5'],
    },
    {
      q: 'Point (4, 2) is moved by (x, y) → (y, −x), and then the result is moved by (x, y) → (x, −y). What is the y-coordinate of the final point?',
      a: '4',
      steps: ['First: (4, 2) → (2, −4).', 'Second: (2, −4) → (2, 4).', 'Answer: 4'],
    },
    {
      q: 'Point (−1, −2) is moved by (x, y) → (y, −x), and then the result is moved by (x, y) → (−y, x). What is the y-coordinate of the final point?',
      a: '-2',
      steps: ['First: (−1, −2) → (−2, 1).', 'Second: (−2, 1) → (−1, −2).', 'Answer: −2'],
    },
    {
      q: 'Point (3, −3) is moved by (x, y) → (−x, y + 7), and then the result is moved by (x, y) → (x, −y). What is the x-coordinate of the final point?',
      a: '-3',
      steps: ['First: (3, −3) → (−3, 4).', 'Second: (−3, 4) → (−3, −4).', 'Answer: −3'],
    },
    {
      q: 'Point (0, 2) is moved by (x, y) → (−y, x), and then the result is moved by (x, y) → (y, x). What is the y-coordinate of the final point?',
      a: '-2',
      steps: ['First: (0, 2) → (−2, 0).', 'Second: (−2, 0) → (0, −2).', 'Answer: −2'],
    },
    {
      q: 'Point (−2, −3) is moved by (x, y) → (x − 7, y − 2), and then the result is moved by (x, y) → (−y, x). What is the y-coordinate of the final point?',
      a: '-9',
      steps: ['First: (−2, −3) → (−9, −5).', 'Second: (−9, −5) → (5, −9).', 'Answer: −9'],
    },
    {
      q: 'Point (4, −6) is moved by (x, y) → (−x, −y), and then the result is moved by (x, y) → (−x, y). What is the x-coordinate of the final point?',
      a: '4',
      steps: ['First: (4, −6) → (−4, 6).', 'Second: (−4, 6) → (4, 6).', 'Answer: 4'],
    },
    {
      q: 'Triangle ABC has sides 9, 5 and 10. Triangle DEF has sides 9, 5 and 10. Are the triangles congruent by SSS? Answer 1 for yes, 0 for no.',
      a: '1',
      steps: [
        'SSS: the triangles are congruent when the three side lengths match, in any order.',
        'Sorted: 5, 9, 10 and 5, 9, 10.',
        'They match, so the triangles are congruent.',
        'Answer: 1',
      ],
    },
    {
      q: 'Triangle ABC has sides 8, 8 and 5. Triangle DEF has sides 5, 10 and 8. Are the triangles congruent by SSS? Answer 1 for yes, 0 for no.',
      a: '0',
      steps: [
        'SSS: the triangles are congruent when the three side lengths match, in any order.',
        'Sorted: 5, 8, 8 and 5, 8, 10.',
        'They do not match, so SSS does not make them congruent.',
        'Answer: 0',
      ],
    },
    {
      q: 'Triangle ABC has sides 14, 8 and 17. Triangle DEF has sides 17, 14 and 8. Are the triangles congruent by SSS? Answer 1 for yes, 0 for no.',
      a: '1',
      steps: [
        'SSS: the triangles are congruent when the three side lengths match, in any order.',
        'Sorted: 8, 14, 17 and 8, 14, 17.',
        'They match, so the triangles are congruent.',
        'Answer: 1',
      ],
    },
    {
      q: 'Triangle ABC has sides 13, 4 and 14. Triangle DEF has sides 13, 3 and 14. Are the triangles congruent by SSS? Answer 1 for yes, 0 for no.',
      a: '0',
      steps: [
        'SSS: the triangles are congruent when the three side lengths match, in any order.',
        'Sorted: 4, 13, 14 and 3, 13, 14.',
        'They do not match, so SSS does not make them congruent.',
        'Answer: 0',
      ],
    },
    {
      q: 'Triangle ABC has sides 12, 14 and 9. Triangle DEF has sides 14, 9 and 12. Are the triangles congruent by SSS? Answer 1 for yes, 0 for no.',
      a: '1',
      steps: [
        'SSS: the triangles are congruent when the three side lengths match, in any order.',
        'Sorted: 9, 12, 14 and 9, 12, 14.',
        'They match, so the triangles are congruent.',
        'Answer: 1',
      ],
    },
    {
      q: 'Figure A is changed by four rules: 1. (x, y) → (−y, x); 2. (x, y) → (3x, 3y); 3. (x, y) → (x/2, y/2); 4. (x, y) → (y, x). For how many of the rules is the new figure congruent to figure A?',
      a: '2',
      steps: [
        'Translations, reflections and rotations keep the size and shape. Dilations and stretches do not.',
        'Rule 1: congruent.',
        'Rule 2: not congruent.',
        'Rule 3: not congruent.',
        'Rule 4: congruent.',
        '2 of the four rules give a congruent figure.',
        'Answer: 2',
      ],
    },
    {
      q: 'Figure A is changed by four rules: 1. (x, y) → (x, −y); 2. (x, y) → (3x, y); 3. (x, y) → (−y, x); 4. (x, y) → (−y, −x). For how many of the rules is the new figure congruent to figure A?',
      a: '3',
      steps: [
        'Translations, reflections and rotations keep the size and shape. Dilations and stretches do not.',
        'Rule 1: congruent.',
        'Rule 2: not congruent.',
        'Rule 3: congruent.',
        'Rule 4: congruent.',
        '3 of the four rules give a congruent figure.',
        'Answer: 3',
      ],
    },
    {
      q: 'Figure A is changed by four rules: 1. (x, y) → (3x, y); 2. (x, y) → (−y, x); 3. (x, y) → (−x, y − 6); 4. (x, y) → (x, 2y). For how many of the rules is the new figure congruent to figure A?',
      a: '2',
      steps: [
        'Translations, reflections and rotations keep the size and shape. Dilations and stretches do not.',
        'Rule 1: not congruent.',
        'Rule 2: congruent.',
        'Rule 3: congruent.',
        'Rule 4: not congruent.',
        '2 of the four rules give a congruent figure.',
        'Answer: 2',
      ],
    },
    {
      q: 'Figure A is changed by four rules: 1. (x, y) → (−x, y − 3); 2. (x, y) → (x + y, y); 3. (x, y) → (y, −x); 4. (x, y) → (x, −y). For how many of the rules is the new figure congruent to figure A?',
      a: '3',
      steps: [
        'Translations, reflections and rotations keep the size and shape. Dilations and stretches do not.',
        'Rule 1: congruent.',
        'Rule 2: not congruent.',
        'Rule 3: congruent.',
        'Rule 4: congruent.',
        '3 of the four rules give a congruent figure.',
        'Answer: 3',
      ],
    },
    {
      q: 'Figure A is changed by four rules: 1. (x, y) → (x, −y); 2. (x, y) → (−y, x); 3. (x, y) → (−x, y − 8); 4. (x, y) → (3x, 3y). For how many of the rules is the new figure congruent to figure A?',
      a: '3',
      steps: [
        'Translations, reflections and rotations keep the size and shape. Dilations and stretches do not.',
        'Rule 1: congruent.',
        'Rule 2: congruent.',
        'Rule 3: congruent.',
        'Rule 4: not congruent.',
        '3 of the four rules give a congruent figure.',
        'Answer: 3',
      ],
    },
  ],
  circles: [
    {
      q: 'In circle O, an inscribed angle measures 35°. What is the measure of the arc it intercepts?',
      a: '70',
      steps: ['The intercepted arc is twice the inscribed angle.', '2 × 35 = 70.', 'Answer: 70'],
      fig: {
        kind: 'circle',
        p: {
          O: [0, 0],
          A: [-0.5735764363510464, -0.8191520442889916],
          B: [0.573576436351046, -0.8191520442889918],
          C: [6.123233995736766e-17, 1],
        },
        segs: [
          {
            from: 'O',
            to: 'A',
          },
          {
            from: 'O',
            to: 'B',
          },
          {
            from: 'C',
            to: 'A',
          },
          {
            from: 'C',
            to: 'B',
          },
        ],
        t: [
          [0, 0.72, '35°'],
          [0, -1.18, '?'],
        ],
      },
    },
    {
      q: 'A central angle and an inscribed angle intercept the same arc. The central angle measures 26°. What does the inscribed angle measure?',
      a: '13',
      steps: [
        'The central angle equals the arc, and the inscribed angle is half the arc.',
        '26 ÷ 2 = 13.',
        'Answer: 13',
      ],
      fig: {
        kind: 'circle',
        p: {
          O: [0, 0],
          A: [-0.22495105434386525, -0.9743700647852351],
          B: [0.22495105434386492, -0.9743700647852352],
          C: [6.123233995736766e-17, 1],
        },
        segs: [
          {
            from: 'O',
            to: 'A',
          },
          {
            from: 'O',
            to: 'B',
          },
          {
            from: 'C',
            to: 'A',
          },
          {
            from: 'C',
            to: 'B',
          },
        ],
        t: [
          [0, -0.4, '26°'],
          [0, 0.72, '?'],
        ],
      },
    },
    {
      q: 'In circle O, an inscribed angle measures 37°. What is the measure of the arc it intercepts?',
      a: '74',
      steps: ['The intercepted arc is twice the inscribed angle.', '2 × 37 = 74.', 'Answer: 74'],
      fig: {
        kind: 'circle',
        p: {
          O: [0, 0],
          A: [-0.6018150231520483, -0.7986355100472928],
          B: [0.6018150231520479, -0.798635510047293],
          C: [6.123233995736766e-17, 1],
        },
        segs: [
          {
            from: 'O',
            to: 'A',
          },
          {
            from: 'O',
            to: 'B',
          },
          {
            from: 'C',
            to: 'A',
          },
          {
            from: 'C',
            to: 'B',
          },
        ],
        t: [
          [0, 0.72, '37°'],
          [0, -1.18, '?'],
        ],
      },
    },
    {
      q: 'In circle O, an arc measures 54°. What is the measure of an inscribed angle that intercepts this arc?',
      a: '27',
      steps: [
        'An inscribed angle is half the measure of its intercepted arc.',
        '54 ÷ 2 = 27.',
        'Answer: 27',
      ],
      fig: {
        kind: 'circle',
        p: {
          O: [0, 0],
          A: [-0.4539904997395469, -0.8910065241883678],
          B: [0.45399049973954664, -0.891006524188368],
          C: [6.123233995736766e-17, 1],
        },
        segs: [
          {
            from: 'O',
            to: 'A',
          },
          {
            from: 'O',
            to: 'B',
          },
          {
            from: 'C',
            to: 'A',
          },
          {
            from: 'C',
            to: 'B',
          },
        ],
        t: [
          [0, -1.18, '54°'],
          [0, 0.72, '?'],
        ],
      },
    },
    {
      q: 'A central angle and an inscribed angle intercept the same arc. The inscribed angle measures 31°. What does the central angle measure?',
      a: '62',
      steps: [
        'The inscribed angle is half of the central angle, so the central angle is double.',
        '2 × 31 = 62.',
        'Answer: 62',
      ],
      fig: {
        kind: 'circle',
        p: {
          O: [0, 0],
          A: [-0.5150380749100545, -0.8571673007021121],
          B: [0.5150380749100542, -0.8571673007021123],
          C: [6.123233995736766e-17, 1],
        },
        segs: [
          {
            from: 'O',
            to: 'A',
          },
          {
            from: 'O',
            to: 'B',
          },
          {
            from: 'C',
            to: 'A',
          },
          {
            from: 'C',
            to: 'B',
          },
        ],
        t: [
          [0, 0.72, '31°'],
          [0, -0.4, '?'],
        ],
      },
    },
    {
      q: 'A central angle and an inscribed angle intercept the same arc. The inscribed angle measures 15°. What does the central angle measure?',
      a: '30',
      steps: [
        'The inscribed angle is half of the central angle, so the central angle is double.',
        '2 × 15 = 30.',
        'Answer: 30',
      ],
      fig: {
        kind: 'circle',
        p: {
          O: [0, 0],
          A: [-0.25881904510252063, -0.9659258262890683],
          B: [0.25881904510252113, -0.9659258262890682],
          C: [6.123233995736766e-17, 1],
        },
        segs: [
          {
            from: 'O',
            to: 'A',
          },
          {
            from: 'O',
            to: 'B',
          },
          {
            from: 'C',
            to: 'A',
          },
          {
            from: 'C',
            to: 'B',
          },
        ],
        t: [
          [0, 0.72, '15°'],
          [0, -0.4, '?'],
        ],
      },
    },
    {
      q: 'In circle O, a central angle measures 106°. What is the measure of its intercepted arc?',
      a: '106',
      steps: [
        'The measure of a central angle equals the measure of its arc.',
        'The arc measures 106°.',
        'Answer: 106',
      ],
      fig: {
        kind: 'circle',
        p: {
          O: [0, 0],
          A: [-0.798635510047293, -0.601815023152048],
          B: [0.7986355100472928, -0.6018150231520483],
          C: [6.123233995736766e-17, 1],
        },
        segs: [
          {
            from: 'O',
            to: 'A',
          },
          {
            from: 'O',
            to: 'B',
          },
          {
            from: 'C',
            to: 'A',
          },
          {
            from: 'C',
            to: 'B',
          },
        ],
        t: [
          [0, -0.4, '106°'],
          [0, -1.18, '?'],
        ],
      },
    },
    {
      q: 'A central angle and an inscribed angle intercept the same arc. The inscribed angle measures 20°. What does the central angle measure?',
      a: '40',
      steps: [
        'The inscribed angle is half of the central angle, so the central angle is double.',
        '2 × 20 = 40.',
        'Answer: 40',
      ],
      fig: {
        kind: 'circle',
        p: {
          O: [0, 0],
          A: [-0.3420201433256694, -0.9396926207859082],
          B: [0.34202014332566816, -0.9396926207859085],
          C: [6.123233995736766e-17, 1],
        },
        segs: [
          {
            from: 'O',
            to: 'A',
          },
          {
            from: 'O',
            to: 'B',
          },
          {
            from: 'C',
            to: 'A',
          },
          {
            from: 'C',
            to: 'B',
          },
        ],
        t: [
          [0, 0.72, '20°'],
          [0, -0.4, '?'],
        ],
      },
    },
    {
      q: 'In circle O, a central angle measures 40°. What is the measure of its intercepted arc?',
      a: '40',
      steps: [
        'The measure of a central angle equals the measure of its arc.',
        'The arc measures 40°.',
        'Answer: 40',
      ],
      fig: {
        kind: 'circle',
        p: {
          O: [0, 0],
          A: [-0.3420201433256694, -0.9396926207859082],
          B: [0.34202014332566816, -0.9396926207859085],
          C: [6.123233995736766e-17, 1],
        },
        segs: [
          {
            from: 'O',
            to: 'A',
          },
          {
            from: 'O',
            to: 'B',
          },
          {
            from: 'C',
            to: 'A',
          },
          {
            from: 'C',
            to: 'B',
          },
        ],
        t: [
          [0, -0.4, '40°'],
          [0, -1.18, '?'],
        ],
      },
    },
    {
      q: 'A central angle and an inscribed angle intercept the same arc. The central angle measures 144°. What does the inscribed angle measure?',
      a: '72',
      steps: [
        'The central angle equals the arc, and the inscribed angle is half the arc.',
        '144 ÷ 2 = 72.',
        'Answer: 72',
      ],
      fig: {
        kind: 'circle',
        p: {
          O: [0, 0],
          A: [-0.9510565162951535, -0.30901699437494773],
          B: [0.9510565162951535, -0.3090169943749476],
          C: [6.123233995736766e-17, 1],
        },
        segs: [
          {
            from: 'O',
            to: 'A',
          },
          {
            from: 'O',
            to: 'B',
          },
          {
            from: 'C',
            to: 'A',
          },
          {
            from: 'C',
            to: 'B',
          },
        ],
        t: [
          [0, -0.4, '144°'],
          [0, 0.72, '?'],
        ],
      },
    },
    {
      q: 'In circle O, an inscribed angle measures 18°. What is the measure of the arc it intercepts?',
      a: '36',
      steps: ['The intercepted arc is twice the inscribed angle.', '2 × 18 = 36.', 'Answer: 36'],
      fig: {
        kind: 'circle',
        p: {
          O: [0, 0],
          A: [-0.30901699437494756, -0.9510565162951535],
          B: [0.30901699437494723, -0.9510565162951536],
          C: [6.123233995736766e-17, 1],
        },
        segs: [
          {
            from: 'O',
            to: 'A',
          },
          {
            from: 'O',
            to: 'B',
          },
          {
            from: 'C',
            to: 'A',
          },
          {
            from: 'C',
            to: 'B',
          },
        ],
        t: [
          [0, 0.72, '18°'],
          [0, -1.18, '?'],
        ],
      },
    },
    {
      q: 'In circle O, a central angle measures 30°. What is the measure of its intercepted arc?',
      a: '30',
      steps: [
        'The measure of a central angle equals the measure of its arc.',
        'The arc measures 30°.',
        'Answer: 30',
      ],
      fig: {
        kind: 'circle',
        p: {
          O: [0, 0],
          A: [-0.25881904510252063, -0.9659258262890683],
          B: [0.25881904510252113, -0.9659258262890682],
          C: [6.123233995736766e-17, 1],
        },
        segs: [
          {
            from: 'O',
            to: 'A',
          },
          {
            from: 'O',
            to: 'B',
          },
          {
            from: 'C',
            to: 'A',
          },
          {
            from: 'C',
            to: 'B',
          },
        ],
        t: [
          [0, -0.4, '30°'],
          [0, -1.18, '?'],
        ],
      },
    },
    {
      q: 'In circle O, an inscribed angle measures 25°. What is the measure of the arc it intercepts?',
      a: '50',
      steps: ['The intercepted arc is twice the inscribed angle.', '2 × 25 = 50.', 'Answer: 50'],
      fig: {
        kind: 'circle',
        p: {
          O: [0, 0],
          A: [-0.42261826174069994, -0.9063077870366497],
          B: [0.4226182617406996, -0.9063077870366498],
          C: [6.123233995736766e-17, 1],
        },
        segs: [
          {
            from: 'O',
            to: 'A',
          },
          {
            from: 'O',
            to: 'B',
          },
          {
            from: 'C',
            to: 'A',
          },
          {
            from: 'C',
            to: 'B',
          },
        ],
        t: [
          [0, 0.72, '25°'],
          [0, -1.18, '?'],
        ],
      },
    },
    {
      q: 'In circle O, an inscribed angle measures 23°. What is the measure of the arc it intercepts?',
      a: '46',
      steps: ['The intercepted arc is twice the inscribed angle.', '2 × 23 = 46.', 'Answer: 46'],
      fig: {
        kind: 'circle',
        p: {
          O: [0, 0],
          A: [-0.3907311284892738, -0.9205048534524403],
          B: [0.3907311284892735, -0.9205048534524405],
          C: [6.123233995736766e-17, 1],
        },
        segs: [
          {
            from: 'O',
            to: 'A',
          },
          {
            from: 'O',
            to: 'B',
          },
          {
            from: 'C',
            to: 'A',
          },
          {
            from: 'C',
            to: 'B',
          },
        ],
        t: [
          [0, 0.72, '23°'],
          [0, -1.18, '?'],
        ],
      },
    },
    {
      q: 'A central angle and an inscribed angle intercept the same arc. The central angle measures 104°. What does the inscribed angle measure?',
      a: '52',
      steps: [
        'The central angle equals the arc, and the inscribed angle is half the arc.',
        '104 ÷ 2 = 52.',
        'Answer: 52',
      ],
      fig: {
        kind: 'circle',
        p: {
          O: [0, 0],
          A: [-0.7880107536067222, -0.6156614753256578],
          B: [0.7880107536067216, -0.6156614753256588],
          C: [6.123233995736766e-17, 1],
        },
        segs: [
          {
            from: 'O',
            to: 'A',
          },
          {
            from: 'O',
            to: 'B',
          },
          {
            from: 'C',
            to: 'A',
          },
          {
            from: 'C',
            to: 'B',
          },
        ],
        t: [
          [0, -0.4, '104°'],
          [0, 0.72, '?'],
        ],
      },
    },
    {
      q: 'A central angle and an inscribed angle intercept the same arc. The central angle measures 66°. What does the inscribed angle measure?',
      a: '33',
      steps: [
        'The central angle equals the arc, and the inscribed angle is half the arc.',
        '66 ÷ 2 = 33.',
        'Answer: 33',
      ],
      fig: {
        kind: 'circle',
        p: {
          O: [0, 0],
          A: [-0.544639035015027, -0.838670567945424],
          B: [0.5446390350150266, -0.8386705679454243],
          C: [6.123233995736766e-17, 1],
        },
        segs: [
          {
            from: 'O',
            to: 'A',
          },
          {
            from: 'O',
            to: 'B',
          },
          {
            from: 'C',
            to: 'A',
          },
          {
            from: 'C',
            to: 'B',
          },
        ],
        t: [
          [0, -0.4, '66°'],
          [0, 0.72, '?'],
        ],
      },
    },
    {
      q: 'A central angle measures (3x + 4)° and an inscribed angle that intercepts the same arc measures (x + 6)°. What is x?',
      a: '8',
      steps: [
        'The central angle is twice the inscribed angle.',
        '3x + 4 = 2(x + 6) = 2x + 12.',
        '1x = 8, so x = 8.',
        'Answer: 8',
      ],
    },
    {
      q: 'A central angle measures (6x + 18)° and an inscribed angle that intercepts the same arc measures (2x + 31)°. What is x?',
      a: '22',
      steps: [
        'The central angle is twice the inscribed angle.',
        '6x + 18 = 2(2x + 31) = 4x + 62.',
        '2x = 44, so x = 22.',
        'Answer: 22',
      ],
    },
    {
      q: 'A central angle measures (3x − 5)° and an inscribed angle that intercepts the same arc measures (2x − 10)°. What is x?',
      a: '15',
      steps: [
        'The central angle is twice the inscribed angle.',
        '3x − 5 = 2(2x − 10) = 4x − 20.',
        '−1x = −15, so x = 15.',
        'Answer: 15',
      ],
    },
    {
      q: 'A central angle measures (2x + 16)° and an inscribed angle that intercepts the same arc measures (2x − 2)°. What is x?',
      a: '10',
      steps: [
        'The central angle is twice the inscribed angle.',
        '2x + 16 = 2(2x − 2) = 4x − 4.',
        '−2x = −20, so x = 10.',
        'Answer: 10',
      ],
    },
    {
      q: 'A central angle measures (5x + 6)° and an inscribed angle that intercepts the same arc measures (5x − 12)°. What is x?',
      a: '6',
      steps: [
        'The central angle is twice the inscribed angle.',
        '5x + 6 = 2(5x − 12) = 10x − 24.',
        '−5x = −30, so x = 6.',
        'Answer: 6',
      ],
    },
    {
      q: 'A central angle measures (5x − 9)° and an inscribed angle that intercepts the same arc measures (3x − 11)°. What is x?',
      a: '13',
      steps: [
        'The central angle is twice the inscribed angle.',
        '5x − 9 = 2(3x − 11) = 6x − 22.',
        '−1x = −13, so x = 13.',
        'Answer: 13',
      ],
    },
    {
      q: 'Triangle ABC is inscribed in a circle and AB is a diameter. What is the measure of angle C?',
      a: '90',
      steps: [
        'An angle inscribed in a semicircle intercepts a 180° arc, so it measures half: 90°.',
        'Answer: 90',
      ],
    },
    {
      q: 'Triangle ABC is inscribed in a circle and AB is a diameter. Angle A measures 28°. What is the measure of angle B?',
      a: '62',
      steps: [
        'Angle C is inscribed in a semicircle, so it is 90°.',
        'The angles of a triangle add up to 180°: B = 180° − 90° − 28° = 62°.',
        'Answer: 62',
      ],
    },
    {
      q: 'Triangle ABC is inscribed in a circle and AB is a diameter. Angle A measures 36°. What is the measure of angle B?',
      a: '54',
      steps: [
        'Angle C is inscribed in a semicircle, so it is 90°.',
        'The angles of a triangle add up to 180°: B = 180° − 90° − 36° = 54°.',
        'Answer: 54',
      ],
    },
    {
      q: 'Triangle ABC is inscribed in a circle and AB is a diameter. Angle A measures 27°. What is the measure of arc BC?',
      a: '54',
      steps: [
        'Angle A is an inscribed angle that intercepts arc BC, so arc BC is twice angle A.',
        '2 × 27 = 54.',
        'Answer: 54',
      ],
    },
    {
      q: 'Triangle ABC is inscribed in a circle and AB is a diameter. Angle A measures 23°. What is the measure of arc BC?',
      a: '46',
      steps: [
        'Angle A is an inscribed angle that intercepts arc BC, so arc BC is twice angle A.',
        '2 × 23 = 46.',
        'Answer: 46',
      ],
    },
    {
      q: 'Triangle ABC is inscribed in a circle and AB is a diameter. Angle A measures 55°. What is the measure of angle B?',
      a: '35',
      steps: [
        'Angle C is inscribed in a semicircle, so it is 90°.',
        'The angles of a triangle add up to 180°: B = 180° − 90° − 55° = 35°.',
        'Answer: 35',
      ],
    },
    {
      q: 'Quadrilateral ABCD is inscribed in a circle and angle B measures 83°. What is the measure of angle D?',
      a: '97',
      steps: [
        'Opposite angles of an inscribed quadrilateral are supplementary.',
        'B and D are opposite, so the angle is 180° − 83° = 97°.',
        'Answer: 97',
      ],
    },
    {
      q: 'Quadrilateral ABCD is inscribed in a circle and angle D measures 95°. What is the measure of angle B?',
      a: '85',
      steps: [
        'Opposite angles of an inscribed quadrilateral are supplementary.',
        'D and B are opposite, so the angle is 180° − 95° = 85°.',
        'Answer: 85',
      ],
    },
    {
      q: 'Quadrilateral ABCD is inscribed in a circle and angle A measures 79°. What is the measure of angle C?',
      a: '101',
      steps: [
        'Opposite angles of an inscribed quadrilateral are supplementary.',
        'A and C are opposite, so the angle is 180° − 79° = 101°.',
        'Answer: 101',
      ],
    },
    {
      q: 'Quadrilateral ABCD is inscribed in a circle and angle A measures 109°. What is the measure of angle C?',
      a: '71',
      steps: [
        'Opposite angles of an inscribed quadrilateral are supplementary.',
        'A and C are opposite, so the angle is 180° − 109° = 71°.',
        'Answer: 71',
      ],
    },
    {
      q: 'Quadrilateral ABCD is inscribed in a circle and angle A measures 102°. What is the measure of angle C?',
      a: '78',
      steps: [
        'Opposite angles of an inscribed quadrilateral are supplementary.',
        'A and C are opposite, so the angle is 180° − 102° = 78°.',
        'Answer: 78',
      ],
    },
    {
      q: 'Quadrilateral ABCD is inscribed in a circle and angle A measures 64°. What is the measure of angle C?',
      a: '116',
      steps: [
        'Opposite angles of an inscribed quadrilateral are supplementary.',
        'A and C are opposite, so the angle is 180° − 64° = 116°.',
        'Answer: 116',
      ],
    },
    {
      q: 'Points A, B and C lie on a circle. The measure of angle ABC is (2x + 4)° and the measure of arc AC is (3x + 38)°. What is the measure of arc AC, in degrees?',
      a: '128',
      steps: [
        'Angle ABC is an inscribed angle, so it is half of its arc.',
        '2x + 4 = (3x + 38) ÷ 2. Multiply both sides by 2: 4x + 8 = 3x + 38.',
        '1x = 30, so x = 30.',
        'Arc AC = 3(30) + 38 = 128°.',
        'Answer: 128',
      ],
    },
    {
      q: 'Points A, B and C lie on a circle. The measure of angle ABC is (6x + 5)° and the measure of arc AC is (7x + 60)°. What is the measure of angle ABC, in degrees?',
      a: '65',
      steps: [
        'Angle ABC is an inscribed angle, so it is half of its arc.',
        '6x + 5 = (7x + 60) ÷ 2. Multiply both sides by 2: 12x + 10 = 7x + 60.',
        '5x = 50, so x = 10.',
        'Angle ABC = 6(10) + 5 = 65°.',
        'Answer: 65',
      ],
    },
    {
      q: 'Points A, B and C lie on a circle. The measure of angle ABC is (2x − 11)° and the measure of arc AC is (5x − 47)°. What is the measure of angle ABC, in degrees?',
      a: '39',
      steps: [
        'Angle ABC is an inscribed angle, so it is half of its arc.',
        '2x − 11 = (5x − 47) ÷ 2. Multiply both sides by 2: 4x − 22 = 5x − 47.',
        '−1x = −25, so x = 25.',
        'Angle ABC = 2(25) + −11 = 39°.',
        'Answer: 39',
      ],
    },
    {
      q: 'Points A, B and C lie on a circle. The measure of angle ABC is (2x + 2)° and the measure of arc AC is (2x + 50)°. What is the measure of angle ABC, in degrees?',
      a: '48',
      steps: [
        'Angle ABC is an inscribed angle, so it is half of its arc.',
        '2x + 2 = (2x + 50) ÷ 2. Multiply both sides by 2: 4x + 4 = 2x + 50.',
        '2x = 46, so x = 23.',
        'Angle ABC = 2(23) + 2 = 48°.',
        'Answer: 48',
      ],
    },
    {
      q: 'Points A, B and C lie on a circle. The measure of angle ABC is (3x + 6)° and the measure of arc AC is (4x + 36)°. What is the measure of arc AC, in degrees?',
      a: '84',
      steps: [
        'Angle ABC is an inscribed angle, so it is half of its arc.',
        '3x + 6 = (4x + 36) ÷ 2. Multiply both sides by 2: 6x + 12 = 4x + 36.',
        '2x = 24, so x = 12.',
        'Arc AC = 4(12) + 36 = 84°.',
        'Answer: 84',
      ],
    },
    {
      q: 'Points A, B and C lie on a circle. The measure of angle ABC is (2x + 8)° and the measure of arc AC is (5x − 13)°. What is the measure of arc AC, in degrees?',
      a: '132',
      steps: [
        'Angle ABC is an inscribed angle, so it is half of its arc.',
        '2x + 8 = (5x − 13) ÷ 2. Multiply both sides by 2: 4x + 16 = 5x − 13.',
        '−1x = −29, so x = 29.',
        'Arc AC = 5(29) + −13 = 132°.',
        'Answer: 132',
      ],
    },
    {
      q: 'Two inscribed angles intercept the same arc. They measure (2x + 5)° and (x + 18)°. What is the measure of each angle?',
      a: '31',
      steps: [
        'Inscribed angles that intercept the same arc are congruent.',
        '2x + 5 = x + 18, so x = 13.',
        'Each angle is 2(13) + 5 = 31°.',
        'Answer: 31',
      ],
    },
    {
      q: 'Two inscribed angles intercept the same arc. They measure (2x + 13)° and (3x + 1)°. What is the measure of each angle?',
      a: '37',
      steps: [
        'Inscribed angles that intercept the same arc are congruent.',
        '2x + 13 = 3x + 1, so x = 12.',
        'Each angle is 2(12) + 13 = 37°.',
        'Answer: 37',
      ],
    },
    {
      q: 'Two inscribed angles intercept the same arc. They measure (6x + 5)° and (5x + 23)°. What is the measure of each angle?',
      a: '113',
      steps: [
        'Inscribed angles that intercept the same arc are congruent.',
        '6x + 5 = 5x + 23, so x = 18.',
        'Each angle is 6(18) + 5 = 113°.',
        'Answer: 113',
      ],
    },
    {
      q: 'Two inscribed angles intercept the same arc. They measure (5x + 15)° and (6x + 3)°. What is the measure of each angle?',
      a: '75',
      steps: [
        'Inscribed angles that intercept the same arc are congruent.',
        '5x + 15 = 6x + 3, so x = 12.',
        'Each angle is 5(12) + 15 = 75°.',
        'Answer: 75',
      ],
    },
    {
      q: 'Two inscribed angles intercept the same arc. They measure (2x + 19)° and (3x − 6)°. What is the measure of each angle?',
      a: '69',
      steps: [
        'Inscribed angles that intercept the same arc are congruent.',
        '2x + 19 = 3x − 6, so x = 25.',
        'Each angle is 2(25) + 19 = 69°.',
        'Answer: 69',
      ],
    },
    {
      q: 'An arc has a central angle of 150° in a circle with radius 3. Its length is kπ. What is k? Give a fraction or whole number.',
      a: '5/2',
      form: 'fraction',
      steps: [
        'Arc length = 150/360 × 2π × 3 = (150 × 3 ÷ 180)π.',
        '450/180 = 5/2, so k = 5/2.',
        'Answer: 5/2',
      ],
    },
    {
      q: 'An arc has a central angle of 180° in a circle with radius 8. Its length is kπ. What is k? Give a fraction or whole number.',
      a: '8',
      steps: [
        'Arc length = 180/360 × 2π × 8 = (180 × 8 ÷ 180)π.',
        '1440/180 = 8, so k = 8.',
        'Answer: 8',
      ],
    },
    {
      q: 'An arc has a central angle of 100° in a circle with radius 9. Its length is kπ. What is k? Give a fraction or whole number.',
      a: '5',
      steps: [
        'Arc length = 100/360 × 2π × 9 = (100 × 9 ÷ 180)π.',
        '900/180 = 5, so k = 5.',
        'Answer: 5',
      ],
    },
    {
      q: 'An arc has a central angle of 120° in a circle with radius 4. Its length is kπ. What is k? Give a fraction or whole number.',
      a: '8/3',
      form: 'fraction',
      steps: [
        'Arc length = 120/360 × 2π × 4 = (120 × 4 ÷ 180)π.',
        '480/180 = 8/3, so k = 8/3.',
        'Answer: 8/3',
      ],
    },
    {
      q: 'An arc has a central angle of 80° in a circle with radius 5. Its length is kπ. What is k? Give a fraction or whole number.',
      a: '20/9',
      form: 'fraction',
      steps: [
        'Arc length = 80/360 × 2π × 5 = (80 × 5 ÷ 180)π.',
        '400/180 = 20/9, so k = 20/9.',
        'Answer: 20/9',
      ],
    },
  ],
  coordinates: [
    {
      q: 'What is the y-coordinate of the midpoint of the segment with endpoints (3, 0) and (−5, 2)?',
      a: '1',
      steps: [
        'The midpoint formula averages the coordinates: add them and divide by 2.',
        '(0 + 2) ÷ 2 = 1.',
        'Answer: 1',
      ],
      fig: {
        kind: 'grid',
        x: [-6, 4],
        y: [-1, 3],
        pts: [
          {
            at: [3, 0],
            label: '(3, 0)',
          },
          {
            at: [-5, 2],
            label: '(−5, 2)',
          },
        ],
        lines: [
          {
            pts: [
              [3, 0],
              [-5, 2],
            ],
          },
        ],
      },
    },
    {
      q: 'What is the y-coordinate of the midpoint of the segment with endpoints (−5, 6) and (−2, 10)?',
      a: '8',
      steps: [
        'The midpoint formula averages the coordinates: add them and divide by 2.',
        '(6 + 10) ÷ 2 = 8.',
        'Answer: 8',
      ],
      fig: {
        kind: 'grid',
        x: [-6, 1],
        y: [-1, 11],
        pts: [
          {
            at: [-5, 6],
            label: '(−5, 6)',
          },
          {
            at: [-2, 10],
            label: '(−2, 10)',
          },
        ],
        lines: [
          {
            pts: [
              [-5, 6],
              [-2, 10],
            ],
          },
        ],
      },
    },
    {
      q: 'What is the y-coordinate of the midpoint of the segment with endpoints (7, 7) and (2, −7)?',
      a: '0',
      steps: [
        'The midpoint formula averages the coordinates: add them and divide by 2.',
        '(7 + −7) ÷ 2 = 0.',
        'Answer: 0',
      ],
      fig: {
        kind: 'grid',
        x: [-1, 8],
        y: [-8, 8],
        pts: [
          {
            at: [7, 7],
            label: '(7, 7)',
          },
          {
            at: [2, -7],
            label: '(2, −7)',
          },
        ],
        lines: [
          {
            pts: [
              [7, 7],
              [2, -7],
            ],
          },
        ],
      },
    },
    {
      q: 'What is the x-coordinate of the midpoint of the segment with endpoints (3, 8) and (9, −3)?',
      a: '6',
      steps: [
        'The midpoint formula averages the coordinates: add them and divide by 2.',
        '(3 + 9) ÷ 2 = 6.',
        'Answer: 6',
      ],
      fig: {
        kind: 'grid',
        x: [-1, 10],
        y: [-4, 9],
        pts: [
          {
            at: [3, 8],
            label: '(3, 8)',
          },
          {
            at: [9, -3],
            label: '(9, −3)',
          },
        ],
        lines: [
          {
            pts: [
              [3, 8],
              [9, -3],
            ],
          },
        ],
      },
    },
    {
      q: 'What is the y-coordinate of the midpoint of the segment with endpoints (6, −7) and (6, 7)?',
      a: '0',
      steps: [
        'The midpoint formula averages the coordinates: add them and divide by 2.',
        '(−7 + 7) ÷ 2 = 0.',
        'Answer: 0',
      ],
      fig: {
        kind: 'grid',
        x: [-1, 7],
        y: [-8, 8],
        pts: [
          {
            at: [6, -7],
            label: '(6, −7)',
          },
          {
            at: [6, 7],
            label: '(6, 7)',
          },
        ],
        lines: [
          {
            pts: [
              [6, -7],
              [6, 7],
            ],
          },
        ],
      },
    },
    {
      q: 'What is the y-coordinate of the midpoint of the segment with endpoints (−3, −2) and (1, 0)?',
      a: '-1',
      steps: [
        'The midpoint formula averages the coordinates: add them and divide by 2.',
        '(−2 + 0) ÷ 2 = −1.',
        'Answer: −1',
      ],
      fig: {
        kind: 'grid',
        x: [-4, 2],
        y: [-3, 1],
        pts: [
          {
            at: [-3, -2],
            label: '(−3, −2)',
          },
          {
            at: [1, 0],
            label: '(1, 0)',
          },
        ],
        lines: [
          {
            pts: [
              [-3, -2],
              [1, 0],
            ],
          },
        ],
      },
    },
    {
      q: 'What is the slope of the line through (0, 6) and (−7, 7)? Give a fraction or whole number.',
      a: '-1/7',
      form: 'fraction',
      steps: [
        'slope = change in y ÷ change in x = (7 − 6) ÷ (−7 − 0).',
        '= 1/−7 = −1/7.',
        'Answer: −1/7',
      ],
    },
    {
      q: 'What is the slope of the line through (4, 3) and (−4, 2)? Give a fraction or whole number.',
      a: '1/8',
      form: 'fraction',
      steps: [
        'slope = change in y ÷ change in x = (2 − 3) ÷ (−4 − 4).',
        '= −1/−8 = 1/8.',
        'Answer: 1/8',
      ],
    },
    {
      q: 'What is the slope of the line through (−1, 3) and (−8, −7)? Give a fraction or whole number.',
      a: '10/7',
      form: 'fraction',
      steps: [
        'slope = change in y ÷ change in x = (−7 − 3) ÷ (−8 − −1).',
        '= −10/−7 = 10/7.',
        'Answer: 10/7',
      ],
    },
    {
      q: 'What is the slope of the line through (−3, 0) and (−8, 6)? Give a fraction or whole number.',
      a: '-6/5',
      form: 'fraction',
      steps: [
        'slope = change in y ÷ change in x = (6 − 0) ÷ (−8 − −3).',
        '= 6/−5 = −6/5.',
        'Answer: −6/5',
      ],
    },
    {
      q: 'What is the slope of the line through (−5, 5) and (−7, −5)? Give a fraction or whole number.',
      a: '5',
      steps: [
        'slope = change in y ÷ change in x = (−5 − 5) ÷ (−7 − −5).',
        '= −10/−2 = 5.',
        'Answer: 5',
      ],
    },
    {
      q: 'How far apart are the points (3, −7) and (−21, 0)?',
      a: '25',
      steps: [
        'The horizontal change is 24 and the vertical change is 7.',
        'Distance = √(24² + 7²) = √625 = 25.',
        'Answer: 25',
      ],
      fig: {
        kind: 'grid',
        x: [-22, 4],
        y: [-8, 1],
        pts: [
          {
            at: [3, -7],
            label: '(3, −7)',
          },
          {
            at: [-21, 0],
            label: '(−21, 0)',
          },
        ],
        lines: [
          {
            pts: [
              [3, -7],
              [-21, 0],
            ],
          },
        ],
      },
    },
    {
      q: 'How far apart are the points (−8, −2) and (−23, −38)?',
      a: '39',
      steps: [
        'The horizontal change is 15 and the vertical change is 36.',
        'Distance = √(15² + 36²) = √1521 = 39.',
        'Answer: 39',
      ],
      fig: {
        kind: 'grid',
        x: [-24, 1],
        y: [-39, 1],
        pts: [
          {
            at: [-8, -2],
            label: '(−8, −2)',
          },
          {
            at: [-23, -38],
            label: '(−23, −38)',
          },
        ],
        lines: [
          {
            pts: [
              [-8, -2],
              [-23, -38],
            ],
          },
        ],
      },
    },
    {
      q: 'How far apart are the points (−2, −2) and (−65, −18)?',
      a: '65',
      steps: [
        'The horizontal change is 63 and the vertical change is 16.',
        'Distance = √(63² + 16²) = √4225 = 65.',
        'Answer: 65',
      ],
      fig: {
        kind: 'grid',
        x: [-66, 1],
        y: [-19, 1],
        pts: [
          {
            at: [-2, -2],
            label: '(−2, −2)',
          },
          {
            at: [-65, -18],
            label: '(−65, −18)',
          },
        ],
        lines: [
          {
            pts: [
              [-2, -2],
              [-65, -18],
            ],
          },
        ],
      },
    },
    {
      q: 'How far apart are the points (−4, 2) and (24, 98)?',
      a: '100',
      steps: [
        'The horizontal change is 28 and the vertical change is 96.',
        'Distance = √(28² + 96²) = √10000 = 100.',
        'Answer: 100',
      ],
      fig: {
        kind: 'grid',
        x: [-5, 25],
        y: [-1, 99],
        pts: [
          {
            at: [-4, 2],
            label: '(−4, 2)',
          },
          {
            at: [24, 98],
            label: '(24, 98)',
          },
        ],
        lines: [
          {
            pts: [
              [-4, 2],
              [24, 98],
            ],
          },
        ],
      },
    },
    {
      q: 'How far apart are the points (−2, −5) and (−62, 20)?',
      a: '65',
      steps: [
        'The horizontal change is 60 and the vertical change is 25.',
        'Distance = √(60² + 25²) = √4225 = 65.',
        'Answer: 65',
      ],
      fig: {
        kind: 'grid',
        x: [-63, 1],
        y: [-6, 21],
        pts: [
          {
            at: [-2, -5],
            label: '(−2, −5)',
          },
          {
            at: [-62, 20],
            label: '(−62, 20)',
          },
        ],
        lines: [
          {
            pts: [
              [-2, -5],
              [-62, 20],
            ],
          },
        ],
      },
    },
    {
      q: 'A line segment has an endpoint at (8, 8) and a midpoint at (2, −5). What is the y-coordinate of the other endpoint?',
      a: '-18',
      steps: [
        'Midpoint y: (8 + y) ÷ 2 = −5.',
        'Multiply both sides by 2: 8 + y = −10.',
        'y = −10 − 8 = −18.',
        'Answer: −18',
      ],
      fig: {
        kind: 'grid',
        x: [-5, 9],
        y: [-19, 9],
        pts: [
          {
            at: [8, 8],
            label: '(8, 8)',
          },
          {
            at: [2, -5],
            label: 'M (2, −5)',
          },
          {
            at: [-4, -18],
            label: '?',
          },
        ],
        lines: [
          {
            pts: [
              [8, 8],
              [2, -5],
              [-4, -18],
            ],
          },
        ],
      },
    },
    {
      q: 'A line segment has an endpoint at (0, 0) and a midpoint at (−2, 9). What is the y-coordinate of the other endpoint?',
      a: '18',
      steps: [
        'Midpoint y: (0 + y) ÷ 2 = 9.',
        'Multiply both sides by 2: 0 + y = 18.',
        'y = 18 − 0 = 18.',
        'Answer: 18',
      ],
      fig: {
        kind: 'grid',
        x: [-5, 1],
        y: [-1, 19],
        pts: [
          {
            at: [0, 0],
            label: '(0, 0)',
          },
          {
            at: [-2, 9],
            label: 'M (−2, 9)',
          },
          {
            at: [-4, 18],
            label: '?',
          },
        ],
        lines: [
          {
            pts: [
              [0, 0],
              [-2, 9],
              [-4, 18],
            ],
          },
        ],
      },
    },
    {
      q: 'A line segment has an endpoint at (3, −4) and a midpoint at (1, 8). What is the x-coordinate of the other endpoint?',
      a: '-1',
      steps: [
        'Midpoint x: (3 + x) ÷ 2 = 1.',
        'Multiply both sides by 2: 3 + x = 2.',
        'x = 2 − 3 = −1.',
        'Answer: −1',
      ],
      fig: {
        kind: 'grid',
        x: [-2, 4],
        y: [-5, 21],
        pts: [
          {
            at: [3, -4],
            label: '(3, −4)',
          },
          {
            at: [1, 8],
            label: 'M (1, 8)',
          },
          {
            at: [-1, 20],
            label: '?',
          },
        ],
        lines: [
          {
            pts: [
              [3, -4],
              [1, 8],
              [-1, 20],
            ],
          },
        ],
      },
    },
    {
      q: 'A line segment has an endpoint at (1, 1) and a midpoint at (1, −3). What is the y-coordinate of the other endpoint?',
      a: '-7',
      steps: [
        'Midpoint y: (1 + y) ÷ 2 = −3.',
        'Multiply both sides by 2: 1 + y = −6.',
        'y = −6 − 1 = −7.',
        'Answer: −7',
      ],
      fig: {
        kind: 'grid',
        x: [-1, 2],
        y: [-8, 2],
        pts: [
          {
            at: [1, 1],
            label: '(1, 1)',
          },
          {
            at: [1, -3],
            label: 'M (1, −3)',
          },
          {
            at: [1, -7],
            label: '?',
          },
        ],
        lines: [
          {
            pts: [
              [1, 1],
              [1, -3],
              [1, -7],
            ],
          },
        ],
      },
    },
    {
      q: 'A line segment has an endpoint at (−8, −1) and a midpoint at (8, 6). What is the y-coordinate of the other endpoint?',
      a: '13',
      steps: [
        'Midpoint y: (−1 + y) ÷ 2 = 6.',
        'Multiply both sides by 2: −1 + y = 12.',
        'y = 12 − −1 = 13.',
        'Answer: 13',
      ],
      fig: {
        kind: 'grid',
        x: [-9, 25],
        y: [-2, 14],
        pts: [
          {
            at: [-8, -1],
            label: '(−8, −1)',
          },
          {
            at: [8, 6],
            label: 'M (8, 6)',
          },
          {
            at: [24, 13],
            label: '?',
          },
        ],
        lines: [
          {
            pts: [
              [-8, -1],
              [8, 6],
              [24, 13],
            ],
          },
        ],
      },
    },
    {
      q: 'A line segment has an endpoint at (−8, −2) and a midpoint at (−3, −7). What is the x-coordinate of the other endpoint?',
      a: '2',
      steps: [
        'Midpoint x: (−8 + x) ÷ 2 = −3.',
        'Multiply both sides by 2: −8 + x = −6.',
        'x = −6 − −8 = 2.',
        'Answer: 2',
      ],
      fig: {
        kind: 'grid',
        x: [-9, 3],
        y: [-13, 1],
        pts: [
          {
            at: [-8, -2],
            label: '(−8, −2)',
          },
          {
            at: [-3, -7],
            label: 'M (−3, −7)',
          },
          {
            at: [2, -12],
            label: '?',
          },
        ],
        lines: [
          {
            pts: [
              [-8, -2],
              [-3, -7],
              [2, -12],
            ],
          },
        ],
      },
    },
    {
      q: 'One line has slope 3/2 and another has slope 2/3. Are the lines perpendicular? Answer 1 for yes, 0 for no.',
      a: '0',
      steps: [
        'Perpendicular lines have slopes that are negative reciprocals: the product is −1.',
        '3/2 × 2/3 = 1, which is not −1.',
        'Answer: 0',
      ],
    },
    {
      q: 'One line has slope −5/4 and another has slope −4/5. Are the lines perpendicular? Answer 1 for yes, 0 for no.',
      a: '0',
      steps: [
        'Perpendicular lines have slopes that are negative reciprocals: the product is −1.',
        '−5/4 × −4/5 = 1, which is not −1.',
        'Answer: 0',
      ],
    },
    {
      q: 'One line has slope −5/3 and another has slope 5/3. Are the lines parallel? Answer 1 for yes, 0 for no.',
      a: '0',
      steps: ['Parallel lines have equal slopes.', '−5/3 and 5/3 are not equal.', 'Answer: 0'],
    },
    {
      q: 'One line has slope 2/3 and another has slope 3/2. Are the lines perpendicular? Answer 1 for yes, 0 for no.',
      a: '0',
      steps: [
        'Perpendicular lines have slopes that are negative reciprocals: the product is −1.',
        '2/3 × 3/2 = 1, which is not −1.',
        'Answer: 0',
      ],
    },
    {
      q: 'One line has slope 2/3 and another has slope 2/3. Are the lines perpendicular? Answer 1 for yes, 0 for no.',
      a: '0',
      steps: [
        'Perpendicular lines have slopes that are negative reciprocals: the product is −1.',
        '2/3 × 2/3 = 4/9, which is not −1.',
        'Answer: 0',
      ],
    },
    {
      q: 'One line has slope 1/5 and another has slope −5. Are the lines parallel? Answer 1 for yes, 0 for no.',
      a: '0',
      steps: ['Parallel lines have equal slopes.', '1/5 and −5 are not equal.', 'Answer: 0'],
    },
    {
      q: 'A line passes through (−8, 3) and (0, 7). What is the slope of a line perpendicular to it? Give a fraction or whole number.',
      a: '-2',
      steps: ['Its slope is 4/8 = 1/2.', 'Flip it and change the sign: −2.', 'Answer: −2'],
    },
    {
      q: 'A line passes through (−4, −8) and (−8, 5). What is the slope of a line perpendicular to it? Give a fraction or whole number.',
      a: '4/13',
      form: 'fraction',
      steps: ['Its slope is 13/−4 = −13/4.', 'Flip it and change the sign: 4/13.', 'Answer: 4/13'],
    },
    {
      q: 'A line passes through (5, 3) and (0, 5). What is the slope of a line perpendicular to it? Give a fraction or whole number.',
      a: '5/2',
      form: 'fraction',
      steps: ['Its slope is 2/−5 = −2/5.', 'Flip it and change the sign: 5/2.', 'Answer: 5/2'],
    },
    {
      q: 'A line passes through (−5, 8) and (4, −5). What is the slope of a line perpendicular to it? Give a fraction or whole number.',
      a: '9/13',
      form: 'fraction',
      steps: ['Its slope is −13/9 = −13/9.', 'Flip it and change the sign: 9/13.', 'Answer: 9/13'],
    },
    {
      q: 'A line passes through (7, −6) and (−8, 0). What is the slope of a line perpendicular to it? Give a fraction or whole number.',
      a: '5/2',
      form: 'fraction',
      steps: ['Its slope is 6/−15 = −2/5.', 'Flip it and change the sign: 5/2.', 'Answer: 5/2'],
    },
    {
      q: 'A line passes through (−4, −3) and (−5, −4). What is the slope of a line perpendicular to it? Give a fraction or whole number.',
      a: '-1',
      steps: ['Its slope is −1/−1 = 1.', 'Flip it and change the sign: −1.', 'Answer: −1'],
    },
    {
      q: 'Triangle TUV has vertices T(2, −2), U(3, −3) and V(0, −6). Is it a right triangle with the right angle at T? Answer 1 for yes, 0 for no.',
      a: '0',
      steps: [
        'Slope of TU = −1/1 = −1.',
        'Slope of TV = −4/−2 = 2.',
        '−1 and 2 are not negative reciprocals, so the angle at T is not a right angle.',
        'Answer: 0',
      ],
      fig: {
        kind: 'grid',
        x: [-1, 4],
        y: [-7, 1],
        pts: [
          {
            at: [2, -2],
            label: 'T',
          },
          {
            at: [3, -3],
            label: 'U',
          },
          {
            at: [0, -6],
            label: 'V',
          },
        ],
        shapes: [
          {
            pts: [
              [2, -2],
              [3, -3],
              [0, -6],
            ],
          },
        ],
      },
    },
    {
      q: 'Triangle TUV has vertices T(−6, −3), U(−8, −4) and V(−7, −2). Is it a right triangle with the right angle at T? Answer 1 for yes, 0 for no.',
      a: '0',
      steps: [
        'Slope of TU = −1/−2 = 1/2.',
        'Slope of TV = 1/−1 = −1.',
        '1/2 and −1 are not negative reciprocals, so the angle at T is not a right angle.',
        'Answer: 0',
      ],
      fig: {
        kind: 'grid',
        x: [-9, 1],
        y: [-5, 1],
        pts: [
          {
            at: [-6, -3],
            label: 'T',
          },
          {
            at: [-8, -4],
            label: 'U',
          },
          {
            at: [-7, -2],
            label: 'V',
          },
        ],
        shapes: [
          {
            pts: [
              [-6, -3],
              [-8, -4],
              [-7, -2],
            ],
          },
        ],
      },
    },
    {
      q: 'Triangle TUV has vertices T(2, −6), U(1, −9) and V(8, −8). Is it a right triangle with the right angle at T? Answer 1 for yes, 0 for no.',
      a: '1',
      steps: [
        'Slope of TU = −3/−1 = 3.',
        'Slope of TV = −2/6 = −1/3.',
        '3 and −1/3 are negative reciprocals (product −1), so TU ⊥ TV and the angle at T is a right angle.',
        'Answer: 1',
      ],
      fig: {
        kind: 'grid',
        x: [-1, 9],
        y: [-10, 1],
        pts: [
          {
            at: [2, -6],
            label: 'T',
          },
          {
            at: [1, -9],
            label: 'U',
          },
          {
            at: [8, -8],
            label: 'V',
          },
        ],
        shapes: [
          {
            pts: [
              [2, -6],
              [1, -9],
              [8, -8],
            ],
          },
        ],
      },
    },
    {
      q: 'Triangle TUV has vertices T(−1, 0), U(−2, −4) and V(−5, 1). Is it a right triangle with the right angle at T? Answer 1 for yes, 0 for no.',
      a: '1',
      steps: [
        'Slope of TU = −4/−1 = 4.',
        'Slope of TV = 1/−4 = −1/4.',
        '4 and −1/4 are negative reciprocals (product −1), so TU ⊥ TV and the angle at T is a right angle.',
        'Answer: 1',
      ],
      fig: {
        kind: 'grid',
        x: [-6, 1],
        y: [-5, 2],
        pts: [
          {
            at: [-1, 0],
            label: 'T',
          },
          {
            at: [-2, -4],
            label: 'U',
          },
          {
            at: [-5, 1],
            label: 'V',
          },
        ],
        shapes: [
          {
            pts: [
              [-1, 0],
              [-2, -4],
              [-5, 1],
            ],
          },
        ],
      },
    },
    {
      q: 'Triangle TUV has vertices T(−1, −2), U(−4, −1) and V(1, 6). Is it a right triangle with the right angle at T? Answer 1 for yes, 0 for no.',
      a: '0',
      steps: [
        'Slope of TU = 1/−3 = −1/3.',
        'Slope of TV = 8/2 = 4.',
        '−1/3 and 4 are not negative reciprocals, so the angle at T is not a right angle.',
        'Answer: 0',
      ],
      fig: {
        kind: 'grid',
        x: [-5, 2],
        y: [-3, 7],
        pts: [
          {
            at: [-1, -2],
            label: 'T',
          },
          {
            at: [-4, -1],
            label: 'U',
          },
          {
            at: [1, 6],
            label: 'V',
          },
        ],
        shapes: [
          {
            pts: [
              [-1, -2],
              [-4, -1],
              [1, 6],
            ],
          },
        ],
      },
    },
    {
      q: 'Triangle TUV has vertices T(−3, 2), U(−8, 1) and V(−4, 5). Is it a right triangle with the right angle at T? Answer 1 for yes, 0 for no.',
      a: '0',
      steps: [
        'Slope of TU = −1/−5 = 1/5.',
        'Slope of TV = 3/−1 = −3.',
        '1/5 and −3 are not negative reciprocals, so the angle at T is not a right angle.',
        'Answer: 0',
      ],
      fig: {
        kind: 'grid',
        x: [-9, 1],
        y: [-1, 6],
        pts: [
          {
            at: [-3, 2],
            label: 'T',
          },
          {
            at: [-8, 1],
            label: 'U',
          },
          {
            at: [-4, 5],
            label: 'V',
          },
        ],
        shapes: [
          {
            pts: [
              [-3, 2],
              [-8, 1],
              [-4, 5],
            ],
          },
        ],
      },
    },
    {
      q: 'The angle at P in triangle PQR is a right angle. P is (2, 4), Q is (6, 1), and R has y = 12. What is the x-coordinate of R?',
      a: '8',
      steps: [
        'PQ has change 4 in x and −3 in y, so its slope is −3/4.',
        'PR must be perpendicular, so its slope is the negative reciprocal, 4/3.',
        'From P, the x-change to R is 6, which fits the slope with R = (8, 12).',
        'Answer: 8',
      ],
    },
    {
      q: 'The angle at P in triangle PQR is a right angle. P is (−6, −2), Q is (−1, −4), and R has x = −10. What is the y-coordinate of R?',
      a: '-12',
      steps: [
        'PQ has change 5 in x and −2 in y, so its slope is −2/5.',
        'PR must be perpendicular, so its slope is the negative reciprocal, 5/2.',
        'From P, the y-change to R is −10, which fits the slope with R = (−10, −12).',
        'Answer: −12',
      ],
    },
    {
      q: 'The angle at P in triangle PQR is a right angle. P is (4, 1), Q is (8, 3), and R has x = 10. What is the y-coordinate of R?',
      a: '-11',
      steps: [
        'PQ has change 4 in x and 2 in y, so its slope is 1/2.',
        'PR must be perpendicular, so its slope is the negative reciprocal, −2.',
        'From P, the y-change to R is −12, which fits the slope with R = (10, −11).',
        'Answer: −11',
      ],
    },
    {
      q: 'The angle at P in triangle PQR is a right angle. P is (−4, −2), Q is (−8, −7), and R has y = 2. What is the x-coordinate of R?',
      a: '-9',
      steps: [
        'PQ has change −4 in x and −5 in y, so its slope is 5/4.',
        'PR must be perpendicular, so its slope is the negative reciprocal, −4/5.',
        'From P, the x-change to R is −5, which fits the slope with R = (−9, 2).',
        'Answer: −9',
      ],
    },
    {
      q: 'The angle at P in triangle PQR is a right angle. P is (−3, 2), Q is (0, 5), and R has x = 3. What is the y-coordinate of R?',
      a: '-4',
      steps: [
        'PQ has change 3 in x and 3 in y, so its slope is 1.',
        'PR must be perpendicular, so its slope is the negative reciprocal, −1.',
        'From P, the y-change to R is −6, which fits the slope with R = (3, −4).',
        'Answer: −4',
      ],
    },
    {
      q: "The endpoints of a segment are (2x, 6) and (4, 8). The midpoint's x-coordinate is 3. What is x?",
      a: '1',
      steps: [
        'Average the x-coordinates: (2x + 4) ÷ 2 = 3.',
        '2x + 4 = 6, so 2x = 2.',
        'x = 1.',
        'Answer: 1',
      ],
    },
    {
      q: "The endpoints of a segment are (4x + 2, 6) and (−8, 8). The midpoint's x-coordinate is −9. What is x?",
      a: '-3',
      steps: [
        'Average the x-coordinates: (4x + 2 + −8) ÷ 2 = −9.',
        '4x + 2 + −8 = −18, so 4x = −12.',
        'x = −3.',
        'Answer: −3',
      ],
    },
    {
      q: "The endpoints of a segment are (3x, 2) and (7, 4). The midpoint's x-coordinate is 17. What is x?",
      a: '9',
      steps: [
        'Average the x-coordinates: (3x + 7) ÷ 2 = 17.',
        '3x + 7 = 34, so 3x = 27.',
        'x = 9.',
        'Answer: 9',
      ],
    },
    {
      q: "The endpoints of a segment are (4x + 5, −2) and (5, 0). The midpoint's x-coordinate is 11. What is x?",
      a: '3',
      steps: [
        'Average the x-coordinates: (4x + 5 + 5) ÷ 2 = 11.',
        '4x + 5 + 5 = 22, so 4x = 12.',
        'x = 3.',
        'Answer: 3',
      ],
    },
    {
      q: "The endpoints of a segment are (4x − 4, −4) and (0, −2). The midpoint's x-coordinate is 14. What is x?",
      a: '8',
      steps: [
        'Average the x-coordinates: (4x − 4 + 0) ÷ 2 = 14.',
        '4x − 4 + 0 = 28, so 4x = 32.',
        'x = 8.',
        'Answer: 8',
      ],
    },
  ],
  solids: [
    {
      q: 'A rectangular prism that is not a cube is cut by a plane parallel to its base. The face of the cut is which shape? Answer 1 for a circle, 2 for a square, 3 for a rectangle, 4 for a triangle, 5 for a trapezoid.',
      a: '3',
      steps: [
        'Picture the cut: the plane meets the rectangular prism that is not a cube in a rectangle.',
        'So the answer is 3 (rectangle).',
        'Answer: 3',
      ],
    },
    {
      q: 'What shape is the cross-section when a rectangular prism that is not a cube is sliced by a plane parallel to its base? Answer 1 for a circle, 2 for a square, 3 for a rectangle, 4 for a triangle, 5 for a trapezoid.',
      a: '3',
      steps: [
        'Picture the cut: the plane meets the rectangular prism that is not a cube in a rectangle.',
        'So the answer is 3 (rectangle).',
        'Answer: 3',
      ],
    },
    {
      q: 'What shape is the cross-section when a sphere is sliced by any plane that passes through it? Answer 1 for a circle, 2 for a square, 3 for a rectangle, 4 for a triangle, 5 for a trapezoid.',
      a: '1',
      steps: [
        'Picture the cut: the plane meets the sphere in a circle.',
        'So the answer is 1 (circle).',
        'Answer: 1',
      ],
    },
    {
      q: 'A sphere is cut by any plane that passes through it. The face of the cut is which shape? Answer 1 for a circle, 2 for a square, 3 for a rectangle, 4 for a triangle, 5 for a trapezoid.',
      a: '1',
      steps: [
        'Picture the cut: the plane meets the sphere in a circle.',
        'So the answer is 1 (circle).',
        'Answer: 1',
      ],
    },
    {
      q: 'What shape is the cross-section when a triangular prism is sliced by a plane parallel to its bases? Answer 1 for a circle, 2 for a square, 3 for a rectangle, 4 for a triangle, 5 for a trapezoid.',
      a: '4',
      steps: [
        'Picture the cut: the plane meets the triangular prism in a triangle.',
        'So the answer is 4 (triangle).',
        'Answer: 4',
      ],
    },
    {
      q: 'A square pyramid is cut by a plane parallel to its base. The face of the cut is which shape? Answer 1 for a circle, 2 for a square, 3 for a rectangle, 4 for a triangle, 5 for a trapezoid.',
      a: '2',
      steps: [
        'Picture the cut: the plane meets the square pyramid in a square.',
        'So the answer is 2 (square).',
        'Answer: 2',
      ],
    },
    {
      q: 'A cube is cut by a plane parallel to one of its faces. The face of the cut is which shape? Answer 1 for a circle, 2 for a square, 3 for a rectangle, 4 for a triangle, 5 for a trapezoid.',
      a: '2',
      steps: [
        'Picture the cut: the plane meets the cube in a square.',
        'So the answer is 2 (square).',
        'Answer: 2',
      ],
    },
    {
      q: 'A cone is cut by a plane parallel to its base. The face of the cut is which shape? Answer 1 for a circle, 2 for a square, 3 for a rectangle, 4 for a triangle, 5 for a trapezoid.',
      a: '1',
      steps: [
        'Picture the cut: the plane meets the cone in a circle.',
        'So the answer is 1 (circle).',
        'Answer: 1',
      ],
    },
    {
      q: 'A triangular prism is cut by a plane perpendicular to its bases and parallel to one of its side faces. The face of the cut is which shape? Answer 1 for a circle, 2 for a square, 3 for a rectangle, 4 for a triangle, 5 for a trapezoid.',
      a: '3',
      steps: [
        'Picture the cut: the plane meets the triangular prism in a rectangle.',
        'So the answer is 3 (rectangle).',
        'Answer: 3',
      ],
    },
    {
      q: 'A cylinder is cut by a plane perpendicular to its bases that passes through its axis. The face of the cut is which shape? Answer 1 for a circle, 2 for a square, 3 for a rectangle, 4 for a triangle, 5 for a trapezoid.',
      a: '3',
      steps: [
        'Picture the cut: the plane meets the cylinder in a rectangle.',
        'So the answer is 3 (rectangle).',
        'Answer: 3',
      ],
    },
    {
      q: 'A square pyramid is cut by a plane perpendicular to its base that passes through its apex. The face of the cut is which shape? Answer 1 for a circle, 2 for a square, 3 for a rectangle, 4 for a triangle, 5 for a trapezoid.',
      a: '4',
      steps: [
        'Picture the cut: the plane meets the square pyramid in a triangle.',
        'So the answer is 4 (triangle).',
        'Answer: 4',
      ],
    },
    {
      q: 'A triangular prism is cut by a plane parallel to its bases. The face of the cut is which shape? Answer 1 for a circle, 2 for a square, 3 for a rectangle, 4 for a triangle, 5 for a trapezoid.',
      a: '4',
      steps: [
        'Picture the cut: the plane meets the triangular prism in a triangle.',
        'So the answer is 4 (triangle).',
        'Answer: 4',
      ],
    },
    {
      q: 'What shape is the cross-section when a cylinder is sliced by a plane parallel to its bases? Answer 1 for a circle, 2 for a square, 3 for a rectangle, 4 for a triangle, 5 for a trapezoid.',
      a: '1',
      steps: [
        'Picture the cut: the plane meets the cylinder in a circle.',
        'So the answer is 1 (circle).',
        'Answer: 1',
      ],
    },
    {
      q: 'A rectangular prism that is not a cube is cut by a plane perpendicular to its base and parallel to one of its sides. The face of the cut is which shape? Answer 1 for a circle, 2 for a square, 3 for a rectangle, 4 for a triangle, 5 for a trapezoid.',
      a: '3',
      steps: [
        'Picture the cut: the plane meets the rectangular prism that is not a cube in a rectangle.',
        'So the answer is 3 (rectangle).',
        'Answer: 3',
      ],
    },
    {
      q: 'What shape is the cross-section when a cylinder is sliced by a plane perpendicular to its bases that passes through its axis? Answer 1 for a circle, 2 for a square, 3 for a rectangle, 4 for a triangle, 5 for a trapezoid.',
      a: '3',
      steps: [
        'Picture the cut: the plane meets the cylinder in a rectangle.',
        'So the answer is 3 (rectangle).',
        'Answer: 3',
      ],
    },
    {
      q: 'What shape is the cross-section when a cone is sliced by a plane parallel to its base? Answer 1 for a circle, 2 for a square, 3 for a rectangle, 4 for a triangle, 5 for a trapezoid.',
      a: '1',
      steps: [
        'Picture the cut: the plane meets the cone in a circle.',
        'So the answer is 1 (circle).',
        'Answer: 1',
      ],
    },
    {
      q: 'A cone has a radius of 45 units, a height of 24 units and a slant height of 51 units. Its volume is kπ cubic units. What is k? Give a fraction or whole number.',
      a: '16200',
      steps: [
        'Volume of a cone = ⅓πr²h.',
        '⅓ × 45² × 24 = 48600/3 = 16200, so k = 16200.',
        'Answer: 16200',
      ],
    },
    {
      q: 'A cone has a radius of 16 units, a height of 30 units and a slant height of 34 units. Its total surface area is kπ square units. What is k?',
      a: '800',
      steps: [
        'Total surface area = base area πr² + lateral area πrl.',
        'π(16)² + π(16)(34) = 256π + 544π = 800π.',
        'Answer: 800',
      ],
    },
    {
      q: 'A cone has a radius of 3 units, a height of 4 units and a slant height of 5 units. Its lateral (curved) surface area is kπ square units. What is k?',
      a: '15',
      steps: ['Lateral area = πrl, with l the slant height.', 'π × 3 × 5 = 15π.', 'Answer: 15'],
    },
    {
      q: 'A cone has a radius of 40 units, a height of 42 units and a slant height of 58 units. Its lateral (curved) surface area is kπ square units. What is k?',
      a: '2320',
      steps: [
        'Lateral area = πrl, with l the slant height.',
        'π × 40 × 58 = 2320π.',
        'Answer: 2320',
      ],
    },
    {
      q: 'A cone has a radius of 12 units, a height of 35 units and a slant height of 37 units. Its total surface area is kπ square units. What is k?',
      a: '588',
      steps: [
        'Total surface area = base area πr² + lateral area πrl.',
        'π(12)² + π(12)(37) = 144π + 444π = 588π.',
        'Answer: 588',
      ],
    },
    {
      q: 'A cone has a radius of 12 units, a height of 9 units and a slant height of 15 units. Its total surface area is kπ square units. What is k?',
      a: '324',
      steps: [
        'Total surface area = base area πr² + lateral area πrl.',
        'π(12)² + π(12)(15) = 144π + 180π = 324π.',
        'Answer: 324',
      ],
    },
    {
      q: 'A cylinder has a radius of 11 and a height of 5. Its total surface area is kπ. What is k?',
      a: '352',
      steps: [
        'Total surface area = 2πr² (two bases) + 2πrh (the side).',
        '2π(11)² + 2π(11)(5) = 242π + 110π = 352π.',
        'Answer: 352',
      ],
    },
    {
      q: 'A cylinder has a radius of 2 and a height of 11. Its total surface area is kπ. What is k?',
      a: '52',
      steps: [
        'Total surface area = 2πr² (two bases) + 2πrh (the side).',
        '2π(2)² + 2π(2)(11) = 8π + 44π = 52π.',
        'Answer: 52',
      ],
    },
    {
      q: 'A cylinder has a radius of 6 and a height of 6. Its volume is kπ. What is k?',
      a: '216',
      steps: ['Volume = πr²h.', 'π × 6² × 6 = 216π.', 'Answer: 216'],
    },
    {
      q: 'A cylinder has a radius of 3 and a height of 9. The area of its curved side is kπ. What is k?',
      a: '54',
      steps: ['Lateral area = 2πrh.', '2π × 3 × 9 = 54π.', 'Answer: 54'],
    },
    {
      q: 'A cylinder has a radius of 10 and a height of 2. Its total surface area is kπ. What is k?',
      a: '240',
      steps: [
        'Total surface area = 2πr² (two bases) + 2πrh (the side).',
        '2π(10)² + 2π(10)(2) = 200π + 40π = 240π.',
        'Answer: 240',
      ],
    },
    {
      q: 'A cylinder has a radius of 3 and a height of 8. Its volume is kπ. What is k?',
      a: '72',
      steps: ['Volume = πr²h.', 'π × 3² × 8 = 72π.', 'Answer: 72'],
    },
    {
      q: 'A square pyramid has a base side of 36 and a slant height of 30 on each triangular face. What is its lateral area (the four triangles)?',
      a: '2160',
      steps: [
        'Each face is a triangle with base 36 and height 30: ½ × 36 × 30 = 540.',
        'Four faces: 4 × 540 = 2160.',
        'Answer: 2160',
      ],
    },
    {
      q: 'A square pyramid has a base side of 20 and a height of 24. What is its volume?',
      a: '3200',
      steps: [
        'Volume = ⅓ × base area × height.',
        '⅓ × 20² × 24 = 9600 ÷ 3 = 3200.',
        'Answer: 3200',
      ],
    },
    {
      q: 'A rectangular prism is 12 long, 7 wide and 4 tall. What is its volume?',
      a: '336',
      steps: ['Volume = l × w × h.', '12 × 7 × 4 = 336.', 'Answer: 336'],
    },
    {
      q: 'A square pyramid has a base side of 18 and a slant height of 15 on each triangular face. What is its lateral area (the four triangles)?',
      a: '540',
      steps: [
        'Each face is a triangle with base 18 and height 15: ½ × 18 × 15 = 135.',
        'Four faces: 4 × 135 = 540.',
        'Answer: 540',
      ],
    },
    {
      q: 'A rectangular prism is 3 long, 5 wide and 6 tall. What is its volume?',
      a: '90',
      steps: ['Volume = l × w × h.', '3 × 5 × 6 = 90.', 'Answer: 90'],
    },
    {
      q: 'A rectangular prism is 5 long, 2 wide and 8 tall. What is its volume?',
      a: '80',
      steps: ['Volume = l × w × h.', '5 × 2 × 8 = 80.', 'Answer: 80'],
    },
    {
      q: 'A sphere has a radius of 5. Its volume is kπ. What is k? Give a fraction or whole number.',
      a: '500/3',
      form: 'fraction',
      steps: ['Volume of a sphere = ⁴⁄₃πr³.', '4/3 × 5³ = 500/3 = 500/3.', 'Answer: 500/3'],
    },
    {
      q: 'A sphere has a radius of 8. Its volume is kπ. What is k? Give a fraction or whole number.',
      a: '2048/3',
      form: 'fraction',
      steps: ['Volume of a sphere = ⁴⁄₃πr³.', '4/3 × 8³ = 2048/3 = 2048/3.', 'Answer: 2048/3'],
    },
    {
      q: 'A sphere has a radius of 12. Its volume is kπ. What is k? Give a fraction or whole number.',
      a: '2304',
      steps: ['Volume of a sphere = ⁴⁄₃πr³.', '4/3 × 12³ = 6912/3 = 2304.', 'Answer: 2304'],
    },
    {
      q: 'A solid hemisphere has a radius of 7. Its total surface area, including the flat circle, is kπ. What is k?',
      a: '147',
      steps: [
        'Curved part: half of 4πr², which is 2πr². Flat circle: πr².',
        '2π(7)² + π(7)² = 147π.',
        'Answer: 147',
      ],
    },
    {
      q: 'A solid hemisphere has a radius of 4. Its total surface area, including the flat circle, is kπ. What is k?',
      a: '48',
      steps: [
        'Curved part: half of 4πr², which is 2πr². Flat circle: πr².',
        '2π(4)² + π(4)² = 48π.',
        'Answer: 48',
      ],
    },
    {
      q: 'A sphere has a radius of 39. A plane 36 units from its centre slices it. The area of the circular cross-section is kπ. What is k?',
      a: '225',
      steps: [
        "The slice's radius r satisfies r² + 36² = 39² (a right triangle from the centre).",
        'r² = 1521 − 1296 = 225.',
        'Area = πr² = 225π.',
        'Answer: 225',
      ],
    },
    {
      q: "A cone has a base radius of 16 and a height of 8. It is sliced by a plane parallel to its base, 6 units above the apex. The cross-section's area is kπ. What is k?",
      a: '144',
      steps: [
        'The slice is 6/8 = 3/4 of the way down from the apex, so its radius is 3/4 of 16.',
        'Radius = 12, so the area is π(12)² = 144π.',
        'Answer: 144',
      ],
    },
    {
      q: 'A cylinder has a radius of 7 and a height of 7. It is sliced by a plane through its axis, perpendicular to its bases. What is the area of the cross-section?',
      a: '98',
      steps: [
        'The cross-section is a rectangle 14 wide (the diameter) and 7 tall.',
        '14 × 7 = 98.',
        'Answer: 98',
      ],
    },
    {
      q: 'A sphere has a radius of 10. A plane 8 units from its centre slices it. The area of the circular cross-section is kπ. What is k?',
      a: '36',
      steps: [
        "The slice's radius r satisfies r² + 8² = 10² (a right triangle from the centre).",
        'r² = 100 − 64 = 36.',
        'Area = πr² = 36π.',
        'Answer: 36',
      ],
    },
    {
      q: "A cone has a base radius of 8 and a height of 8. It is sliced by a plane parallel to its base, 6 units above the apex. The cross-section's area is kπ. What is k?",
      a: '36',
      steps: [
        'The slice is 6/8 = 3/4 of the way down from the apex, so its radius is 3/4 of 8.',
        'Radius = 6, so the area is π(6)² = 36π.',
        'Answer: 36',
      ],
    },
    {
      q: 'A cone has a radius of 45 and a slant height of 53. What is its height?',
      a: '28',
      steps: ['h² = 53² − 45² = 784.', 'h = 28.', 'Answer: 28'],
    },
    {
      q: 'The lateral area of a cone is 15π and its slant height is 5. What is its radius?',
      a: '3',
      steps: ['Lateral area = πrl, so r = lateral area ÷ (π × l).', '15 ÷ 5 = 3.', 'Answer: 3'],
    },
    {
      q: 'A cone has a radius of 20 and a slant height of 25. What is its height?',
      a: '15',
      steps: ['h² = 25² − 20² = 225.', 'h = 15.', 'Answer: 15'],
    },
    {
      q: 'A cone has a radius of 35 and a height of 12. What is its slant height?',
      a: '37',
      steps: [
        'The radius, height and slant height form a right triangle: l² = 35² + 12² = 1369.',
        'l = 37.',
        'Answer: 37',
      ],
    },
    {
      q: 'A cone has a radius of 24 and a height of 18. What is its slant height?',
      a: '30',
      steps: [
        'The radius, height and slant height form a right triangle: l² = 24² + 18² = 900.',
        'l = 30.',
        'Answer: 30',
      ],
    },
    {
      q: 'A cone has a radius of 15 and a height of 20. What is its slant height?',
      a: '25',
      steps: [
        'The radius, height and slant height form a right triangle: l² = 15² + 20² = 625.',
        'l = 25.',
        'Answer: 25',
      ],
    },
  ],
  trapezoid: [
    {
      q: 'Triangle S has a base of 15 inches and a height of 16 inches. Triangle T is congruent to triangle S. What is the area of triangle T in square inches?',
      a: '120',
      steps: [
        'Congruent triangles have the same area, so find the area of triangle S.',
        '½ × 15 × 16 = 120.',
        'Answer: 120',
      ],
    },
    {
      q: 'Triangle S has a base of 10 inches and a height of 14 inches. Triangle T is congruent to triangle S. What is the area of triangle T in square inches?',
      a: '70',
      steps: [
        'Congruent triangles have the same area, so find the area of triangle S.',
        '½ × 10 × 14 = 70.',
        'Answer: 70',
      ],
    },
    {
      q: 'Triangle S has a base of 29 inches and a height of 10 inches. Triangle T is congruent to triangle S. What is the area of triangle T in square inches?',
      a: '145',
      steps: [
        'Congruent triangles have the same area, so find the area of triangle S.',
        '½ × 29 × 10 = 145.',
        'Answer: 145',
      ],
    },
    {
      q: 'Triangle S has a base of 19 inches and a height of 18 inches. Triangle T is congruent to triangle S. What is the area of triangle T in square inches?',
      a: '171',
      steps: [
        'Congruent triangles have the same area, so find the area of triangle S.',
        '½ × 19 × 18 = 171.',
        'Answer: 171',
      ],
    },
    {
      q: 'A triangle has a base of 18 cm and a height of 16 cm. What is its area in square centimeters?',
      a: '144',
      steps: ['Area of a triangle = ½ × base × height.', '½ × 18 × 16 = 144.', 'Answer: 144'],
    },
    {
      q: 'A trapezoid has bases of 2 and 8. How long is its midsegment?',
      a: '5',
      steps: [
        'The midsegment of a trapezoid is half the sum of the bases.',
        '(2 + 8) ÷ 2 = 5.',
        'Answer: 5',
      ],
    },
    {
      q: 'A trapezoid has bases of 3 and 19. How long is its midsegment?',
      a: '11',
      steps: [
        'The midsegment of a trapezoid is half the sum of the bases.',
        '(3 + 19) ÷ 2 = 11.',
        'Answer: 11',
      ],
    },
    {
      q: 'A trapezoid has bases of 3 and 9. How long is its midsegment?',
      a: '6',
      steps: [
        'The midsegment of a trapezoid is half the sum of the bases.',
        '(3 + 9) ÷ 2 = 6.',
        'Answer: 6',
      ],
    },
    {
      q: 'A trapezoid has bases of 19 and 7. How long is its midsegment?',
      a: '13',
      steps: [
        'The midsegment of a trapezoid is half the sum of the bases.',
        '(19 + 7) ÷ 2 = 13.',
        'Answer: 13',
      ],
    },
    {
      q: 'A trapezoid has bases of 18 and 30. How long is its midsegment?',
      a: '24',
      steps: [
        'The midsegment of a trapezoid is half the sum of the bases.',
        '(18 + 30) ÷ 2 = 24.',
        'Answer: 24',
      ],
    },
    {
      q: 'A trapezoid has parallel sides of 4 and 6 and a height of 14. What is its area?',
      a: '70',
      steps: [
        'Area of a trapezoid = ½ × height × (base 1 + base 2).',
        '½ × 14 × (4 + 6) = ½ × 14 × 10 = 70.',
        'Answer: 70',
      ],
    },
    {
      q: 'A trapezoid has parallel sides of 8 and 22 and a height of 11. What is its area?',
      a: '165',
      steps: [
        'Area of a trapezoid = ½ × height × (base 1 + base 2).',
        '½ × 11 × (8 + 22) = ½ × 11 × 30 = 165.',
        'Answer: 165',
      ],
    },
    {
      q: 'A trapezoid has parallel sides of 15 and 21 and a height of 7. What is its area?',
      a: '126',
      steps: [
        'Area of a trapezoid = ½ × height × (base 1 + base 2).',
        '½ × 7 × (15 + 21) = ½ × 7 × 36 = 126.',
        'Answer: 126',
      ],
    },
    {
      q: 'A trapezoid has parallel sides of 7 and 22 and a height of 10. What is its area?',
      a: '145',
      steps: [
        'Area of a trapezoid = ½ × height × (base 1 + base 2).',
        '½ × 10 × (7 + 22) = ½ × 10 × 29 = 145.',
        'Answer: 145',
      ],
    },
    {
      q: 'A trapezoid has parallel sides of 4 and 10 and a height of 14. What is its area?',
      a: '98',
      steps: [
        'Area of a trapezoid = ½ × height × (base 1 + base 2).',
        '½ × 14 × (4 + 10) = ½ × 14 × 14 = 98.',
        'Answer: 98',
      ],
    },
    {
      q: 'A trapezoid has parallel sides of 3 and 6 and a height of 6. What is its area?',
      a: '27',
      steps: [
        'Area of a trapezoid = ½ × height × (base 1 + base 2).',
        '½ × 6 × (3 + 6) = ½ × 6 × 9 = 27.',
        'Answer: 27',
      ],
    },
    {
      q: 'The midsegment of a trapezoid is 13 long and one base is 2. How long is the other base?',
      a: '24',
      steps: [
        'The midsegment is half the sum of the bases, so the bases add up to twice the midsegment.',
        '2 × 13 = 26, and 26 − 2 = 24.',
        'Answer: 24',
      ],
    },
    {
      q: 'The midsegment of a trapezoid is 9 long and one base is 11. How long is the other base?',
      a: '7',
      steps: [
        'The midsegment is half the sum of the bases, so the bases add up to twice the midsegment.',
        '2 × 9 = 18, and 18 − 11 = 7.',
        'Answer: 7',
      ],
    },
    {
      q: 'The midsegment of a trapezoid is 19 long and one base is 3. How long is the other base?',
      a: '35',
      steps: [
        'The midsegment is half the sum of the bases, so the bases add up to twice the midsegment.',
        '2 × 19 = 38, and 38 − 3 = 35.',
        'Answer: 35',
      ],
    },
    {
      q: 'The midsegment of a trapezoid is 9 long and one base is 4. How long is the other base?',
      a: '14',
      steps: [
        'The midsegment is half the sum of the bases, so the bases add up to twice the midsegment.',
        '2 × 9 = 18, and 18 − 4 = 14.',
        'Answer: 14',
      ],
    },
    {
      q: 'The midsegment of a trapezoid is 6 long and one base is 10. How long is the other base?',
      a: '2',
      steps: [
        'The midsegment is half the sum of the bases, so the bases add up to twice the midsegment.',
        '2 × 6 = 12, and 12 − 10 = 2.',
        'Answer: 2',
      ],
    },
    {
      q: 'The midsegment of a trapezoid is 9 long and one base is 15. How long is the other base?',
      a: '3',
      steps: [
        'The midsegment is half the sum of the bases, so the bases add up to twice the midsegment.',
        '2 × 9 = 18, and 18 − 15 = 3.',
        'Answer: 3',
      ],
    },
    {
      q: 'A garden bed is a trapezoid with a top base of 4 m, a bottom base of 26 m and a height of 4 m. A path is laid along its midsegment, cutting it into two parts. What is the area, in square meters, of the part next to the top base?',
      a: '19',
      steps: [
        'The midsegment is halfway down, so the top part has height 4 ÷ 2 = 2.',
        'Its length is (4 + 26) ÷ 2 = 15, so the top part has bases 4 and 15.',
        'Area = ½ × 2 × (4 + 15) = 19.',
        'Answer: 19',
      ],
    },
    {
      q: 'A garden bed is a trapezoid with a top base of 7 m, a bottom base of 19 m and a height of 12 m. A path is laid along its midsegment, cutting it into two parts. What is the area, in square meters, of the part next to the top base?',
      a: '60',
      steps: [
        'The midsegment is halfway down, so the top part has height 12 ÷ 2 = 6.',
        'Its length is (7 + 19) ÷ 2 = 13, so the top part has bases 7 and 13.',
        'Area = ½ × 6 × (7 + 13) = 60.',
        'Answer: 60',
      ],
    },
    {
      q: 'A garden bed is a trapezoid with a top base of 2 m, a bottom base of 10 m and a height of 4 m. A path is laid along its midsegment, cutting it into two parts. What is the area, in square meters, of the part next to the top base?',
      a: '8',
      steps: [
        'The midsegment is halfway down, so the top part has height 4 ÷ 2 = 2.',
        'Its length is (2 + 10) ÷ 2 = 6, so the top part has bases 2 and 6.',
        'Area = ½ × 2 × (2 + 6) = 8.',
        'Answer: 8',
      ],
    },
    {
      q: 'A garden bed is a trapezoid with a top base of 3 m, a bottom base of 23 m and a height of 14 m. A path is laid along its midsegment, cutting it into two parts. What is the area, in square meters, of the part next to the top base?',
      a: '56',
      steps: [
        'The midsegment is halfway down, so the top part has height 14 ÷ 2 = 7.',
        'Its length is (3 + 23) ÷ 2 = 13, so the top part has bases 3 and 13.',
        'Area = ½ × 7 × (3 + 13) = 56.',
        'Answer: 56',
      ],
    },
    {
      q: 'A garden bed is a trapezoid with a top base of 8 m, a bottom base of 16 m and a height of 24 m. A path is laid along its midsegment, cutting it into two parts. What is the area, in square meters, of the part next to the top base?',
      a: '120',
      steps: [
        'The midsegment is halfway down, so the top part has height 24 ÷ 2 = 12.',
        'Its length is (8 + 16) ÷ 2 = 12, so the top part has bases 8 and 12.',
        'Area = ½ × 12 × (8 + 12) = 120.',
        'Answer: 120',
      ],
    },
    {
      q: 'A garden bed is a trapezoid with a top base of 14 m, a bottom base of 24 m and a height of 12 m. A path is laid along its midsegment, cutting it into two parts. What is the area, in square meters, of the part next to the top base?',
      a: '99',
      steps: [
        'The midsegment is halfway down, so the top part has height 12 ÷ 2 = 6.',
        'Its length is (14 + 24) ÷ 2 = 19, so the top part has bases 14 and 19.',
        'Area = ½ × 6 × (14 + 19) = 99.',
        'Answer: 99',
      ],
    },
    {
      q: 'In an isosceles trapezoid, two opposite angles measure (3x + 15)° and (2x)°. What is the measure of the first angle, in degrees?',
      a: '114',
      steps: [
        'Opposite angles of an isosceles trapezoid are supplementary, so they add up to 180°.',
        '(3x + 15) + (2x) = 180, so 5x + 15 = 180 and x = 33.',
        'The first angle is 3(33) + 15 = 114°.',
        'Answer: 114',
      ],
    },
    {
      q: 'In an isosceles trapezoid, two opposite angles measure (3x + 3)° and (3x + 39)°. What is the measure of the first angle, in degrees?',
      a: '72',
      steps: [
        'Opposite angles of an isosceles trapezoid are supplementary, so they add up to 180°.',
        '(3x + 3) + (3x + 39) = 180, so 6x + 42 = 180 and x = 23.',
        'The first angle is 3(23) + 3 = 72°.',
        'Answer: 72',
      ],
    },
    {
      q: 'In an isosceles trapezoid, two opposite angles measure (2x + 9)° and (3x − 24)°. What is the measure of the first angle, in degrees?',
      a: '87',
      steps: [
        'Opposite angles of an isosceles trapezoid are supplementary, so they add up to 180°.',
        '(2x + 9) + (3x − 24) = 180, so 5x + −15 = 180 and x = 39.',
        'The first angle is 2(39) + 9 = 87°.',
        'Answer: 87',
      ],
    },
    {
      q: 'In an isosceles trapezoid, two opposite angles measure (x + 16)° and (2x + 8)°. What is the measure of the first angle, in degrees?',
      a: '68',
      steps: [
        'Opposite angles of an isosceles trapezoid are supplementary, so they add up to 180°.',
        '(x + 16) + (2x + 8) = 180, so 3x + 24 = 180 and x = 52.',
        'The first angle is 1(52) + 16 = 68°.',
        'Answer: 68',
      ],
    },
    {
      q: 'In an isosceles trapezoid, two opposite angles measure (2x + 4)° and (x + 20)°. What is the measure of the first angle, in degrees?',
      a: '108',
      steps: [
        'Opposite angles of an isosceles trapezoid are supplementary, so they add up to 180°.',
        '(2x + 4) + (x + 20) = 180, so 3x + 24 = 180 and x = 52.',
        'The first angle is 2(52) + 4 = 108°.',
        'Answer: 108',
      ],
    },
    {
      q: 'In an isosceles trapezoid, two opposite angles measure (3x + 19)° and (2x − 34)°. What is the measure of x?',
      a: '39',
      steps: [
        'Opposite angles of an isosceles trapezoid are supplementary, so they add up to 180°.',
        '(3x + 19) + (2x − 34) = 180, so 5x + −15 = 180 and x = 39.',
        'Check: 136 + 44 = 180.',
        'Answer: 39',
      ],
    },
    {
      q: 'A regular octagonal pyramid has a base side of 3, a base apothem of 8 and a slant height of 7. What is its total surface area?',
      a: '180',
      steps: [
        'Base area = ½ × apothem × perimeter = ½ × 8 × 24 = 96.',
        'Lateral area = 8 triangles, each ½ × 3 × 7: ½ × 24 × 7 = 84.',
        'Total = 96 + 84 = 180.',
        'Answer: 180',
      ],
    },
    {
      q: 'A regular octagonal pyramid has a base side of 4, a base apothem of 5 and a slant height of 16. What is its total surface area?',
      a: '336',
      steps: [
        'Base area = ½ × apothem × perimeter = ½ × 5 × 32 = 80.',
        'Lateral area = 8 triangles, each ½ × 4 × 16: ½ × 32 × 16 = 256.',
        'Total = 80 + 256 = 336.',
        'Answer: 336',
      ],
    },
    {
      q: 'A regular square pyramid has a base side of 11, a base apothem of 3 and a slant height of 10. What is its total surface area?',
      a: '286',
      steps: [
        'Base area = ½ × apothem × perimeter = ½ × 3 × 44 = 66.',
        'Lateral area = 4 triangles, each ½ × 11 × 10: ½ × 44 × 10 = 220.',
        'Total = 66 + 220 = 286.',
        'Answer: 286',
      ],
    },
    {
      q: 'A regular square pyramid has a base side of 3, a base apothem of 8 and a slant height of 8. What is its total surface area?',
      a: '96',
      steps: [
        'Base area = ½ × apothem × perimeter = ½ × 8 × 12 = 48.',
        'Lateral area = 4 triangles, each ½ × 3 × 8: ½ × 12 × 8 = 48.',
        'Total = 48 + 48 = 96.',
        'Answer: 96',
      ],
    },
    {
      q: 'A regular square pyramid has a base side of 6, a base apothem of 5 and a slant height of 10. What is its total surface area?',
      a: '180',
      steps: [
        'Base area = ½ × apothem × perimeter = ½ × 5 × 24 = 60.',
        'Lateral area = 4 triangles, each ½ × 6 × 10: ½ × 24 × 10 = 120.',
        'Total = 60 + 120 = 180.',
        'Answer: 180',
      ],
    },
    {
      q: 'A regular hexagonal pyramid has a base side of 2, a base apothem of 9 and a slant height of 14. What is its total surface area?',
      a: '138',
      steps: [
        'Base area = ½ × apothem × perimeter = ½ × 9 × 12 = 54.',
        'Lateral area = 6 triangles, each ½ × 2 × 14: ½ × 12 × 14 = 84.',
        'Total = 54 + 84 = 138.',
        'Answer: 138',
      ],
    },
    {
      q: 'A regular polygon has 10 sides of length 7 and an apothem of 11. What is its area?',
      a: '385',
      steps: [
        'Area of a regular polygon = ½ × apothem × perimeter.',
        'Perimeter = 10 × 7 = 70, so area = ½ × 11 × 70 = 385.',
        'Answer: 385',
      ],
    },
    {
      q: 'A regular polygon has 6 sides of length 3 and an apothem of 11. What is its area?',
      a: '99',
      steps: [
        'Area of a regular polygon = ½ × apothem × perimeter.',
        'Perimeter = 6 × 3 = 18, so area = ½ × 11 × 18 = 99.',
        'Answer: 99',
      ],
    },
    {
      q: 'A regular polygon has 10 sides of length 9 and an apothem of 13. What is its area?',
      a: '585',
      steps: [
        'Area of a regular polygon = ½ × apothem × perimeter.',
        'Perimeter = 10 × 9 = 90, so area = ½ × 13 × 90 = 585.',
        'Answer: 585',
      ],
    },
    {
      q: 'A regular polygon has 6 sides of length 14 and an apothem of 12. What is its area?',
      a: '504',
      steps: [
        'Area of a regular polygon = ½ × apothem × perimeter.',
        'Perimeter = 6 × 14 = 84, so area = ½ × 12 × 84 = 504.',
        'Answer: 504',
      ],
    },
    {
      q: 'A trapezoid has an area of 150 and bases of 12 and 18. What is its height?',
      a: '10',
      steps: [
        'Area = ½ × height × (b₁ + b₂), so height = 2 × area ÷ (b₁ + b₂).',
        '2 × 150 ÷ 30 = 300 ÷ 30 = 10.',
        'Answer: 10',
      ],
    },
    {
      q: 'A trapezoid has an area of 63 and bases of 10 and 8. What is its height?',
      a: '7',
      steps: [
        'Area = ½ × height × (b₁ + b₂), so height = 2 × area ÷ (b₁ + b₂).',
        '2 × 63 ÷ 18 = 126 ÷ 18 = 7.',
        'Answer: 7',
      ],
    },
    {
      q: 'A trapezoid has an area of 72 and bases of 7 and 17. What is its height?',
      a: '6',
      steps: [
        'Area = ½ × height × (b₁ + b₂), so height = 2 × area ÷ (b₁ + b₂).',
        '2 × 72 ÷ 24 = 144 ÷ 24 = 6.',
        'Answer: 6',
      ],
    },
    {
      q: 'The bases of a trapezoid are (4x + 4) and (2x + 2) and its midsegment is 9. What is x?',
      a: '2',
      steps: [
        'The midsegment is half the sum of the bases.',
        '(4x + 4 + 2x + 2) ÷ 2 = 9, so 6x + 6 = 18.',
        '6x = 12, so x = 2.',
        'Answer: 2',
      ],
    },
    {
      q: 'The bases of a trapezoid are (4x + 5) and (3x) and its midsegment is 27. What is x?',
      a: '7',
      steps: [
        'The midsegment is half the sum of the bases.',
        '(4x + 5 + 3x) ÷ 2 = 27, so 7x + 5 = 54.',
        '7x = 49, so x = 7.',
        'Answer: 7',
      ],
    },
    {
      q: 'The bases of a trapezoid are (3x + 9) and (4x + 9) and its midsegment is 58. What is x?',
      a: '14',
      steps: [
        'The midsegment is half the sum of the bases.',
        '(3x + 9 + 4x + 9) ÷ 2 = 58, so 7x + 18 = 116.',
        '7x = 98, so x = 14.',
        'Answer: 14',
      ],
    },
  ],
  similar: [
    {
      q: 'Rectangle P is 9 units long and 21 units wide. Rectangle Q is similar to P and is 15 units long. How wide is rectangle Q?',
      a: '35',
      steps: [
        'The ratio of length to width in G is 9/21 = 3/7.',
        'Similar rectangles have the same ratio: 3/7 = 15/w.',
        'Cross multiply: 3w = 105, so w = 35.',
        'Answer: 35',
      ],
    },
    {
      q: 'Rectangle P is 6 units long and 9 units wide. Rectangle Q is similar to P and is 16 units long. How wide is rectangle Q?',
      a: '24',
      steps: [
        'The ratio of length to width in G is 6/9 = 2/3.',
        'Similar rectangles have the same ratio: 2/3 = 16/w.',
        'Cross multiply: 2w = 48, so w = 24.',
        'Answer: 24',
      ],
    },
    {
      q: 'Rectangle P is 4 units long and 10 units wide. Rectangle Q is similar to P and is 12 units long. How wide is rectangle Q?',
      a: '30',
      steps: [
        'The ratio of length to width in G is 4/10 = 2/5.',
        'Similar rectangles have the same ratio: 2/5 = 12/w.',
        'Cross multiply: 2w = 60, so w = 30.',
        'Answer: 30',
      ],
    },
    {
      q: 'Rectangle P is 10 units long and 12 units wide. Rectangle Q is similar to P and is 45 units long. How wide is rectangle Q?',
      a: '54',
      steps: [
        'The ratio of length to width in G is 10/12 = 5/6.',
        'Similar rectangles have the same ratio: 5/6 = 45/w.',
        'Cross multiply: 5w = 270, so w = 54.',
        'Answer: 54',
      ],
    },
    {
      q: 'Rectangle P is 30 units long and 36 units wide. Rectangle Q is similar to P and is 10 units long. How wide is rectangle Q?',
      a: '12',
      steps: [
        'The ratio of length to width in G is 30/36 = 5/6.',
        'Similar rectangles have the same ratio: 5/6 = 10/w.',
        'Cross multiply: 5w = 60, so w = 12.',
        'Answer: 12',
      ],
    },
    {
      q: 'Rectangle P is 15 units long and 35 units wide. Rectangle Q is similar to P and is 24 units long. How wide is rectangle Q?',
      a: '56',
      steps: [
        'The ratio of length to width in G is 15/35 = 3/7.',
        'Similar rectangles have the same ratio: 3/7 = 24/w.',
        'Cross multiply: 3w = 168, so w = 56.',
        'Answer: 56',
      ],
    },
    {
      q: 'Triangle ABC is similar to triangle DEF, with AB matching DE and BC matching EF. AB = 10, DE = 5 and BC = 8. How long is EF?',
      a: '4',
      steps: [
        'The scale factor from ABC to DEF is DE ÷ AB = 5/10 = 1/2.',
        'EF = BC × 1/2 = 8 × 1/2 = 4.',
        'Answer: 4',
      ],
    },
    {
      q: 'Triangle ABC is similar to triangle DEF, with AB matching DE and BC matching EF. AB = 12, DE = 9 and BC = 8. How long is EF?',
      a: '6',
      steps: [
        'The scale factor from ABC to DEF is DE ÷ AB = 9/12 = 3/4.',
        'EF = BC × 3/4 = 8 × 3/4 = 6.',
        'Answer: 6',
      ],
    },
    {
      q: 'Triangle ABC is similar to triangle DEF, with AB matching DE and BC matching EF. AB = 6, DE = 4 and BC = 9. How long is EF?',
      a: '6',
      steps: [
        'The scale factor from ABC to DEF is DE ÷ AB = 4/6 = 2/3.',
        'EF = BC × 2/3 = 9 × 2/3 = 6.',
        'Answer: 6',
      ],
    },
    {
      q: 'Triangle ABC is similar to triangle DEF, with AB matching DE and BC matching EF. AB = 6, DE = 18 and BC = 3. How long is EF?',
      a: '9',
      steps: [
        'The scale factor from ABC to DEF is DE ÷ AB = 18/6 = 3/1.',
        'EF = BC × 3/1 = 3 × 3/1 = 9.',
        'Answer: 9',
      ],
    },
    {
      q: 'Triangle ABC is similar to triangle DEF, with AB matching DE and BC matching EF. AB = 10, DE = 15 and BC = 12. How long is EF?',
      a: '18',
      steps: [
        'The scale factor from ABC to DEF is DE ÷ AB = 15/10 = 3/2.',
        'EF = BC × 3/2 = 12 × 3/2 = 18.',
        'Answer: 18',
      ],
    },
    {
      q: 'Triangle ABC is similar to triangle DEF, with AB matching DE and BC matching EF. AB = 12, DE = 16 and BC = 21. How long is EF?',
      a: '28',
      steps: [
        'The scale factor from ABC to DEF is DE ÷ AB = 16/12 = 4/3.',
        'EF = BC × 4/3 = 21 × 4/3 = 28.',
        'Answer: 28',
      ],
    },
    {
      q: 'Two similar figures have matching sides of 8 cm and 9 cm. What is the ratio of the second side to the first? Give a fraction or whole number.',
      a: '9/8',
      form: 'fraction',
      steps: ['Ratio = 9/8.', 'Simplify: 9/8.', 'Answer: 9/8'],
    },
    {
      q: 'Two similar figures have matching sides of 12 cm and 32 cm. What is the ratio of the second side to the first? Give a fraction or whole number.',
      a: '8/3',
      form: 'fraction',
      steps: ['Ratio = 32/12.', 'Simplify: 8/3.', 'Answer: 8/3'],
    },
    {
      q: 'Two similar figures have matching sides of 14 cm and 18 cm. What is the ratio of the second side to the first? Give a fraction or whole number.',
      a: '9/7',
      form: 'fraction',
      steps: ['Ratio = 18/14.', 'Simplify: 9/7.', 'Answer: 9/7'],
    },
    {
      q: 'Two similar figures have matching sides of 6 cm and 48 cm. What is the ratio of the second side to the first? Give a fraction or whole number.',
      a: '8',
      steps: ['Ratio = 48/6.', 'That is 8.', 'Answer: 8'],
    },
    {
      q: 'A poster is 12 centimeters long and 16 centimeters wide. A larger poster is similar to it and is 24 meters long. How many meters wide is the larger poster?',
      a: '32',
      steps: [
        'The ratio of length to width is 12:16 = 3:4, whatever the unit.',
        'So a similar poster 24 long is 32 wide. The answer is in meters, because the larger poster is measured in meters.',
        'Answer: 32',
      ],
    },
    {
      q: 'A poster is 9 feet long and 15 feet wide. A larger poster is similar to it and is 15 yards long. How many yards wide is the larger poster?',
      a: '25',
      steps: [
        'The ratio of length to width is 9:15 = 3:5, whatever the unit.',
        'So a similar poster 15 long is 25 wide. The answer is in yards, because the larger poster is measured in yards.',
        'Answer: 25',
      ],
    },
    {
      q: 'A poster is 16 inches long and 20 inches wide. A larger poster is similar to it and is 8 feet long. How many feet wide is the larger poster?',
      a: '10',
      steps: [
        'The ratio of length to width is 16:20 = 4:5, whatever the unit.',
        'So a similar poster 8 long is 10 wide. The answer is in feet, because the larger poster is measured in feet.',
        'Answer: 10',
      ],
    },
    {
      q: 'A poster is 30 inches long and 36 inches wide. A larger poster is similar to it and is 40 feet long. How many feet wide is the larger poster?',
      a: '48',
      steps: [
        'The ratio of length to width is 30:36 = 5:6, whatever the unit.',
        'So a similar poster 40 long is 48 wide. The answer is in feet, because the larger poster is measured in feet.',
        'Answer: 48',
      ],
    },
    {
      q: 'A poster is 15 feet long and 18 feet wide. A larger poster is similar to it and is 40 yards long. How many yards wide is the larger poster?',
      a: '48',
      steps: [
        'The ratio of length to width is 15:18 = 5:6, whatever the unit.',
        'So a similar poster 40 long is 48 wide. The answer is in yards, because the larger poster is measured in yards.',
        'Answer: 48',
      ],
    },
    {
      q: 'A poster is 12 centimeters long and 20 centimeters wide. A larger poster is similar to it and is 9 meters long. How many meters wide is the larger poster?',
      a: '15',
      steps: [
        'The ratio of length to width is 12:20 = 3:5, whatever the unit.',
        'So a similar poster 9 long is 15 wide. The answer is in meters, because the larger poster is measured in meters.',
        'Answer: 15',
      ],
    },
    {
      q: 'Two similar triangles have corresponding sides in the ratio 5 : 2. The second triangle has an area of 16. What is the area of the first?',
      a: '100',
      steps: ['The areas are in the ratio 5² : 2² = 25 : 4.', '16 × 25/4 = 100.', 'Answer: 100'],
    },
    {
      q: 'Two similar triangles have corresponding sides in the ratio 5 : 2. The second triangle has an area of 24. What is the area of the first?',
      a: '150',
      steps: ['The areas are in the ratio 5² : 2² = 25 : 4.', '24 × 25/4 = 150.', 'Answer: 150'],
    },
    {
      q: 'Two similar triangles have corresponding sides in the ratio 4 : 3. The second triangle has an area of 36. What is the area of the first?',
      a: '64',
      steps: ['The areas are in the ratio 4² : 3² = 16 : 9.', '36 × 16/9 = 64.', 'Answer: 64'],
    },
    {
      q: 'Two similar triangles have corresponding sides in the ratio 3 : 1. The second triangle has an area of 6. What is the area of the first?',
      a: '54',
      steps: ['The areas are in the ratio 3² : 1² = 9 : 1.', '6 × 9/1 = 54.', 'Answer: 54'],
    },
    {
      q: 'Two similar triangles have corresponding sides in the ratio 3 : 4. The second triangle has an area of 48. What is the area of the first?',
      a: '27',
      steps: ['The areas are in the ratio 3² : 4² = 9 : 16.', '48 × 9/16 = 27.', 'Answer: 27'],
    },
    {
      q: 'Two similar triangles have corresponding sides in the ratio 2 : 3. The second triangle has an area of 36. What is the area of the first?',
      a: '16',
      steps: ['The areas are in the ratio 2² : 3² = 4 : 9.', '36 × 4/9 = 16.', 'Answer: 16'],
    },
    {
      q: 'In triangle ABC, D is on AB and E is on AC with DE parallel to BC. AD = 8, DB = 3 and BC = 11. How long is DE?',
      a: '8',
      steps: [
        'DE is parallel to BC, so triangle ADE is similar to triangle ABC.',
        'AB = 8 + 3 = 11, and DE ÷ BC = AD ÷ AB = 8/11.',
        'DE = 11 × 8/11 = 8.',
        'Answer: 8',
      ],
    },
    {
      q: 'In triangle ABC, D is on AB and E is on AC with DE parallel to BC. AD = 6, DB = 1 and BC = 21. How long is DE?',
      a: '18',
      steps: [
        'DE is parallel to BC, so triangle ADE is similar to triangle ABC.',
        'AB = 6 + 1 = 7, and DE ÷ BC = AD ÷ AB = 6/7.',
        'DE = 21 × 6/7 = 18.',
        'Answer: 18',
      ],
    },
    {
      q: 'In triangle ABC, D is on AB and E is on AC with DE parallel to BC. AD = 4, DB = 6 and BC = 40. How long is DE?',
      a: '16',
      steps: [
        'DE is parallel to BC, so triangle ADE is similar to triangle ABC.',
        'AB = 4 + 6 = 10, and DE ÷ BC = AD ÷ AB = 4/10.',
        'DE = 40 × 4/10 = 16.',
        'Answer: 16',
      ],
    },
    {
      q: 'In triangle ABC, D is on AB and E is on AC with DE parallel to BC. AD = 9, DB = 6 and BC = 45. How long is DE?',
      a: '27',
      steps: [
        'DE is parallel to BC, so triangle ADE is similar to triangle ABC.',
        'AB = 9 + 6 = 15, and DE ÷ BC = AD ÷ AB = 9/15.',
        'DE = 45 × 9/15 = 27.',
        'Answer: 27',
      ],
    },
    {
      q: 'In triangle ABC, D is on AB and E is on AC with DE parallel to BC. AD = 7, DB = 5 and BC = 48. How long is DE?',
      a: '28',
      steps: [
        'DE is parallel to BC, so triangle ADE is similar to triangle ABC.',
        'AB = 7 + 5 = 12, and DE ÷ BC = AD ÷ AB = 7/12.',
        'DE = 48 × 7/12 = 28.',
        'Answer: 28',
      ],
    },
    {
      q: 'In triangle ABC, D is on AB and E is on AC with DE parallel to BC. AD = 8, DB = 1 and BC = 36. How long is DE?',
      a: '32',
      steps: [
        'DE is parallel to BC, so triangle ADE is similar to triangle ABC.',
        'AB = 8 + 1 = 9, and DE ÷ BC = AD ÷ AB = 8/9.',
        'DE = 36 × 8/9 = 32.',
        'Answer: 32',
      ],
    },
    {
      q: 'Two similar triangles have sides in the ratio (x + 8) to 3 = 84 to 9. What is x?',
      a: '20',
      steps: [
        'Set up the proportion: (x + 8)/3 = 84/9.',
        '84/9 = 28/3, so x + 8 = 28.',
        'x = 20.',
        'Answer: 20',
      ],
    },
    {
      q: 'Two similar triangles have sides in the ratio (x + 4) to 4 = 92 to 16. What is x?',
      a: '19',
      steps: [
        'Set up the proportion: (x + 4)/4 = 92/16.',
        '92/16 = 23/4, so x + 4 = 23.',
        'x = 19.',
        'Answer: 19',
      ],
    },
    {
      q: 'Two similar triangles have sides in the ratio (x + 1) to 6 = 15 to 30. What is x?',
      a: '2',
      steps: [
        'Set up the proportion: (x + 1)/6 = 15/30.',
        '15/30 = 3/6, so x + 1 = 3.',
        'x = 2.',
        'Answer: 2',
      ],
    },
    {
      q: 'Two similar triangles have sides in the ratio (x + 2) to 3 = 105 to 15. What is x?',
      a: '19',
      steps: [
        'Set up the proportion: (x + 2)/3 = 105/15.',
        '105/15 = 21/3, so x + 2 = 21.',
        'x = 19.',
        'Answer: 19',
      ],
    },
    {
      q: 'Two similar triangles have sides in the ratio (x + 5) to 4 = 30 to 12. What is x?',
      a: '5',
      steps: [
        'Set up the proportion: (x + 5)/4 = 30/12.',
        '30/12 = 10/4, so x + 5 = 10.',
        'x = 5.',
        'Answer: 5',
      ],
    },
    {
      q: 'A 12-foot post casts a 16-foot shadow. At the same time a nearby lamp post casts a 12-foot shadow. How tall is the lamp post, in feet?',
      a: '9',
      steps: [
        'The sun makes two similar right triangles, so height ÷ shadow is the same for both.',
        '12/16 = h/12, so h = 12 × 12/16.',
        'h = 9.',
        'Answer: 9',
      ],
    },
    {
      q: 'A 6-foot post casts a 15-foot shadow. At the same time a nearby flagpole casts a 25-foot shadow. How tall is the flagpole, in feet?',
      a: '10',
      steps: [
        'The sun makes two similar right triangles, so height ÷ shadow is the same for both.',
        '6/15 = h/25, so h = 25 × 6/15.',
        'h = 10.',
        'Answer: 10',
      ],
    },
    {
      q: 'A 10-foot post casts a 25-foot shadow. At the same time a nearby flagpole casts a 30-foot shadow. How tall is the flagpole, in feet?',
      a: '12',
      steps: [
        'The sun makes two similar right triangles, so height ÷ shadow is the same for both.',
        '10/25 = h/30, so h = 30 × 10/25.',
        'h = 12.',
        'Answer: 12',
      ],
    },
    {
      q: 'A 12-foot post casts a 28-foot shadow. At the same time a nearby lamp post casts a 42-foot shadow. How tall is the lamp post, in feet?',
      a: '18',
      steps: [
        'The sun makes two similar right triangles, so height ÷ shadow is the same for both.',
        '12/28 = h/42, so h = 42 × 12/28.',
        'h = 18.',
        'Answer: 18',
      ],
    },
    {
      q: 'A 12-foot post casts a 32-foot shadow. At the same time a nearby building casts a 16-foot shadow. How tall is the building, in feet?',
      a: '6',
      steps: [
        'The sun makes two similar right triangles, so height ÷ shadow is the same for both.',
        '12/32 = h/16, so h = 16 × 12/32.',
        'h = 6.',
        'Answer: 6',
      ],
    },
    {
      q: 'A triangle has sides 4, 5 and 7. A similar triangle is made by scaling every side by 2/1. What is the perimeter of the new triangle?',
      a: '32',
      steps: [
        'Perimeter of the first triangle: 4 + 5 + 7 = 16.',
        'Perimeters scale by the same factor: 16 × 2/1 = 32.',
        'Answer: 32',
      ],
    },
    {
      q: 'A triangle has sides 5, 8 and 12. A similar triangle is made by scaling every side by 2/1. What is the perimeter of the new triangle?',
      a: '50',
      steps: [
        'Perimeter of the first triangle: 5 + 8 + 12 = 25.',
        'Perimeters scale by the same factor: 25 × 2/1 = 50.',
        'Answer: 50',
      ],
    },
    {
      q: 'A triangle has sides 2, 5 and 5. A similar triangle is made by scaling every side by 3/1. What is the perimeter of the new triangle?',
      a: '36',
      steps: [
        'Perimeter of the first triangle: 2 + 5 + 5 = 12.',
        'Perimeters scale by the same factor: 12 × 3/1 = 36.',
        'Answer: 36',
      ],
    },
    {
      q: 'Two similar figures have areas 20 and 45. A side of the smaller figure is 6. How long is the matching side of the larger figure?',
      a: '9',
      steps: [
        'The area ratio is 45/20 = 9/4, so the scale factor is √(9/4) = 3/2.',
        '6 × 3/2 = 9.',
        'Answer: 9',
      ],
    },
    {
      q: 'Two similar figures have areas 3 and 27. A side of the smaller figure is 2. How long is the matching side of the larger figure?',
      a: '6',
      steps: [
        'The area ratio is 27/3 = 9/1, so the scale factor is √(9/1) = 3/1.',
        '2 × 3/1 = 6.',
        'Answer: 6',
      ],
    },
    {
      q: 'Two similar figures have areas 5 and 20. A side of the smaller figure is 5. How long is the matching side of the larger figure?',
      a: '10',
      steps: [
        'The area ratio is 20/5 = 4/1, so the scale factor is √(4/1) = 2/1.',
        '5 × 2/1 = 10.',
        'Answer: 10',
      ],
    },
  ],
  circleeq: [
    {
      q: 'A circle has the equation (x − 9)² + (y − 8)² = 36. What is the y-coordinate of its center?',
      a: '8',
      steps: [
        'The equation of a circle is (x − h)² + (y − k)² = r², with centre (h, k).',
        'Take the opposite of the number added to or taken from y: the y-coordinate is 8.',
        'Answer: 8',
      ],
    },
    {
      q: 'A circle has the equation (x + 3)² + (y + 7)² = 49. What is the x-coordinate of its center?',
      a: '-3',
      steps: [
        'The equation of a circle is (x − h)² + (y − k)² = r², with centre (h, k).',
        'Take the opposite of the number added to or taken from x: the x-coordinate is −3.',
        'Answer: −3',
      ],
    },
    {
      q: 'A circle has the equation (x + 4)² + (y − 8)² = 144. What is the y-coordinate of its center?',
      a: '8',
      steps: [
        'The equation of a circle is (x − h)² + (y − k)² = r², with centre (h, k).',
        'Take the opposite of the number added to or taken from y: the y-coordinate is 8.',
        'Answer: 8',
      ],
    },
    {
      q: 'A circle has the equation (x + 3)² + (y + 6)² = 81. What is the x-coordinate of its center?',
      a: '-3',
      steps: [
        'The equation of a circle is (x − h)² + (y − k)² = r², with centre (h, k).',
        'Take the opposite of the number added to or taken from x: the x-coordinate is −3.',
        'Answer: −3',
      ],
    },
    {
      q: 'A circle has the equation (x − 7)² + (y − 5)² = 121. What is the x-coordinate of its center?',
      a: '7',
      steps: [
        'The equation of a circle is (x − h)² + (y − k)² = r², with centre (h, k).',
        'Take the opposite of the number added to or taken from x: the x-coordinate is 7.',
        'Answer: 7',
      ],
    },
    {
      q: 'A circle has the equation (x + 1)² + (y − 7)² = 25. What is the x-coordinate of its center?',
      a: '-1',
      steps: [
        'The equation of a circle is (x − h)² + (y − k)² = r², with centre (h, k).',
        'Take the opposite of the number added to or taken from x: the x-coordinate is −1.',
        'Answer: −1',
      ],
    },
    {
      q: 'A circle has its center at (−8, 2) and a radius of 10. In its equation (x + 8)² + (y − 2)² = c, what is c?',
      a: '100',
      steps: [
        'In (x − h)² + (y − k)² = r², the right side is the radius squared.',
        'c = 10² = 100.',
        'Answer: 100',
      ],
    },
    {
      q: 'A circle has its center at (−2, 8) and a radius of 8. In its equation (x + 2)² + (y − 8)² = c, what is c?',
      a: '64',
      steps: [
        'In (x − h)² + (y − k)² = r², the right side is the radius squared.',
        'c = 8² = 64.',
        'Answer: 64',
      ],
    },
    {
      q: 'A circle has its center at (1, 8) and a radius of 4. In its equation (x − 1)² + (y − 8)² = c, what is c?',
      a: '16',
      steps: [
        'In (x − h)² + (y − k)² = r², the right side is the radius squared.',
        'c = 4² = 16.',
        'Answer: 16',
      ],
    },
    {
      q: 'A circle has its center at (6, 8) and a radius of 12. In its equation (x − 6)² + (y − 8)² = c, what is c?',
      a: '144',
      steps: [
        'In (x − h)² + (y − k)² = r², the right side is the radius squared.',
        'c = 12² = 144.',
        'Answer: 144',
      ],
    },
    {
      q: 'A circle has its center at (5, −2) and a radius of 10. In its equation (x − 5)² + (y + 2)² = c, what is c?',
      a: '100',
      steps: [
        'In (x − h)² + (y − k)² = r², the right side is the radius squared.',
        'c = 10² = 100.',
        'Answer: 100',
      ],
    },
    {
      q: 'A circle has the equation (x − 3)² + (y + 8)² = 49. What is its radius?',
      a: '7',
      steps: ['The number on the right side is r².', 'r² = 49, so r = 7.', 'Answer: 7'],
    },
    {
      q: 'A circle has the equation (x − 3)² + (y + 9)² = 9. What is its radius?',
      a: '3',
      steps: ['The number on the right side is r².', 'r² = 9, so r = 3.', 'Answer: 3'],
    },
    {
      q: 'A circle has the equation (x − 3)² + (y + 4)² = 196. What is its radius?',
      a: '14',
      steps: ['The number on the right side is r².', 'r² = 196, so r = 14.', 'Answer: 14'],
    },
    {
      q: 'A circle has the equation (x − 8)² + (y + 5)² = 144. What is its radius?',
      a: '12',
      steps: ['The number on the right side is r².', 'r² = 144, so r = 12.', 'Answer: 12'],
    },
    {
      q: 'A circle has the equation (x − 6)² + (y − 4)² = 144. What is its radius?',
      a: '12',
      steps: ['The number on the right side is r².', 'r² = 144, so r = 12.', 'Answer: 12'],
    },
    {
      q: 'A circle has the equation (x + 1)² + (y − 1)² = 169. Is the point (−13, 6) inside the circle (1), on the circle (2) or outside the circle (3)?',
      a: '2',
      steps: [
        'Distance² from the center (−1, 1) to the point: (−12)² + (5)² = 169.',
        'Compare with r² = 169: equal, so the point is on the circle.',
        'Answer: 2',
      ],
    },
    {
      q: 'A circle has the equation (x − 5)² + (y + 4)² = 1156. Is the point (−11, −33) inside the circle (1), on the circle (2) or outside the circle (3)?',
      a: '1',
      steps: [
        'Distance² from the center (5, −4) to the point: (−16)² + (−29)² = 1097.',
        'Compare with r² = 1156: smaller, so the point is inside.',
        'Answer: 1',
      ],
    },
    {
      q: 'A circle has the equation (x + 5)² + (y + 6)² = 841. Is the point (−26, −27) inside the circle (1), on the circle (2) or outside the circle (3)?',
      a: '3',
      steps: [
        'Distance² from the center (−5, −6) to the point: (−21)² + (−21)² = 882.',
        'Compare with r² = 841: larger, so the point is outside.',
        'Answer: 3',
      ],
    },
    {
      q: 'A circle has the equation (x + 6)² + (y − 4)² = 289. Is the point (−14, −12) inside the circle (1), on the circle (2) or outside the circle (3)?',
      a: '3',
      steps: [
        'Distance² from the center (−6, 4) to the point: (−8)² + (−16)² = 320.',
        'Compare with r² = 289: larger, so the point is outside.',
        'Answer: 3',
      ],
    },
    {
      q: 'A circle has the equation (x + 2)² + (y + 1)² = 3364. Is the point (−44, −40) inside the circle (1), on the circle (2) or outside the circle (3)?',
      a: '1',
      steps: [
        'Distance² from the center (−2, −1) to the point: (−42)² + (−39)² = 3285.',
        'Compare with r² = 3364: smaller, so the point is inside.',
        'Answer: 1',
      ],
    },
    {
      q: 'A circle has the equation (x + 3)² + (y − 6)² = 625. Is the point (21, −1) inside the circle (1), on the circle (2) or outside the circle (3)?',
      a: '2',
      steps: [
        'Distance² from the center (−3, 6) to the point: (24)² + (−7)² = 625.',
        'Compare with r² = 625: equal, so the point is on the circle.',
        'Answer: 2',
      ],
    },
    {
      q: 'The endpoints of a diameter of a circle are (−6, 7) and (8, 3). What is the y-coordinate of the center?',
      a: '5',
      steps: [
        'The center of a circle is the midpoint of a diameter.',
        '(7 + 3) ÷ 2 = 5.',
        'Answer: 5',
      ],
      fig: {
        kind: 'grid',
        x: [-7, 9],
        y: [-1, 8],
        pts: [
          {
            at: [-6, 7],
            label: '(−6, 7)',
          },
          {
            at: [8, 3],
            label: '(8, 3)',
          },
        ],
        lines: [
          {
            pts: [
              [-6, 7],
              [8, 3],
            ],
          },
        ],
      },
    },
    {
      q: 'The endpoints of a diameter of a circle are (1, 3) and (−3, 3). What is the x-coordinate of the center?',
      a: '-1',
      steps: [
        'The center of a circle is the midpoint of a diameter.',
        '(1 + −3) ÷ 2 = −1.',
        'Answer: −1',
      ],
      fig: {
        kind: 'grid',
        x: [-4, 2],
        y: [-1, 4],
        pts: [
          {
            at: [1, 3],
            label: '(1, 3)',
          },
          {
            at: [-3, 3],
            label: '(−3, 3)',
          },
        ],
        lines: [
          {
            pts: [
              [1, 3],
              [-3, 3],
            ],
          },
        ],
      },
    },
    {
      q: 'The endpoints of a diameter of a circle are (5, 6) and (−7, 2). What is the x-coordinate of the center?',
      a: '-1',
      steps: [
        'The center of a circle is the midpoint of a diameter.',
        '(5 + −7) ÷ 2 = −1.',
        'Answer: −1',
      ],
      fig: {
        kind: 'grid',
        x: [-8, 6],
        y: [-1, 7],
        pts: [
          {
            at: [5, 6],
            label: '(5, 6)',
          },
          {
            at: [-7, 2],
            label: '(−7, 2)',
          },
        ],
        lines: [
          {
            pts: [
              [5, 6],
              [-7, 2],
            ],
          },
        ],
      },
    },
    {
      q: 'The endpoints of a diameter of a circle are (3, −5) and (−9, 9). What is the x-coordinate of the center?',
      a: '-3',
      steps: [
        'The center of a circle is the midpoint of a diameter.',
        '(3 + −9) ÷ 2 = −3.',
        'Answer: −3',
      ],
      fig: {
        kind: 'grid',
        x: [-10, 4],
        y: [-6, 10],
        pts: [
          {
            at: [3, -5],
            label: '(3, −5)',
          },
          {
            at: [-9, 9],
            label: '(−9, 9)',
          },
        ],
        lines: [
          {
            pts: [
              [3, -5],
              [-9, 9],
            ],
          },
        ],
      },
    },
    {
      q: 'The endpoints of a diameter of a circle are (5, 4) and (−9, −8). What is the y-coordinate of the center?',
      a: '-2',
      steps: [
        'The center of a circle is the midpoint of a diameter.',
        '(4 + −8) ÷ 2 = −2.',
        'Answer: −2',
      ],
      fig: {
        kind: 'grid',
        x: [-10, 6],
        y: [-9, 5],
        pts: [
          {
            at: [5, 4],
            label: '(5, 4)',
          },
          {
            at: [-9, -8],
            label: '(−9, −8)',
          },
        ],
        lines: [
          {
            pts: [
              [5, 4],
              [-9, -8],
            ],
          },
        ],
      },
    },
    {
      q: 'The endpoints of a diameter of a circle are (6, −3) and (−6, −7). What is the y-coordinate of the center?',
      a: '-5',
      steps: [
        'The center of a circle is the midpoint of a diameter.',
        '(−3 + −7) ÷ 2 = −5.',
        'Answer: −5',
      ],
      fig: {
        kind: 'grid',
        x: [-7, 7],
        y: [-8, 1],
        pts: [
          {
            at: [6, -3],
            label: '(6, −3)',
          },
          {
            at: [-6, -7],
            label: '(−6, −7)',
          },
        ],
        lines: [
          {
            pts: [
              [6, -3],
              [-6, -7],
            ],
          },
        ],
      },
    },
    {
      q: 'On a map, each unit is 1 mile. A radio tower is at (6, 3) and a farm is at (−26, −57). How many miles is the farm from the tower in a straight line?',
      a: '68',
      steps: [
        'The horizontal difference is 32 and the vertical difference is 60.',
        'Distance = √(32² + 60²) = √4624 = 68.',
        'Answer: 68',
      ],
      fig: {
        kind: 'grid',
        x: [-27, 7],
        y: [-58, 4],
        pts: [
          {
            at: [6, 3],
            label: 'Tower (6, 3)',
          },
          {
            at: [-26, -57],
            label: 'Farm (−26, −57)',
          },
        ],
        lines: [
          {
            pts: [
              [6, 3],
              [-26, -57],
            ],
          },
        ],
      },
    },
    {
      q: 'On a map, each unit is 1 mile. A radio tower is at (0, 2) and a farm is at (−8, −13). How many miles is the farm from the tower in a straight line?',
      a: '17',
      steps: [
        'The horizontal difference is 8 and the vertical difference is 15.',
        'Distance = √(8² + 15²) = √289 = 17.',
        'Answer: 17',
      ],
      fig: {
        kind: 'grid',
        x: [-9, 1],
        y: [-14, 3],
        pts: [
          {
            at: [0, 2],
            label: 'Tower (0, 2)',
          },
          {
            at: [-8, -13],
            label: 'Farm (−8, −13)',
          },
        ],
        lines: [
          {
            pts: [
              [0, 2],
              [-8, -13],
            ],
          },
        ],
      },
    },
    {
      q: 'On a map, each unit is 1 mile. A radio tower is at (1, 3) and a farm is at (10, −37). How many miles is the farm from the tower in a straight line?',
      a: '41',
      steps: [
        'The horizontal difference is 9 and the vertical difference is 40.',
        'Distance = √(9² + 40²) = √1681 = 41.',
        'Answer: 41',
      ],
      fig: {
        kind: 'grid',
        x: [-1, 11],
        y: [-38, 4],
        pts: [
          {
            at: [1, 3],
            label: 'Tower (1, 3)',
          },
          {
            at: [10, -37],
            label: 'Farm (10, −37)',
          },
        ],
        lines: [
          {
            pts: [
              [1, 3],
              [10, -37],
            ],
          },
        ],
      },
    },
    {
      q: 'On a map, each unit is 1 mile. A radio tower is at (2, −2) and a farm is at (11, 38). How many miles is the farm from the tower in a straight line?',
      a: '41',
      steps: [
        'The horizontal difference is 9 and the vertical difference is 40.',
        'Distance = √(9² + 40²) = √1681 = 41.',
        'Answer: 41',
      ],
      fig: {
        kind: 'grid',
        x: [-1, 12],
        y: [-3, 39],
        pts: [
          {
            at: [2, -2],
            label: 'Tower (2, −2)',
          },
          {
            at: [11, 38],
            label: 'Farm (11, 38)',
          },
        ],
        lines: [
          {
            pts: [
              [2, -2],
              [11, 38],
            ],
          },
        ],
      },
    },
    {
      q: 'On a map, each unit is 1 mile. A radio tower is at (4, 7) and a farm is at (−20, −11). How many miles is the farm from the tower in a straight line?',
      a: '30',
      steps: [
        'The horizontal difference is 24 and the vertical difference is 18.',
        'Distance = √(24² + 18²) = √900 = 30.',
        'Answer: 30',
      ],
      fig: {
        kind: 'grid',
        x: [-21, 5],
        y: [-12, 8],
        pts: [
          {
            at: [4, 7],
            label: 'Tower (4, 7)',
          },
          {
            at: [-20, -11],
            label: 'Farm (−20, −11)',
          },
        ],
        lines: [
          {
            pts: [
              [4, 7],
              [-20, -11],
            ],
          },
        ],
      },
    },
    {
      q: 'On a map, each unit is 1 mile. A radio tower is at (−1, −4) and a farm is at (59, −36). How many miles is the farm from the tower in a straight line?',
      a: '68',
      steps: [
        'The horizontal difference is 60 and the vertical difference is 32.',
        'Distance = √(60² + 32²) = √4624 = 68.',
        'Answer: 68',
      ],
      fig: {
        kind: 'grid',
        x: [-2, 60],
        y: [-37, 1],
        pts: [
          {
            at: [-1, -4],
            label: 'Tower (−1, −4)',
          },
          {
            at: [59, -36],
            label: 'Farm (59, −36)',
          },
        ],
        lines: [
          {
            pts: [
              [-1, -4],
              [59, -36],
            ],
          },
        ],
      },
    },
    {
      q: 'A radio tower at (4, 4) has a signal range of 56 miles. Each unit on the map is 1 mile. Is a farm at (44, −38) inside the range? Answer 1 for yes, 0 for no.',
      a: '0',
      steps: [
        'Distance = √(40² + 42²) = 58 miles.',
        '58 is more than 56, so the farm is outside the range.',
        'Answer: 0',
      ],
    },
    {
      q: 'A radio tower at (6, 4) has a signal range of 31 miles. Each unit on the map is 1 mile. Is a farm at (−10, −26) inside the range? Answer 1 for yes, 0 for no.',
      a: '0',
      steps: [
        'Distance = √(16² + 30²) = 34 miles.',
        '34 is more than 31, so the farm is outside the range.',
        'Answer: 0',
      ],
    },
    {
      q: 'A radio tower at (7, 2) has a signal range of 50 miles. Each unit on the map is 1 mile. Is a farm at (52, −26) inside the range? Answer 1 for yes, 0 for no.',
      a: '0',
      steps: [
        'Distance = √(45² + 28²) = 53 miles.',
        '53 is more than 50, so the farm is outside the range.',
        'Answer: 0',
      ],
    },
    {
      q: 'A radio tower at (8, 3) has a signal range of 36 miles. Each unit on the map is 1 mile. Is a farm at (−8, −27) inside the range? Answer 1 for yes, 0 for no.',
      a: '1',
      steps: [
        'Distance = √(16² + 30²) = 34 miles.',
        '34 is not more than 36, so the farm is inside the range.',
        'Answer: 1',
      ],
    },
    {
      q: 'The endpoints of a diameter are (0, 5) and (12, −1). In the equation of the circle, what number is on the right side (r²)?',
      a: '45',
      steps: [
        'The radius is half the diameter, so r² = ((12)² + (6)²) ÷ 4.',
        '(144 + 36) ÷ 4 = 45.',
        'Answer: 45',
      ],
      fig: {
        kind: 'grid',
        x: [-1, 13],
        y: [-2, 6],
        pts: [
          {
            at: [0, 5],
            label: '(0, 5)',
          },
          {
            at: [12, -1],
            label: '(12, −1)',
          },
        ],
        lines: [
          {
            pts: [
              [0, 5],
              [12, -1],
            ],
          },
        ],
      },
    },
    {
      q: 'The endpoints of a diameter are (−3, 5) and (3, 9). In the equation of the circle, what number is on the right side (r²)?',
      a: '13',
      steps: [
        'The radius is half the diameter, so r² = ((6)² + (4)²) ÷ 4.',
        '(36 + 16) ÷ 4 = 13.',
        'Answer: 13',
      ],
      fig: {
        kind: 'grid',
        x: [-4, 4],
        y: [-1, 10],
        pts: [
          {
            at: [-3, 5],
            label: '(−3, 5)',
          },
          {
            at: [3, 9],
            label: '(3, 9)',
          },
        ],
        lines: [
          {
            pts: [
              [-3, 5],
              [3, 9],
            ],
          },
        ],
      },
    },
    {
      q: 'The endpoints of a diameter are (−2, 3) and (−4, −9). In the equation of the circle, what number is on the right side (r²)?',
      a: '37',
      steps: [
        'The radius is half the diameter, so r² = ((2)² + (12)²) ÷ 4.',
        '(4 + 144) ÷ 4 = 37.',
        'Answer: 37',
      ],
      fig: {
        kind: 'grid',
        x: [-5, 1],
        y: [-10, 4],
        pts: [
          {
            at: [-2, 3],
            label: '(−2, 3)',
          },
          {
            at: [-4, -9],
            label: '(−4, −9)',
          },
        ],
        lines: [
          {
            pts: [
              [-2, 3],
              [-4, -9],
            ],
          },
        ],
      },
    },
    {
      q: 'The endpoints of a diameter are (4, 4) and (12, −10). In the equation of the circle, what number is on the right side (r²)?',
      a: '65',
      steps: [
        'The radius is half the diameter, so r² = ((8)² + (14)²) ÷ 4.',
        '(64 + 196) ÷ 4 = 65.',
        'Answer: 65',
      ],
      fig: {
        kind: 'grid',
        x: [-1, 13],
        y: [-11, 5],
        pts: [
          {
            at: [4, 4],
            label: '(4, 4)',
          },
          {
            at: [12, -10],
            label: '(12, −10)',
          },
        ],
        lines: [
          {
            pts: [
              [4, 4],
              [12, -10],
            ],
          },
        ],
      },
    },
    {
      q: 'A circle has its center at (2, 2) and passes through the point (−1, 4). What number is on the right side of its equation (r²)?',
      a: '13',
      steps: [
        'r² is the squared distance from the center to the point: (−3)² + (2)² = 9 + 4 = 13.',
        'Answer: 13',
      ],
      fig: {
        kind: 'grid',
        x: [-2, 3],
        y: [-1, 5],
        pts: [
          {
            at: [2, 2],
            label: 'Center (2, 2)',
          },
          {
            at: [-1, 4],
            label: '(−1, 4)',
          },
        ],
        lines: [
          {
            pts: [
              [2, 2],
              [-1, 4],
            ],
          },
        ],
      },
    },
    {
      q: 'A circle has its center at (6, 5) and passes through the point (2, 10). What number is on the right side of its equation (r²)?',
      a: '41',
      steps: [
        'r² is the squared distance from the center to the point: (−4)² + (5)² = 16 + 25 = 41.',
        'Answer: 41',
      ],
      fig: {
        kind: 'grid',
        x: [-1, 7],
        y: [-1, 11],
        pts: [
          {
            at: [6, 5],
            label: 'Center (6, 5)',
          },
          {
            at: [2, 10],
            label: '(2, 10)',
          },
        ],
        lines: [
          {
            pts: [
              [6, 5],
              [2, 10],
            ],
          },
        ],
      },
    },
    {
      q: 'A circle has its center at (4, 3) and passes through the point (−2, 4). What number is on the right side of its equation (r²)?',
      a: '37',
      steps: [
        'r² is the squared distance from the center to the point: (−6)² + (1)² = 36 + 1 = 37.',
        'Answer: 37',
      ],
      fig: {
        kind: 'grid',
        x: [-3, 5],
        y: [-1, 5],
        pts: [
          {
            at: [4, 3],
            label: 'Center (4, 3)',
          },
          {
            at: [-2, 4],
            label: '(−2, 4)',
          },
        ],
        lines: [
          {
            pts: [
              [4, 3],
              [-2, 4],
            ],
          },
        ],
      },
    },
    {
      q: 'A circle has its center at (4, 2) and passes through the point (6, 8). What number is on the right side of its equation (r²)?',
      a: '40',
      steps: [
        'r² is the squared distance from the center to the point: (2)² + (6)² = 4 + 36 = 40.',
        'Answer: 40',
      ],
      fig: {
        kind: 'grid',
        x: [-1, 7],
        y: [-1, 9],
        pts: [
          {
            at: [4, 2],
            label: 'Center (4, 2)',
          },
          {
            at: [6, 8],
            label: '(6, 8)',
          },
        ],
        lines: [
          {
            pts: [
              [4, 2],
              [6, 8],
            ],
          },
        ],
      },
    },
    {
      q: 'A circle has the equation (x + 6)² + (y + 4)² = 100. Is the point (−12, −12) inside the circle (1), on the circle (2) or outside the circle (3)?',
      a: '2',
      steps: [
        'Distance² from the center (−6, −4) to the point: (−6)² + (−8)² = 100.',
        'Compare with r² = 100: equal, so the point is on the circle.',
        'Answer: 2',
      ],
    },
    {
      q: 'A circle has the equation (x − 4)² + (y + 4)² = 1156. Is the point (34, −20) inside the circle (1), on the circle (2) or outside the circle (3)?',
      a: '2',
      steps: [
        'Distance² from the center (4, −4) to the point: (30)² + (−16)² = 1156.',
        'Compare with r² = 1156: equal, so the point is on the circle.',
        'Answer: 2',
      ],
    },
    {
      q: 'A circle has the equation (x + 6)² + (y − 2)² = 625. Is the point (−30, −5) inside the circle (1), on the circle (2) or outside the circle (3)?',
      a: '2',
      steps: [
        'Distance² from the center (−6, 2) to the point: (−24)² + (−7)² = 625.',
        'Compare with r² = 625: equal, so the point is on the circle.',
        'Answer: 2',
      ],
    },
    {
      q: 'A circle has the equation (x + 4)² + (y − 5)² = 289. Is the point (4, 20) inside the circle (1), on the circle (2) or outside the circle (3)?',
      a: '2',
      steps: [
        'Distance² from the center (−4, 5) to the point: (8)² + (15)² = 289.',
        'Compare with r² = 289: equal, so the point is on the circle.',
        'Answer: 2',
      ],
    },
  ],
  chords: [
    {
      q: 'In a circle, diameter CD is the perpendicular bisector of chord AB, and C is on arc AB. Arc AC measures 63°. What is the measure of arc AB?',
      a: '126',
      steps: [
        'The diameter bisects arc AB into arc AC and arc CB, which are equal.',
        'Arc AB = 63 + 63 = 126°.',
        'Answer: 126',
      ],
      fig: {
        kind: 'circle',
        p: {
          O: [0, 0],
          A: [-0.8910065241883678, 0.45399049973954686],
          B: [0.8910065241883678, 0.45399049973954686],
          C: [0, 1],
          D: [0, -1],
        },
        segs: [
          {
            from: 'A',
            to: 'B',
          },
          {
            from: 'C',
            to: 'D',
          },
        ],
      },
    },
    {
      q: 'In a circle, CD is a diameter and the perpendicular bisector of chord AB. Arc AC measures 64°. What is the measure of arc BD?',
      a: '116',
      steps: [
        'Arc CB is 64° because the diameter bisects the arc. Arc CBD is a semicircle, 180°.',
        'Arc BD = 180° − 64° = 116°.',
        'Answer: 116',
      ],
      fig: {
        kind: 'circle',
        p: {
          O: [0, 0],
          A: [-0.898794046299167, 0.43837114678907746],
          B: [0.898794046299167, 0.43837114678907746],
          C: [0, 1],
          D: [0, -1],
        },
        segs: [
          {
            from: 'A',
            to: 'B',
          },
          {
            from: 'C',
            to: 'D',
          },
        ],
      },
    },
    {
      q: 'In a circle, diameter CD is the perpendicular bisector of chord AB. Arc AC measures 68°. What is the measure of arc CB?',
      a: '68',
      steps: [
        'A diameter that bisects a chord also bisects its arc.',
        'So arc CB equals arc AC: 68°.',
        'Answer: 68',
      ],
      fig: {
        kind: 'circle',
        p: {
          O: [0, 0],
          A: [-0.9271838545667874, 0.37460659341591196],
          B: [0.9271838545667874, 0.37460659341591196],
          C: [0, 1],
          D: [0, -1],
        },
        segs: [
          {
            from: 'A',
            to: 'B',
          },
          {
            from: 'C',
            to: 'D',
          },
        ],
      },
    },
    {
      q: 'In a circle, CD is a diameter and the perpendicular bisector of chord AB. Arc AC measures 25°. What is the measure of arc BD?',
      a: '155',
      steps: [
        'Arc CB is 25° because the diameter bisects the arc. Arc CBD is a semicircle, 180°.',
        'Arc BD = 180° − 25° = 155°.',
        'Answer: 155',
      ],
      fig: {
        kind: 'circle',
        p: {
          O: [0, 0],
          A: [-0.42261826174069944, 0.9063077870366499],
          B: [0.42261826174069944, 0.9063077870366499],
          C: [0, 1],
          D: [0, -1],
        },
        segs: [
          {
            from: 'A',
            to: 'B',
          },
          {
            from: 'C',
            to: 'D',
          },
        ],
      },
    },
    {
      q: 'In a circle, CD is a diameter and the perpendicular bisector of chord AB. Arc AC measures 87°. What is the measure of arc BD?',
      a: '93',
      steps: [
        'Arc CB is 87° because the diameter bisects the arc. Arc CBD is a semicircle, 180°.',
        'Arc BD = 180° − 87° = 93°.',
        'Answer: 93',
      ],
      fig: {
        kind: 'circle',
        p: {
          O: [0, 0],
          A: [-0.9986295347545738, 0.052335956242943966],
          B: [0.9986295347545738, 0.052335956242943966],
          C: [0, 1],
          D: [0, -1],
        },
        segs: [
          {
            from: 'A',
            to: 'B',
          },
          {
            from: 'C',
            to: 'D',
          },
        ],
      },
    },
    {
      q: 'In a circle, CD is a diameter and the perpendicular bisector of chord AB. Arc AC measures 16°. What is the measure of arc BD?',
      a: '164',
      steps: [
        'Arc CB is 16° because the diameter bisects the arc. Arc CBD is a semicircle, 180°.',
        'Arc BD = 180° − 16° = 164°.',
        'Answer: 164',
      ],
      fig: {
        kind: 'circle',
        p: {
          O: [0, 0],
          A: [-0.27563735581699916, 0.9612616959383189],
          B: [0.27563735581699916, 0.9612616959383189],
          C: [0, 1],
          D: [0, -1],
        },
        segs: [
          {
            from: 'A',
            to: 'B',
          },
          {
            from: 'C',
            to: 'D',
          },
        ],
      },
    },
    {
      q: 'In a circle, diameter CD is the perpendicular bisector of chord AB. Arc AC measures 56°. What is the measure of arc CB?',
      a: '56',
      steps: [
        'A diameter that bisects a chord also bisects its arc.',
        'So arc CB equals arc AC: 56°.',
        'Answer: 56',
      ],
      fig: {
        kind: 'circle',
        p: {
          O: [0, 0],
          A: [-0.8290375725550417, 0.5591929034707468],
          B: [0.8290375725550417, 0.5591929034707468],
          C: [0, 1],
          D: [0, -1],
        },
        segs: [
          {
            from: 'A',
            to: 'B',
          },
          {
            from: 'C',
            to: 'D',
          },
        ],
      },
    },
    {
      q: 'In a circle, diameter CD is the perpendicular bisector of chord AB. Arc AC measures 54°. What is the measure of arc CB?',
      a: '54',
      steps: [
        'A diameter that bisects a chord also bisects its arc.',
        'So arc CB equals arc AC: 54°.',
        'Answer: 54',
      ],
      fig: {
        kind: 'circle',
        p: {
          O: [0, 0],
          A: [-0.8090169943749475, 0.5877852522924731],
          B: [0.8090169943749475, 0.5877852522924731],
          C: [0, 1],
          D: [0, -1],
        },
        segs: [
          {
            from: 'A',
            to: 'B',
          },
          {
            from: 'C',
            to: 'D',
          },
        ],
      },
    },
    {
      q: 'In a circle, CD is a diameter and the perpendicular bisector of chord AB. Arc AC measures 68°. What is the measure of arc BD?',
      a: '112',
      steps: [
        'Arc CB is 68° because the diameter bisects the arc. Arc CBD is a semicircle, 180°.',
        'Arc BD = 180° − 68° = 112°.',
        'Answer: 112',
      ],
      fig: {
        kind: 'circle',
        p: {
          O: [0, 0],
          A: [-0.9271838545667874, 0.37460659341591196],
          B: [0.9271838545667874, 0.37460659341591196],
          C: [0, 1],
          D: [0, -1],
        },
        segs: [
          {
            from: 'A',
            to: 'B',
          },
          {
            from: 'C',
            to: 'D',
          },
        ],
      },
    },
    {
      q: 'In a circle, CD is a diameter and the perpendicular bisector of chord AB. Arc AC measures 14°. What is the measure of arc BD?',
      a: '166',
      steps: [
        'Arc CB is 14° because the diameter bisects the arc. Arc CBD is a semicircle, 180°.',
        'Arc BD = 180° − 14° = 166°.',
        'Answer: 166',
      ],
      fig: {
        kind: 'circle',
        p: {
          O: [0, 0],
          A: [-0.24192189559966773, 0.9702957262759965],
          B: [0.24192189559966773, 0.9702957262759965],
          C: [0, 1],
          D: [0, -1],
        },
        segs: [
          {
            from: 'A',
            to: 'B',
          },
          {
            from: 'C',
            to: 'D',
          },
        ],
      },
    },
    {
      q: 'In a circle, diameter CD is the perpendicular bisector of chord AB, and C is on arc AB. Arc AC measures 26°. What is the measure of arc AB?',
      a: '52',
      steps: [
        'The diameter bisects arc AB into arc AC and arc CB, which are equal.',
        'Arc AB = 26 + 26 = 52°.',
        'Answer: 52',
      ],
      fig: {
        kind: 'circle',
        p: {
          O: [0, 0],
          A: [-0.4383711467890774, 0.898794046299167],
          B: [0.4383711467890774, 0.898794046299167],
          C: [0, 1],
          D: [0, -1],
        },
        segs: [
          {
            from: 'A',
            to: 'B',
          },
          {
            from: 'C',
            to: 'D',
          },
        ],
      },
    },
    {
      q: 'In a circle, diameter CD is the perpendicular bisector of chord AB, and C is on arc AB. Arc AC measures 55°. What is the measure of arc AB?',
      a: '110',
      steps: [
        'The diameter bisects arc AB into arc AC and arc CB, which are equal.',
        'Arc AB = 55 + 55 = 110°.',
        'Answer: 110',
      ],
      fig: {
        kind: 'circle',
        p: {
          O: [0, 0],
          A: [-0.8191520442889918, 0.573576436351046],
          B: [0.8191520442889918, 0.573576436351046],
          C: [0, 1],
          D: [0, -1],
        },
        segs: [
          {
            from: 'A',
            to: 'B',
          },
          {
            from: 'C',
            to: 'D',
          },
        ],
      },
    },
    {
      q: 'In a circle, diameter CD is the perpendicular bisector of chord AB, and C is on arc AB. Arc AC measures 67°. What is the measure of arc AB?',
      a: '134',
      steps: [
        'The diameter bisects arc AB into arc AC and arc CB, which are equal.',
        'Arc AB = 67 + 67 = 134°.',
        'Answer: 134',
      ],
      fig: {
        kind: 'circle',
        p: {
          O: [0, 0],
          A: [-0.9205048534524403, 0.39073112848927394],
          B: [0.9205048534524403, 0.39073112848927394],
          C: [0, 1],
          D: [0, -1],
        },
        segs: [
          {
            from: 'A',
            to: 'B',
          },
          {
            from: 'C',
            to: 'D',
          },
        ],
      },
    },
    {
      q: 'In a circle, diameter CD is the perpendicular bisector of chord AB, and C is on arc AB. Arc AC measures 83°. What is the measure of arc AB?',
      a: '166',
      steps: [
        'The diameter bisects arc AB into arc AC and arc CB, which are equal.',
        'Arc AB = 83 + 83 = 166°.',
        'Answer: 166',
      ],
      fig: {
        kind: 'circle',
        p: {
          O: [0, 0],
          A: [-0.992546151641322, 0.12186934340514749],
          B: [0.992546151641322, 0.12186934340514749],
          C: [0, 1],
          D: [0, -1],
        },
        segs: [
          {
            from: 'A',
            to: 'B',
          },
          {
            from: 'C',
            to: 'D',
          },
        ],
      },
    },
    {
      q: 'In a circle, diameter CD is the perpendicular bisector of chord AB. Arc AC measures 21°. What is the measure of arc CB?',
      a: '21',
      steps: [
        'A diameter that bisects a chord also bisects its arc.',
        'So arc CB equals arc AC: 21°.',
        'Answer: 21',
      ],
      fig: {
        kind: 'circle',
        p: {
          O: [0, 0],
          A: [-0.35836794954530027, 0.9335804264972017],
          B: [0.35836794954530027, 0.9335804264972017],
          C: [0, 1],
          D: [0, -1],
        },
        segs: [
          {
            from: 'A',
            to: 'B',
          },
          {
            from: 'C',
            to: 'D',
          },
        ],
      },
    },
    {
      q: 'In a circle, CD is a diameter and the perpendicular bisector of chord AB. Arc AC measures 55°. What is the measure of arc BD?',
      a: '125',
      steps: [
        'Arc CB is 55° because the diameter bisects the arc. Arc CBD is a semicircle, 180°.',
        'Arc BD = 180° − 55° = 125°.',
        'Answer: 125',
      ],
      fig: {
        kind: 'circle',
        p: {
          O: [0, 0],
          A: [-0.8191520442889918, 0.573576436351046],
          B: [0.8191520442889918, 0.573576436351046],
          C: [0, 1],
          D: [0, -1],
        },
        segs: [
          {
            from: 'A',
            to: 'B',
          },
          {
            from: 'C',
            to: 'D',
          },
        ],
      },
    },
    {
      q: 'A circle has a radius of 26. A chord is 24 units from the center. How long is the chord?',
      a: '20',
      steps: [
        'The perpendicular from the center bisects the chord and makes a right triangle with the radius as hypotenuse.',
        'Half the chord = √(26² − 24²) = √100 = 10.',
        'The chord is 2 × 10 = 20.',
        'Answer: 20',
      ],
    },
    {
      q: 'A circle has a radius of 39. A chord is 15 units from the center. How long is the chord?',
      a: '72',
      steps: [
        'The perpendicular from the center bisects the chord and makes a right triangle with the radius as hypotenuse.',
        'Half the chord = √(39² − 15²) = √1296 = 36.',
        'The chord is 2 × 36 = 72.',
        'Answer: 72',
      ],
    },
    {
      q: 'A circle has a radius of 30. A chord is 24 units from the center. How long is the chord?',
      a: '36',
      steps: [
        'The perpendicular from the center bisects the chord and makes a right triangle with the radius as hypotenuse.',
        'Half the chord = √(30² − 24²) = √324 = 18.',
        'The chord is 2 × 18 = 36.',
        'Answer: 36',
      ],
    },
    {
      q: 'A circle has a radius of 51. A chord is 45 units from the center. How long is the chord?',
      a: '48',
      steps: [
        'The perpendicular from the center bisects the chord and makes a right triangle with the radius as hypotenuse.',
        'Half the chord = √(51² − 45²) = √576 = 24.',
        'The chord is 2 × 24 = 48.',
        'Answer: 48',
      ],
    },
    {
      q: 'A circle has a radius of 20. A chord is 12 units from the center. How long is the chord?',
      a: '32',
      steps: [
        'The perpendicular from the center bisects the chord and makes a right triangle with the radius as hypotenuse.',
        'Half the chord = √(20² − 12²) = √256 = 16.',
        'The chord is 2 × 16 = 32.',
        'Answer: 32',
      ],
    },
    {
      q: 'A circle has a radius of 13. A chord is 12 units from the center. How long is the chord?',
      a: '10',
      steps: [
        'The perpendicular from the center bisects the chord and makes a right triangle with the radius as hypotenuse.',
        'Half the chord = √(13² − 12²) = √25 = 5.',
        'The chord is 2 × 5 = 10.',
        'Answer: 10',
      ],
    },
    {
      q: 'A chord of a circle is 80 units long and is 9 units from the center. What is the radius?',
      a: '41',
      steps: [
        'Half the chord is 40. With the distance 9 it makes a right triangle whose hypotenuse is the radius.',
        'r = √(40² + 9²) = √1681 = 41.',
        'Answer: 41',
      ],
    },
    {
      q: 'A chord of a circle is 6 units long and is 4 units from the center. What is the radius?',
      a: '5',
      steps: [
        'Half the chord is 3. With the distance 4 it makes a right triangle whose hypotenuse is the radius.',
        'r = √(3² + 4²) = √25 = 5.',
        'Answer: 5',
      ],
    },
    {
      q: 'A chord of a circle is 32 units long and is 30 units from the center. What is the radius?',
      a: '34',
      steps: [
        'Half the chord is 16. With the distance 30 it makes a right triangle whose hypotenuse is the radius.',
        'r = √(16² + 30²) = √1156 = 34.',
        'Answer: 34',
      ],
    },
    {
      q: 'A chord of a circle is 14 units long and is 24 units from the center. What is the radius?',
      a: '25',
      steps: [
        'Half the chord is 7. With the distance 24 it makes a right triangle whose hypotenuse is the radius.',
        'r = √(7² + 24²) = √625 = 25.',
        'Answer: 25',
      ],
    },
    {
      q: 'A chord of a circle is 96 units long and is 20 units from the center. What is the radius?',
      a: '52',
      steps: [
        'Half the chord is 48. With the distance 20 it makes a right triangle whose hypotenuse is the radius.',
        'r = √(48² + 20²) = √2704 = 52.',
        'Answer: 52',
      ],
    },
    {
      q: 'A chord of a circle is 42 units long and is 20 units from the center. What is the radius?',
      a: '29',
      steps: [
        'Half the chord is 21. With the distance 20 it makes a right triangle whose hypotenuse is the radius.',
        'r = √(21² + 20²) = √841 = 29.',
        'Answer: 29',
      ],
    },
    {
      q: 'A circle has a radius of 13. A chord of length 10 is drawn. How far is the chord from the center?',
      a: '12',
      steps: [
        'Half the chord is 5, and the radius is 13.',
        'Distance = √(13² − 5²) = √144 = 12.',
        'Answer: 12',
      ],
    },
    {
      q: 'A circle has a radius of 34. A chord of length 60 is drawn. How far is the chord from the center?',
      a: '16',
      steps: [
        'Half the chord is 30, and the radius is 34.',
        'Distance = √(34² − 30²) = √256 = 16.',
        'Answer: 16',
      ],
    },
    {
      q: 'A circle has a radius of 25. A chord of length 14 is drawn. How far is the chord from the center?',
      a: '24',
      steps: [
        'Half the chord is 7, and the radius is 25.',
        'Distance = √(25² − 7²) = √576 = 24.',
        'Answer: 24',
      ],
    },
    {
      q: 'A circle has a radius of 37. A chord of length 24 is drawn. How far is the chord from the center?',
      a: '35',
      steps: [
        'Half the chord is 12, and the radius is 37.',
        'Distance = √(37² − 12²) = √1225 = 35.',
        'Answer: 35',
      ],
    },
    {
      q: 'A circle has a radius of 51. A chord of length 90 is drawn. How far is the chord from the center?',
      a: '24',
      steps: [
        'Half the chord is 45, and the radius is 51.',
        'Distance = √(51² − 45²) = √576 = 24.',
        'Answer: 24',
      ],
    },
    {
      q: 'A circle has a radius of 10. A chord of length 16 is drawn. How far is the chord from the center?',
      a: '6',
      steps: [
        'Half the chord is 8, and the radius is 10.',
        'Distance = √(10² − 8²) = √36 = 6.',
        'Answer: 6',
      ],
    },
    {
      q: 'Chords AB and CD of the same circle are congruent. Arc AB measures (5x + 11)° and arc CD measures (6x + 7)°. What is x?',
      a: '4',
      steps: [
        'Congruent chords in one circle have congruent arcs.',
        '5x + 11 = 6x + 7, so x = 4.',
        'Check: both arcs are 31°.',
        'Answer: 4',
      ],
    },
    {
      q: 'Chords AB and CD of the same circle are congruent. Arc AB measures (2x + 15)° and arc CD measures (5x − 21)°. What is the measure of arc AB?',
      a: '39',
      steps: [
        'Congruent chords in one circle have congruent arcs.',
        '2x + 15 = 5x − 21, so x = 12.',
        'Arc AB = 2(12) + 15 = 39°.',
        'Answer: 39',
      ],
    },
    {
      q: 'Chords AB and CD of the same circle are congruent. Arc AB measures (5x + 10)° and arc CD measures (6x + 1)°. What is x?',
      a: '9',
      steps: [
        'Congruent chords in one circle have congruent arcs.',
        '5x + 10 = 6x + 1, so x = 9.',
        'Check: both arcs are 55°.',
        'Answer: 9',
      ],
    },
    {
      q: 'Chords AB and CD of the same circle are congruent. Arc AB measures (6x + 9)° and arc CD measures (3x + 24)°. What is x?',
      a: '5',
      steps: [
        'Congruent chords in one circle have congruent arcs.',
        '6x + 9 = 3x + 24, so x = 5.',
        'Check: both arcs are 39°.',
        'Answer: 5',
      ],
    },
    {
      q: 'Chords AB and CD of the same circle are congruent. Arc AB measures (6x + 10)° and arc CD measures (x + 30)°. What is x?',
      a: '4',
      steps: [
        'Congruent chords in one circle have congruent arcs.',
        '6x + 10 = x + 30, so x = 4.',
        'Check: both arcs are 34°.',
        'Answer: 4',
      ],
    },
    {
      q: 'In a circle, diameter CD is the perpendicular bisector of chord AB. Arc AC measures 23°. What is the measure of arc AD?',
      a: '157',
      steps: [
        'Arc AC is 23° and CD is a diameter, so arc ACD is a semicircle of 180°.',
        'Arc AD = 180° − 23° = 157°.',
        'Answer: 157',
      ],
      fig: {
        kind: 'circle',
        p: {
          O: [0, 0],
          A: [-0.3907311284892737, 0.9205048534524404],
          B: [0.3907311284892737, 0.9205048534524404],
          C: [0, 1],
          D: [0, -1],
        },
        segs: [
          {
            from: 'A',
            to: 'B',
          },
          {
            from: 'C',
            to: 'D',
          },
        ],
      },
    },
    {
      q: 'In a circle, diameter CD is the perpendicular bisector of chord AB, and arc AC measures 70°. What is the measure of the larger arc from A to B (the one that passes through D)?',
      a: '220',
      steps: [
        'Arc AB (through C) is 70 + 70 = 140°.',
        'The whole circle is 360°, so the other arc is 360° − 140° = 220°.',
        'Answer: 220',
      ],
      fig: {
        kind: 'circle',
        p: {
          O: [0, 0],
          A: [-0.9396926207859083, 0.3420201433256688],
          B: [0.9396926207859083, 0.3420201433256688],
          C: [0, 1],
          D: [0, -1],
        },
        segs: [
          {
            from: 'A',
            to: 'B',
          },
          {
            from: 'C',
            to: 'D',
          },
        ],
      },
    },
    {
      q: 'In a circle, diameter CD is the perpendicular bisector of chord AB, and arc AC measures 61°. What is the measure of the larger arc from A to B (the one that passes through D)?',
      a: '238',
      steps: [
        'Arc AB (through C) is 61 + 61 = 122°.',
        'The whole circle is 360°, so the other arc is 360° − 122° = 238°.',
        'Answer: 238',
      ],
      fig: {
        kind: 'circle',
        p: {
          O: [0, 0],
          A: [-0.8746197071393957, 0.4848096202463371],
          B: [0.8746197071393957, 0.4848096202463371],
          C: [0, 1],
          D: [0, -1],
        },
        segs: [
          {
            from: 'A',
            to: 'B',
          },
          {
            from: 'C',
            to: 'D',
          },
        ],
      },
    },
    {
      q: 'In a circle, diameter CD is the perpendicular bisector of chord AB, and arc AC measures 26°. What is the measure of the larger arc from A to B (the one that passes through D)?',
      a: '308',
      steps: [
        'Arc AB (through C) is 26 + 26 = 52°.',
        'The whole circle is 360°, so the other arc is 360° − 52° = 308°.',
        'Answer: 308',
      ],
      fig: {
        kind: 'circle',
        p: {
          O: [0, 0],
          A: [-0.4383711467890774, 0.898794046299167],
          B: [0.4383711467890774, 0.898794046299167],
          C: [0, 1],
          D: [0, -1],
        },
        segs: [
          {
            from: 'A',
            to: 'B',
          },
          {
            from: 'C',
            to: 'D',
          },
        ],
      },
    },
    {
      q: 'In a circle, diameter CD is the perpendicular bisector of chord AB, and arc AC measures 40°. What is the measure of the larger arc from A to B (the one that passes through D)?',
      a: '280',
      steps: [
        'Arc AB (through C) is 40 + 40 = 80°.',
        'The whole circle is 360°, so the other arc is 360° − 80° = 280°.',
        'Answer: 280',
      ],
      fig: {
        kind: 'circle',
        p: {
          O: [0, 0],
          A: [-0.6427876096865393, 0.766044443118978],
          B: [0.6427876096865393, 0.766044443118978],
          C: [0, 1],
          D: [0, -1],
        },
        segs: [
          {
            from: 'A',
            to: 'B',
          },
          {
            from: 'C',
            to: 'D',
          },
        ],
      },
    },
    {
      q: 'In a circle, diameter CD is the perpendicular bisector of chord AB. Arc AC measures 27°. What is the measure of arc AD?',
      a: '153',
      steps: [
        'Arc AC is 27° and CD is a diameter, so arc ACD is a semicircle of 180°.',
        'Arc AD = 180° − 27° = 153°.',
        'Answer: 153',
      ],
      fig: {
        kind: 'circle',
        p: {
          O: [0, 0],
          A: [-0.45399049973954675, 0.8910065241883679],
          B: [0.45399049973954675, 0.8910065241883679],
          C: [0, 1],
          D: [0, -1],
        },
        segs: [
          {
            from: 'A',
            to: 'B',
          },
          {
            from: 'C',
            to: 'D',
          },
        ],
      },
    },
    {
      q: 'In a circle, diameter CD is the perpendicular bisector of chord AB. Arc AC measures 41°. What is the measure of arc AD?',
      a: '139',
      steps: [
        'Arc AC is 41° and CD is a diameter, so arc ACD is a semicircle of 180°.',
        'Arc AD = 180° − 41° = 139°.',
        'Answer: 139',
      ],
      fig: {
        kind: 'circle',
        p: {
          O: [0, 0],
          A: [-0.6560590289905072, 0.754709580222772],
          B: [0.6560590289905072, 0.754709580222772],
          C: [0, 1],
          D: [0, -1],
        },
        segs: [
          {
            from: 'A',
            to: 'B',
          },
          {
            from: 'C',
            to: 'D',
          },
        ],
      },
    },
    {
      q: 'In a circle, diameter CD is the perpendicular bisector of chord AB. Arc AC measures 36°. What is the measure of arc AD?',
      a: '144',
      steps: [
        'Arc AC is 36° and CD is a diameter, so arc ACD is a semicircle of 180°.',
        'Arc AD = 180° − 36° = 144°.',
        'Answer: 144',
      ],
      fig: {
        kind: 'circle',
        p: {
          O: [0, 0],
          A: [-0.5877852522924731, 0.8090169943749475],
          B: [0.5877852522924731, 0.8090169943749475],
          C: [0, 1],
          D: [0, -1],
        },
        segs: [
          {
            from: 'A',
            to: 'B',
          },
          {
            from: 'C',
            to: 'D',
          },
        ],
      },
    },
    {
      q: 'Chord AB of a circle with center O has arc AB = 128°. What is the measure of angle OAB in triangle OAB?',
      a: '26',
      steps: [
        'The central angle AOB equals its arc: 128°.',
        'OA and OB are radii, so triangle OAB is isosceles and the base angles are equal: (180° − 128°) ÷ 2 = 26°.',
        'Answer: 26',
      ],
    },
    {
      q: 'Chord AB of a circle with center O has arc AB = 50°. What is the measure of angle OAB in triangle OAB?',
      a: '65',
      steps: [
        'The central angle AOB equals its arc: 50°.',
        'OA and OB are radii, so triangle OAB is isosceles and the base angles are equal: (180° − 50°) ÷ 2 = 65°.',
        'Answer: 65',
      ],
    },
    {
      q: 'Chord AB of a circle with center O has arc AB = 82°. What is the measure of angle OAB in triangle OAB?',
      a: '49',
      steps: [
        'The central angle AOB equals its arc: 82°.',
        'OA and OB are radii, so triangle OAB is isosceles and the base angles are equal: (180° − 82°) ÷ 2 = 49°.',
        'Answer: 49',
      ],
    },
  ],
  revolve: [
    {
      q: 'A flat figure is rotated 360° about a vertical line. The figure is a right triangle that has one leg on the vertical line. Which solid does it make? Answer 1 for a cylinder, 2 for a cone, 3 for a sphere, 4 for a hollow tube, 5 for two cones joined at their bases, 6 for a hemisphere.',
      a: '2',
      steps: [
        'Picture a right triangle that has one leg on the vertical line sweeping around the line.',
        'It makes a cone, so the answer is 2.',
        'Answer: 2',
      ],
    },
    {
      q: 'Rotate a thin rectangle that floats beside the vertical line without touching it all the way around the vertical line. Which solid is generated? Answer 1 for a cylinder, 2 for a cone, 3 for a sphere, 4 for a hollow tube, 5 for two cones joined at their bases, 6 for a hemisphere.',
      a: '4',
      steps: [
        'Picture a thin rectangle that floats beside the vertical line without touching it sweeping around the line.',
        'It makes a hollow tube, so the answer is 4.',
        'Answer: 4',
      ],
    },
    {
      q: 'A flat figure is rotated 360° about a vertical line. The figure is a square with one side on the vertical line. Which solid does it make? Answer 1 for a cylinder, 2 for a cone, 3 for a sphere, 4 for a hollow tube, 5 for two cones joined at their bases, 6 for a hemisphere.',
      a: '1',
      steps: [
        'Picture a square with one side on the vertical line sweeping around the line.',
        'It makes a cylinder, so the answer is 1.',
        'Answer: 1',
      ],
    },
    {
      q: 'Rotate a right triangle that has one leg on the vertical line all the way around the vertical line. Which solid is generated? Answer 1 for a cylinder, 2 for a cone, 3 for a sphere, 4 for a hollow tube, 5 for two cones joined at their bases, 6 for a hemisphere.',
      a: '2',
      steps: [
        'Picture a right triangle that has one leg on the vertical line sweeping around the line.',
        'It makes a cone, so the answer is 2.',
        'Answer: 2',
      ],
    },
    {
      q: 'Rotate a half circle with its flat edge along the vertical line all the way around the vertical line. Which solid is generated? Answer 1 for a cylinder, 2 for a cone, 3 for a sphere, 4 for a hollow tube, 5 for two cones joined at their bases, 6 for a hemisphere.',
      a: '3',
      steps: [
        'Picture a half circle with its flat edge along the vertical line sweeping around the line.',
        'It makes a sphere, so the answer is 3.',
        'Answer: 3',
      ],
    },
    {
      q: 'Rotate a square with one side on the vertical line all the way around the vertical line. Which solid is generated? Answer 1 for a cylinder, 2 for a cone, 3 for a sphere, 4 for a hollow tube, 5 for two cones joined at their bases, 6 for a hemisphere.',
      a: '1',
      steps: [
        'Picture a square with one side on the vertical line sweeping around the line.',
        'It makes a cylinder, so the answer is 1.',
        'Answer: 1',
      ],
    },
    {
      q: 'A flat figure is rotated 360° about a vertical line. The figure is a thin rectangle that floats beside the vertical line without touching it. Which solid does it make? Answer 1 for a cylinder, 2 for a cone, 3 for a sphere, 4 for a hollow tube, 5 for two cones joined at their bases, 6 for a hemisphere.',
      a: '4',
      steps: [
        'Picture a thin rectangle that floats beside the vertical line without touching it sweeping around the line.',
        'It makes a hollow tube, so the answer is 4.',
        'Answer: 4',
      ],
    },
    {
      q: 'A flat figure is rotated 360° about a vertical line. The figure is a half circle with its flat edge along the vertical line. Which solid does it make? Answer 1 for a cylinder, 2 for a cone, 3 for a sphere, 4 for a hollow tube, 5 for two cones joined at their bases, 6 for a hemisphere.',
      a: '3',
      steps: [
        'Picture a half circle with its flat edge along the vertical line sweeping around the line.',
        'It makes a sphere, so the answer is 3.',
        'Answer: 3',
      ],
    },
    {
      q: 'A flat figure is rotated 360° about a vertical line. The figure is a rectangle that is a little way to the right of the vertical line and does not touch it. Which solid does it make? Answer 1 for a cylinder, 2 for a cone, 3 for a sphere, 4 for a hollow tube, 5 for two cones joined at their bases, 6 for a hemisphere.',
      a: '4',
      steps: [
        'Picture a rectangle that is a little way to the right of the vertical line and does not touch it sweeping around the line.',
        'It makes a hollow tube, so the answer is 4.',
        'Answer: 4',
      ],
    },
    {
      q: 'Rotate a quarter of a circle with one straight edge on the vertical line all the way around the vertical line. Which solid is generated? Answer 1 for a cylinder, 2 for a cone, 3 for a sphere, 4 for a hollow tube, 5 for two cones joined at their bases, 6 for a hemisphere.',
      a: '6',
      steps: [
        'Picture a quarter of a circle with one straight edge on the vertical line sweeping around the line.',
        'It makes a hemisphere, so the answer is 6.',
        'Answer: 6',
      ],
    },
    {
      q: 'A flat figure is rotated 360° about a vertical line. The figure is a semicircle whose diameter lies on the vertical line. Which solid does it make? Answer 1 for a cylinder, 2 for a cone, 3 for a sphere, 4 for a hollow tube, 5 for two cones joined at their bases, 6 for a hemisphere.',
      a: '3',
      steps: [
        'Picture a semicircle whose diameter lies on the vertical line sweeping around the line.',
        'It makes a sphere, so the answer is 3.',
        'Answer: 3',
      ],
    },
    {
      q: 'A flat figure is rotated 360° about a vertical line. The figure is a right triangle that is turned about its hypotenuse (the hypotenuse is on the line). Which solid does it make? Answer 1 for a cylinder, 2 for a cone, 3 for a sphere, 4 for a hollow tube, 5 for two cones joined at their bases, 6 for a hemisphere.',
      a: '5',
      steps: [
        'Picture a right triangle that is turned about its hypotenuse (the hypotenuse is on the line) sweeping around the line.',
        'It makes a two cones joined at their bases, so the answer is 5.',
        'Answer: 5',
      ],
    },
    {
      q: 'A flat figure is rotated 360° about a vertical line. The figure is a quarter of a circle with one straight edge on the vertical line. Which solid does it make? Answer 1 for a cylinder, 2 for a cone, 3 for a sphere, 4 for a hollow tube, 5 for two cones joined at their bases, 6 for a hemisphere.',
      a: '6',
      steps: [
        'Picture a quarter of a circle with one straight edge on the vertical line sweeping around the line.',
        'It makes a hemisphere, so the answer is 6.',
        'Answer: 6',
      ],
    },
    {
      q: 'Rotate a rectangle that has one side on the vertical line all the way around the vertical line. Which solid is generated? Answer 1 for a cylinder, 2 for a cone, 3 for a sphere, 4 for a hollow tube, 5 for two cones joined at their bases, 6 for a hemisphere.',
      a: '1',
      steps: [
        'Picture a rectangle that has one side on the vertical line sweeping around the line.',
        'It makes a cylinder, so the answer is 1.',
        'Answer: 1',
      ],
    },
    {
      q: 'A flat figure is rotated 360° about a vertical line. The figure is an isosceles triangle whose line of symmetry is on the vertical line. Which solid does it make? Answer 1 for a cylinder, 2 for a cone, 3 for a sphere, 4 for a hollow tube, 5 for two cones joined at their bases, 6 for a hemisphere.',
      a: '2',
      steps: [
        'Picture an isosceles triangle whose line of symmetry is on the vertical line sweeping around the line.',
        'It makes a cone, so the answer is 2.',
        'Answer: 2',
      ],
    },
    {
      q: 'Rotate a rectangle that is a little way to the right of the vertical line and does not touch it all the way around the vertical line. Which solid is generated? Answer 1 for a cylinder, 2 for a cone, 3 for a sphere, 4 for a hollow tube, 5 for two cones joined at their bases, 6 for a hemisphere.',
      a: '4',
      steps: [
        'Picture a rectangle that is a little way to the right of the vertical line and does not touch it sweeping around the line.',
        'It makes a hollow tube, so the answer is 4.',
        'Answer: 4',
      ],
    },
    {
      q: 'A rectangle 11 wide and 6 tall is rotated about its 6-unit side. The curved surface of the solid has an area of kπ. What is k?',
      a: '132',
      steps: [
        'The solid is a cylinder with radius 11 and height 6.',
        'Curved area = 2πrh = 2π × 11 × 6 = 132π.',
        'Answer: 132',
      ],
    },
    {
      q: 'A rectangle 3 wide and 4 tall is rotated about its 4-unit side. The curved surface of the solid has an area of kπ. What is k?',
      a: '24',
      steps: [
        'The solid is a cylinder with radius 3 and height 4.',
        'Curved area = 2πrh = 2π × 3 × 4 = 24π.',
        'Answer: 24',
      ],
    },
    {
      q: 'A rectangle 8 wide and 2 tall is rotated about its 2-unit side. The curved surface of the solid has an area of kπ. What is k?',
      a: '32',
      steps: [
        'The solid is a cylinder with radius 8 and height 2.',
        'Curved area = 2πrh = 2π × 8 × 2 = 32π.',
        'Answer: 32',
      ],
    },
    {
      q: 'A rectangle 2 wide and 4 tall is rotated about its 4-unit side. The curved surface of the solid has an area of kπ. What is k?',
      a: '16',
      steps: [
        'The solid is a cylinder with radius 2 and height 4.',
        'Curved area = 2πrh = 2π × 2 × 4 = 16π.',
        'Answer: 16',
      ],
    },
    {
      q: 'A rectangle 4 wide and 3 tall is rotated about its 3-unit side. The curved surface of the solid has an area of kπ. What is k?',
      a: '24',
      steps: [
        'The solid is a cylinder with radius 4 and height 3.',
        'Curved area = 2πrh = 2π × 4 × 3 = 24π.',
        'Answer: 24',
      ],
    },
    {
      q: 'A rectangle 6 wide and 11 tall is rotated about its 11-unit side. The curved surface of the solid has an area of kπ. What is k?',
      a: '132',
      steps: [
        'The solid is a cylinder with radius 6 and height 11.',
        'Curved area = 2πrh = 2π × 6 × 11 = 132π.',
        'Answer: 132',
      ],
    },
    {
      q: 'A right triangle with legs 2 and 3 is rotated about its 3-unit leg. The cone it makes has a volume of kπ. What is k? Give a fraction or whole number.',
      a: '4',
      steps: [
        'The 3-unit leg is the height and the 2-unit leg sweeps out the base, so r = 2 and h = 3.',
        'Volume = ⅓πr²h = ⅓ × 4 × 3 = 12/3 = 4, so k = 4.',
        'Answer: 4',
      ],
    },
    {
      q: 'A right triangle with legs 11 and 6 is rotated about its 6-unit leg. The cone it makes has a volume of kπ. What is k? Give a fraction or whole number.',
      a: '242',
      steps: [
        'The 6-unit leg is the height and the 11-unit leg sweeps out the base, so r = 11 and h = 6.',
        'Volume = ⅓πr²h = ⅓ × 121 × 6 = 726/3 = 242, so k = 242.',
        'Answer: 242',
      ],
    },
    {
      q: 'A right triangle with legs 7 and 12 is rotated about its 12-unit leg. The cone it makes has a volume of kπ. What is k? Give a fraction or whole number.',
      a: '196',
      steps: [
        'The 12-unit leg is the height and the 7-unit leg sweeps out the base, so r = 7 and h = 12.',
        'Volume = ⅓πr²h = ⅓ × 49 × 12 = 588/3 = 196, so k = 196.',
        'Answer: 196',
      ],
    },
    {
      q: 'A right triangle with legs 6 and 3 is rotated about its 3-unit leg. The cone it makes has a volume of kπ. What is k? Give a fraction or whole number.',
      a: '36',
      steps: [
        'The 3-unit leg is the height and the 6-unit leg sweeps out the base, so r = 6 and h = 3.',
        'Volume = ⅓πr²h = ⅓ × 36 × 3 = 108/3 = 36, so k = 36.',
        'Answer: 36',
      ],
    },
    {
      q: 'A right triangle with legs 5 and 8 is rotated about its 8-unit leg. The cone it makes has a volume of kπ. What is k? Give a fraction or whole number.',
      a: '200/3',
      form: 'fraction',
      steps: [
        'The 8-unit leg is the height and the 5-unit leg sweeps out the base, so r = 5 and h = 8.',
        'Volume = ⅓πr²h = ⅓ × 25 × 8 = 200/3 = 200/3, so k = 200/3.',
        'Answer: 200/3',
      ],
    },
    {
      q: 'A right triangle with legs 11 and 9 is rotated about its 9-unit leg. The cone it makes has a volume of kπ. What is k? Give a fraction or whole number.',
      a: '363',
      steps: [
        'The 9-unit leg is the height and the 11-unit leg sweeps out the base, so r = 11 and h = 9.',
        'Volume = ⅓πr²h = ⅓ × 121 × 9 = 1089/3 = 363, so k = 363.',
        'Answer: 363',
      ],
    },
    {
      q: 'You construct the perpendicular bisector of a segment 17 units long with a compass, swinging an arc from each endpoint. The compass opening must be greater than half the segment. What is the smallest whole-number opening that works?',
      a: '9',
      steps: [
        'Half the segment is 17/2 = 8.5.',
        'The opening must be greater than 8.5, so the smallest whole number is 9.',
        'Answer: 9',
      ],
    },
    {
      q: 'You construct the perpendicular bisector of a segment 31 units long with a compass, swinging an arc from each endpoint. The compass opening must be greater than half the segment. What is the smallest whole-number opening that works?',
      a: '16',
      steps: [
        'Half the segment is 31/2 = 15.5.',
        'The opening must be greater than 15.5, so the smallest whole number is 16.',
        'Answer: 16',
      ],
    },
    {
      q: 'You construct the perpendicular bisector of a segment 8 units long with a compass, swinging an arc from each endpoint. The compass opening must be greater than half the segment. What is the smallest whole-number opening that works?',
      a: '5',
      steps: [
        'Half the segment is 4.',
        'The opening must be greater than 4, so the smallest whole number is 5.',
        'Answer: 5',
      ],
    },
    {
      q: 'To construct the perpendicular bisector of a segment 27 units long, you first find its midpoint. How far is the midpoint from each endpoint?',
      a: '27/2',
      form: 'fraction',
      steps: ['The midpoint is halfway.', '27 ÷ 2 = 27/2.', 'Answer: 27/2'],
    },
    {
      q: 'To construct the perpendicular bisector of a segment 20 units long, you first find its midpoint. How far is the midpoint from each endpoint?',
      a: '10',
      steps: ['The midpoint is halfway.', '20 ÷ 2 = 10.', 'Answer: 10'],
    },
    {
      q: 'To construct the perpendicular bisector of a segment 23 units long, you first find its midpoint. How far is the midpoint from each endpoint?',
      a: '23/2',
      form: 'fraction',
      steps: ['The midpoint is halfway.', '23 ÷ 2 = 23/2.', 'Answer: 23/2'],
    },
    {
      q: 'A rectangle 4 wide and 7 tall is 1 units to the right of a vertical line and does not touch it. It is rotated about the line, making a hollow tube. The volume of the tube is kπ. What is k?',
      a: '168',
      steps: [
        'The outer radius is 1 + 4 = 5 and the inner radius is 1.',
        'Volume = π(outer² − inner²) × h = π(25 − 1) × 7 = 168π.',
        'Answer: 168',
      ],
    },
    {
      q: 'A rectangle 6 wide and 7 tall is 4 units to the right of a vertical line and does not touch it. It is rotated about the line, making a hollow tube. The volume of the tube is kπ. What is k?',
      a: '588',
      steps: [
        'The outer radius is 4 + 6 = 10 and the inner radius is 4.',
        'Volume = π(outer² − inner²) × h = π(100 − 16) × 7 = 588π.',
        'Answer: 588',
      ],
    },
    {
      q: 'A rectangle 8 wide and 14 tall is 2 units to the right of a vertical line and does not touch it. It is rotated about the line, making a hollow tube. The volume of the tube is kπ. What is k?',
      a: '1344',
      steps: [
        'The outer radius is 2 + 8 = 10 and the inner radius is 2.',
        'Volume = π(outer² − inner²) × h = π(100 − 4) × 14 = 1344π.',
        'Answer: 1344',
      ],
    },
    {
      q: 'A rectangle 5 wide and 3 tall is 3 units to the right of a vertical line and does not touch it. It is rotated about the line, making a hollow tube. The volume of the tube is kπ. What is k?',
      a: '165',
      steps: [
        'The outer radius is 3 + 5 = 8 and the inner radius is 3.',
        'Volume = π(outer² − inner²) × h = π(64 − 9) × 3 = 165π.',
        'Answer: 165',
      ],
    },
    {
      q: 'A rectangle 3 wide and 4 tall is 8 units to the right of a vertical line and does not touch it. It is rotated about the line, making a hollow tube. The volume of the tube is kπ. What is k?',
      a: '228',
      steps: [
        'The outer radius is 8 + 3 = 11 and the inner radius is 8.',
        'Volume = π(outer² − inner²) × h = π(121 − 64) × 4 = 228π.',
        'Answer: 228',
      ],
    },
    {
      q: 'A rectangle 8 wide and 5 tall is 8 units to the right of a vertical line and does not touch it. It is rotated about the line, making a hollow tube. The volume of the tube is kπ. What is k?',
      a: '960',
      steps: [
        'The outer radius is 8 + 8 = 16 and the inner radius is 8.',
        'Volume = π(outer² − inner²) × h = π(256 − 64) × 5 = 960π.',
        'Answer: 960',
      ],
    },
    {
      q: 'An angle of 44° is bisected with a compass and straightedge. Then one of the two new angles is bisected again. What is the measure of the smallest angle?',
      a: '11',
      steps: [
        'First bisector: 44° ÷ 2 = 22°.',
        'Bisect one of the halves again: 22° ÷ 2 = 11°.',
        'Answer: 11',
      ],
    },
    {
      q: 'An angle of 176° is bisected with a compass and straightedge. Then one of the two new angles is bisected again. What is the measure of the smallest angle?',
      a: '44',
      steps: [
        'First bisector: 176° ÷ 2 = 88°.',
        'Bisect one of the halves again: 88° ÷ 2 = 44°.',
        'Answer: 44',
      ],
    },
    {
      q: 'An angle of 160° is bisected with a compass and straightedge. Then one of the two new angles is bisected again. What is the measure of the smallest angle?',
      a: '40',
      steps: [
        'First bisector: 160° ÷ 2 = 80°.',
        'Bisect one of the halves again: 80° ÷ 2 = 40°.',
        'Answer: 40',
      ],
    },
    {
      q: 'A claim says that every polygon has an interior angle sum of at least 720°. A counterexample is a polygon with a smaller sum. How many different side counts (3 or more) give a counterexample?',
      a: '3',
      steps: [
        'The angle sum of a polygon with s sides is (s − 2) × 180°, so it is less than 720° when s − 2 < 4, which means s < 6.',
        'So s can be 3, 4, … up to 5, which is 3 side counts.',
        'Answer: 3',
      ],
    },
    {
      q: 'A claim says that every polygon has an interior angle sum of at least 360°. A counterexample is a polygon with a smaller sum. How many different side counts (3 or more) give a counterexample?',
      a: '1',
      steps: [
        'The angle sum of a polygon with s sides is (s − 2) × 180°, so it is less than 360° when s − 2 < 2, which means s < 4.',
        'So s can be 3, 4, … up to 3, which is 1 side counts.',
        'Answer: 1',
      ],
    },
    {
      q: 'A claim says that every polygon has an interior angle sum of at least 540°. A counterexample is a polygon with a smaller sum. How many different side counts (3 or more) give a counterexample?',
      a: '2',
      steps: [
        'The angle sum of a polygon with s sides is (s − 2) × 180°, so it is less than 540° when s − 2 < 3, which means s < 5.',
        'So s can be 3, 4, … up to 4, which is 2 side counts.',
        'Answer: 2',
      ],
    },
    {
      q: 'A right triangle with legs 21 and 20 and hypotenuse 29 is rotated about its hypotenuse. The two cones it makes have a total volume of kπ. What is k? Give a fraction or whole number.',
      a: '58800/29',
      form: 'fraction',
      steps: [
        'The radius of both cones is the height to the hypotenuse: r = 21 × 20 ÷ 29 = 420/29.',
        'The two cones share that base, and their heights add up to 29: V = ⅓πr² × 29 = ⅓π × (420)²/29.',
        'k = 176400/87 = 58800/29.',
        'Answer: 58800/29',
      ],
    },
    {
      q: 'A right triangle with legs 15 and 8 and hypotenuse 17 is rotated about its hypotenuse. The two cones it makes have a total volume of kπ. What is k? Give a fraction or whole number.',
      a: '4800/17',
      form: 'fraction',
      steps: [
        'The radius of both cones is the height to the hypotenuse: r = 15 × 8 ÷ 17 = 120/17.',
        'The two cones share that base, and their heights add up to 17: V = ⅓πr² × 17 = ⅓π × (120)²/17.',
        'k = 14400/51 = 4800/17.',
        'Answer: 4800/17',
      ],
    },
    {
      q: 'A right triangle with legs 11 and 60 and hypotenuse 61 is rotated about its hypotenuse. The two cones it makes have a total volume of kπ. What is k? Give a fraction or whole number.',
      a: '145200/61',
      form: 'fraction',
      steps: [
        'The radius of both cones is the height to the hypotenuse: r = 11 × 60 ÷ 61 = 660/61.',
        'The two cones share that base, and their heights add up to 61: V = ⅓πr² × 61 = ⅓π × (660)²/61.',
        'k = 435600/183 = 145200/61.',
        'Answer: 145200/61',
      ],
    },
    {
      q: 'A right triangle with legs 24 and 7 and hypotenuse 25 is rotated about its hypotenuse. The two cones it makes have a total volume of kπ. What is k? Give a fraction or whole number.',
      a: '9408/25',
      form: 'fraction',
      steps: [
        'The radius of both cones is the height to the hypotenuse: r = 24 × 7 ÷ 25 = 168/25.',
        'The two cones share that base, and their heights add up to 25: V = ⅓πr² × 25 = ⅓π × (168)²/25.',
        'k = 28224/75 = 9408/25.',
        'Answer: 9408/25',
      ],
    },
  ],
  final: [
    {
      q: 'In right triangle JKL the right angle is at L, LK = 42, LJ = 40 and JK = 58. What is the cosine of angle K? Give a fraction in lowest terms.',
      a: '21/29',
      form: 'fraction',
      steps: [
        'For angle K, the opposite leg is 40, the adjacent leg is 42 and the hypotenuse is 58.',
        'cosine = adjacent ÷ hypotenuse (CAH) = 42/58.',
        'Simplify: 42/58 = 21/29.',
        'Answer: 21/29',
      ],
      fig: {
        kind: 'poly',
        pts: [
          [0, 0],
          [4.2, 0],
          [0, 4],
        ],
        v: ['L', 'K', 'J'],
        s: ['42', '58', '40'],
        right: [0],
      },
    },
    {
      q: 'Segment MN has endpoints M(9, 2) and N(−1, −3). Point P is on MN so that MP : PN = 1 : 4. What is the x-coordinate of P?',
      a: '7',
      steps: [
        'MP : PN = 1 : 4, so the segment is 1 + 4 = 5 equal steps and P is 1 of them from M.',
        'The change in x from M to N is −1 − 9 = −10.',
        'P is 1/5 of the way: 1/5 × −10 = −2.',
        '9 + −2 = 7.',
        'Answer: 7',
      ],
      fig: {
        kind: 'grid',
        x: [-2, 10],
        y: [-4, 3],
        pts: [
          {
            at: [9, 2],
            label: 'M (9, 2)',
          },
          {
            at: [7, 1],
            label: 'P',
          },
          {
            at: [-1, -3],
            label: 'N (−1, −3)',
          },
        ],
        lines: [
          {
            pts: [
              [9, 2],
              [7, 1],
              [-1, -3],
            ],
          },
        ],
      },
    },
    {
      q: 'Point (9, −18) is dilated about the origin by a scale factor of 2/3. What is the x-coordinate of the image?',
      a: '6',
      steps: [
        'A dilation about the origin multiplies both coordinates by the scale factor.',
        '9 × 2/3 = 6.',
        'Answer: 6',
      ],
    },
    {
      q: 'In the figure, the two horizontal lines are parallel and are cut by a transversal. Angle 4 and angle 6 are consecutive (same-side) interior angles. Angle 4 measures 55°. What does angle 6 measure?',
      a: '125',
      steps: [
        'Consecutive (same-side) interior angles add up to 180°.',
        'Angle 6 = 180° − 55° = 125°.',
        'Answer: 125',
      ],
      fig: {
        kind: 'transversal',
        angle: 125,
        marks: [
          {
            line: 'top',
            quad: 4,
            text: '55°',
          },
          {
            line: 'bottom',
            quad: 1,
            text: '?',
          },
        ],
      },
    },
    {
      q: 'Is it true that in every square, opposite angles are congruent? Answer 1 for yes, 0 for no.',
      a: '1',
      steps: [
        'This is true for every parallelogram, and a square is a parallelogram, so it is true here.',
        'Answer: 1',
      ],
    },
    {
      q: 'A true statement is given: “If a number is a multiple of 10, then the number is a multiple of 5.” Which numbered statement is its contrapositive? 1. If a number is not a multiple of 10, then the number is not a multiple of 5. 2. If the number is a multiple of 5, then a number is a multiple of 10. 3. If a number is a multiple of 10, then the number is a multiple of 5. 4. If the number is not a multiple of 5, then a number is not a multiple of 10. Answer with the number.',
      a: '4',
      steps: [
        'The contrapositive switches the parts and negates both: “if not q, then not p”.',
        'That is statement 4: “If the number is not a multiple of 5, then a number is not a multiple of 10.”',
        'Answer: 4',
      ],
    },
    {
      q: 'A transformation moves every point (x, y) to (x, 2y). What is the y-coordinate of the image of (9, −6)?',
      a: '-12',
      steps: ['Put x = 9 and y = −6 into (x, 2y).', 'The image is (9, −12).', 'Answer: −12'],
    },
    {
      q: 'In circle O, an inscribed angle measures 49°. What is the measure of the arc it intercepts?',
      a: '98',
      steps: ['The intercepted arc is twice the inscribed angle.', '2 × 49 = 98.', 'Answer: 98'],
      fig: {
        kind: 'circle',
        p: {
          O: [0, 0],
          A: [-0.7547095802227719, -0.6560590289905074],
          B: [0.7547095802227719, -0.6560590289905074],
          C: [6.123233995736766e-17, 1],
        },
        segs: [
          {
            from: 'O',
            to: 'A',
          },
          {
            from: 'O',
            to: 'B',
          },
          {
            from: 'C',
            to: 'A',
          },
          {
            from: 'C',
            to: 'B',
          },
        ],
        t: [
          [0, 0.72, '49°'],
          [0, -1.18, '?'],
        ],
      },
    },
    {
      q: 'What is the x-coordinate of the midpoint of the segment with endpoints (4, 5) and (6, −7)?',
      a: '5',
      steps: [
        'The midpoint formula averages the coordinates: add them and divide by 2.',
        '(4 + 6) ÷ 2 = 5.',
        'Answer: 5',
      ],
      fig: {
        kind: 'grid',
        x: [-1, 7],
        y: [-8, 6],
        pts: [
          {
            at: [4, 5],
            label: '(4, 5)',
          },
          {
            at: [6, -7],
            label: '(6, −7)',
          },
        ],
        lines: [
          {
            pts: [
              [4, 5],
              [6, -7],
            ],
          },
        ],
      },
    },
    {
      q: 'A cone is cut by a plane perpendicular to its base that passes through its apex. The face of the cut is which shape? Answer 1 for a circle, 2 for a square, 3 for a rectangle, 4 for a triangle, 5 for a trapezoid.',
      a: '4',
      steps: [
        'Picture the cut: the plane meets the cone in a triangle.',
        'So the answer is 4 (triangle).',
        'Answer: 4',
      ],
    },
    {
      q: 'Triangle S has a base of 9 inches and a height of 14 inches. Triangle T is congruent to triangle S. What is the area of triangle T in square inches?',
      a: '63',
      steps: [
        'Congruent triangles have the same area, so find the area of triangle S.',
        '½ × 9 × 14 = 63.',
        'Answer: 63',
      ],
    },
    {
      q: 'Two similar figures have matching sides of 7 cm and 12 cm. What is the ratio of the second side to the first? Give a fraction or whole number.',
      a: '12/7',
      form: 'fraction',
      steps: ['Ratio = 12/7.', 'Simplify: 12/7.', 'Answer: 12/7'],
    },
    {
      q: 'A circle has the equation (x + 3)² + (y + 8)² = 4. What is its radius?',
      a: '2',
      steps: ['The number on the right side is r².', 'r² = 4, so r = 2.', 'Answer: 2'],
    },
    {
      q: 'In a circle, diameter CD is the perpendicular bisector of chord AB, and C is on arc AB. Arc AC measures 30°. What is the measure of arc AB?',
      a: '60',
      steps: [
        'The diameter bisects arc AB into arc AC and arc CB, which are equal.',
        'Arc AB = 30 + 30 = 60°.',
        'Answer: 60',
      ],
      fig: {
        kind: 'circle',
        p: {
          O: [0, 0],
          A: [-0.49999999999999994, 0.8660254037844387],
          B: [0.49999999999999994, 0.8660254037844387],
          C: [0, 1],
          D: [0, -1],
        },
        segs: [
          {
            from: 'A',
            to: 'B',
          },
          {
            from: 'C',
            to: 'D',
          },
        ],
      },
    },
    {
      q: 'Rotate a right triangle that is turned about its hypotenuse (the hypotenuse is on the line) all the way around the vertical line. Which solid is generated? Answer 1 for a cylinder, 2 for a cone, 3 for a sphere, 4 for a hollow tube, 5 for two cones joined at their bases, 6 for a hemisphere.',
      a: '5',
      steps: [
        'Picture a right triangle that is turned about its hypotenuse (the hypotenuse is on the line) sweeping around the line.',
        'It makes a two cones joined at their bases, so the answer is 5.',
        'Answer: 5',
      ],
    },
    {
      q: 'If sin (2x + 17)° = cos (2x + 21)°, what is x?',
      a: '13',
      steps: [
        'The sine of an angle equals the cosine of its complement, so the two angles add up to 90°.',
        '(2x + 17) + (2x + 21) = 90.',
        '4x + 38 = 90, so 4x = 52.',
        'x = 13.',
        'Answer: 13',
      ],
    },
    {
      q: 'Points M(1, 0) and N(26, 0) are the endpoints of a segment. P is on MN with MP : PN = 3 : 2. How long is MP?',
      a: '15',
      steps: [
        'The segment is horizontal, so MN = 25.',
        '3 + 2 = 5 equal parts, each 25 ÷ 5 = 5.',
        'MP = 3 × 5 = 15.',
        'Answer: 15',
      ],
    },
    {
      q: 'A polygon with a perimeter of 15 units is dilated by a scale factor of 4/3. What is the perimeter of the image?',
      a: '20',
      steps: [
        'Lengths, and so perimeters, are multiplied by the scale factor.',
        '4/3 = 4/3.',
        '15 × 4/3 = 20.',
        'Answer: 20',
      ],
    },
    {
      q: 'In the figure, the two horizontal lines are parallel and are cut by a transversal. Angle 3 measures (5x + 1)° and angle 6 measures (3x + 29)°. They are alternate interior angles. What is x?',
      a: '14',
      steps: [
        'Alternate interior angles are equal.',
        '5x + 1 = 3x + 29.',
        'Solve: x = 14.',
        'Check: angle 3 is 71° and angle 6 is 71°.',
        'Answer: 14',
      ],
      fig: {
        kind: 'transversal',
        angle: 56,
        marks: [
          {
            line: 'top',
            quad: 3,
            text: '(5x + 1)°',
          },
          {
            line: 'bottom',
            quad: 1,
            text: '(3x + 29)°',
          },
        ],
      },
    },
    {
      q: 'In parallelogram ABCD, angle A measures 51°. What is the measure of angle C?',
      a: '51',
      steps: ['Angles A and C are opposite angles, so they are congruent: 51°.', 'Answer: 51'],
    },
    {
      q: 'The statement “If two triangles are congruent, then the triangles are similar.” is true. Is its inverse, “If two triangles are not congruent, then the triangles are not similar.”, true? Answer 1 for yes, 0 for no.',
      a: '0',
      steps: [
        'The inverse and the converse always have the same truth value, so look at the converse.',
        'It is false. Counterexample: A small triangle and a larger copy of it are similar, but they are not congruent.',
        'Answer: 0',
      ],
    },
    {
      q: 'The rule (x, y) → (−x, y + b) maps S(−4, −5) to (4, −2). What is b?',
      a: '3',
      steps: ['The y-coordinate goes from −5 to −2, a change of 3.', 'b = 3.', 'Answer: 3'],
    },
    {
      q: 'Triangle ABC is inscribed in a circle and AB is a diameter. Angle A measures 61°. What is the measure of angle B?',
      a: '29',
      steps: [
        'Angle C is inscribed in a semicircle, so it is 90°.',
        'The angles of a triangle add up to 180°: B = 180° − 90° − 61° = 29°.',
        'Answer: 29',
      ],
    },
    {
      q: 'A line passes through (8, −4) and (−4, −5). What is the slope of a line perpendicular to it? Give a fraction or whole number.',
      a: '-12',
      steps: ['Its slope is −1/−12 = 1/12.', 'Flip it and change the sign: −12.', 'Answer: −12'],
    },
    {
      q: 'A cylinder has a radius of 3 and a height of 10. Its total surface area is kπ. What is k?',
      a: '78',
      steps: [
        'Total surface area = 2πr² (two bases) + 2πrh (the side).',
        '2π(3)² + 2π(3)(10) = 18π + 60π = 78π.',
        'Answer: 78',
      ],
    },
    {
      q: 'In an isosceles trapezoid, two opposite angles measure (3x + 19)° and (x − 35)°. What is the measure of x?',
      a: '49',
      steps: [
        'Opposite angles of an isosceles trapezoid are supplementary, so they add up to 180°.',
        '(3x + 19) + (x − 35) = 180, so 4x + −16 = 180 and x = 49.',
        'Check: 166 + 14 = 180.',
        'Answer: 49',
      ],
    },
    {
      q: 'Two similar triangles have corresponding sides in the ratio 3 : 2. The second triangle has an area of 4. What is the area of the first?',
      a: '9',
      steps: ['The areas are in the ratio 3² : 2² = 9 : 4.', '4 × 9/4 = 9.', 'Answer: 9'],
    },
    {
      q: 'On a map, each unit is 1 mile. A radio tower is at (0, 5) and a farm is at (−32, −55). How many miles is the farm from the tower in a straight line?',
      a: '68',
      steps: [
        'The horizontal difference is 32 and the vertical difference is 60.',
        'Distance = √(32² + 60²) = √4624 = 68.',
        'Answer: 68',
      ],
      fig: {
        kind: 'grid',
        x: [-33, 1],
        y: [-56, 6],
        pts: [
          {
            at: [0, 5],
            label: 'Tower (0, 5)',
          },
          {
            at: [-32, -55],
            label: 'Farm (−32, −55)',
          },
        ],
        lines: [
          {
            pts: [
              [0, 5],
              [-32, -55],
            ],
          },
        ],
      },
    },
    {
      q: 'A circle has a radius of 25. A chord of length 40 is drawn. How far is the chord from the center?',
      a: '15',
      steps: [
        'Half the chord is 20, and the radius is 25.',
        'Distance = √(25² − 20²) = √225 = 15.',
        'Answer: 15',
      ],
    },
    {
      q: 'A rectangle 4 wide and 4 tall is rotated about its 4-unit side. The solid has a volume of kπ. What is k?',
      a: '64',
      steps: [
        'The 4-unit side sweeps out the base, so the radius is 4 and the height is 4.',
        'Volume = πr²h = π × 4² × 4 = 64π.',
        'Answer: 64',
      ],
    },
    {
      q: 'A 58-foot wire reaches from level ground to a vertical wall. Its base is 42 feet from the wall. What is the cosine of the angle it makes with the ground? Give a fraction.',
      a: '21/29',
      form: 'fraction',
      steps: [
        'The height is √(58² − 42²) = √1600 = 40.',
        'cosine = adjacent ÷ hypotenuse = 42/58 = 21/29.',
        'Answer: 21/29',
      ],
    },
    {
      q: 'Segment MN has endpoints M(7, −4) and N(4, −1), and P(6, −3) is on it. What is MP ÷ PN? Give a fraction.',
      a: '1/2',
      form: 'fraction',
      steps: [
        'Use the x-values: MP is 6 − 7 = −1 and PN is 4 − 6 = −2.',
        'MP ÷ PN = −1/−2 = 1/2.',
        'Answer: 1/2',
      ],
    },
    {
      q: 'A figure has an area of 4 square units. After a dilation by a scale factor of 3/2, by how many square units does the area increase?',
      a: '5',
      steps: ['New area = 4 × (3/2)² = 4 × 9/4 = 9.', 'Increase = 9 − 4 = 5.', 'Answer: 5'],
    },
    {
      q: 'In the figure, the two horizontal lines are parallel and are cut by a transversal. Angle 4 measures 119°, angle 6 measures x°, and angle 5 measures (x + y)°. What is x?',
      a: '61',
      steps: [
        'Angles 4 and 6 are consecutive (same-side) interior angles, so they add up to 180°: x + 119 = 180, so x = 61.',
        'Angles 4 and 5 are alternate interior angles, so they are equal: x + y = 119.',
        'So x = 61 and x + y = 119, which gives y = 119 − 61 = 58.',
        'Answer: 61',
      ],
      fig: {
        kind: 'transversal',
        angle: 61,
        marks: [
          {
            line: 'top',
            quad: 4,
            text: '119°',
          },
          {
            line: 'bottom',
            quad: 2,
            text: '(x + y)°',
          },
          {
            line: 'bottom',
            quad: 1,
            text: 'x°',
          },
        ],
      },
    },
    {
      q: 'The diagonals of a rhombus are 10 and 24. How long is one side of the rhombus?',
      a: '13',
      steps: [
        'The diagonals of a rhombus are perpendicular and bisect each other, making four right triangles.',
        'Each right triangle has legs 5 and 12.',
        'Side² = 5² + 12² = 169, so the side is 13.',
        'Answer: 13',
      ],
    },
    {
      q: 'The statement “If a figure is a rhombus, then the figure is a parallelogram.” is true. Of its converse, its inverse and its contrapositive, how many are true?',
      a: '1',
      steps: [
        'The contrapositive is true, because it always matches the original.',
        'The converse “If the figure is a parallelogram, then a figure is a rhombus.” is false (A rectangle that is not a square is a parallelogram, but it is not a rhombus.), and the inverse has the same truth value, so it is false too.',
        'Count: 1.',
        'Answer: 1',
      ],
    },
    {
      q: 'Triangle ABC has sides 3, 11 and 9. Triangle DEF has sides 11, 3 and 9. Are the triangles congruent by SSS? Answer 1 for yes, 0 for no.',
      a: '1',
      steps: [
        'SSS: the triangles are congruent when the three side lengths match, in any order.',
        'Sorted: 3, 9, 11 and 3, 9, 11.',
        'They match, so the triangles are congruent.',
        'Answer: 1',
      ],
    },
    {
      q: 'An arc has a central angle of 135° in a circle with radius 10. Its length is kπ. What is k? Give a fraction or whole number.',
      a: '15/2',
      form: 'fraction',
      steps: [
        'Arc length = 135/360 × 2π × 10 = (135 × 10 ÷ 180)π.',
        '1350/180 = 15/2, so k = 15/2.',
        'Answer: 15/2',
      ],
    },
    {
      q: 'Triangle TUV has vertices T(6, −5), U(3, −2) and V(12, −1). Is it a right triangle with the right angle at T? Answer 1 for yes, 0 for no.',
      a: '0',
      steps: [
        'Slope of TU = 3/−3 = −1.',
        'Slope of TV = 4/6 = 2/3.',
        '−1 and 2/3 are not negative reciprocals, so the angle at T is not a right angle.',
        'Answer: 0',
      ],
      fig: {
        kind: 'grid',
        x: [-1, 13],
        y: [-6, 1],
        pts: [
          {
            at: [6, -5],
            label: 'T',
          },
          {
            at: [3, -2],
            label: 'U',
          },
          {
            at: [12, -1],
            label: 'V',
          },
        ],
        shapes: [
          {
            pts: [
              [6, -5],
              [3, -2],
              [12, -1],
            ],
          },
        ],
      },
    },
    {
      q: 'A cylinder has a radius of 9 and a height of 3. It is sliced by a plane through its axis, perpendicular to its bases. What is the area of the cross-section?',
      a: '54',
      steps: [
        'The cross-section is a rectangle 18 wide (the diameter) and 3 tall.',
        '18 × 3 = 54.',
        'Answer: 54',
      ],
    },
    {
      q: 'A regular polygon has 8 sides of length 13 and an apothem of 11. What is its area?',
      a: '572',
      steps: [
        'Area of a regular polygon = ½ × apothem × perimeter.',
        'Perimeter = 8 × 13 = 104, so area = ½ × 11 × 104 = 572.',
        'Answer: 572',
      ],
    },
    {
      q: 'Two similar figures have areas 16 and 36. A side of the smaller figure is 2. How long is the matching side of the larger figure?',
      a: '3',
      steps: [
        'The area ratio is 36/16 = 9/4, so the scale factor is √(9/4) = 3/2.',
        '2 × 3/2 = 3.',
        'Answer: 3',
      ],
    },
    {
      q: 'A circle has the equation (x − 5)² + (y − 3)² = 625. Is the point (12, 28) inside the circle (1), on the circle (2) or outside the circle (3)?',
      a: '3',
      steps: [
        'Distance² from the center (5, 3) to the point: (7)² + (25)² = 674.',
        'Compare with r² = 625: larger, so the point is outside.',
        'Answer: 3',
      ],
    },
    {
      q: 'Chord AB of a circle with center O has arc AB = 138°. What is the measure of angle OAB in triangle OAB?',
      a: '21',
      steps: [
        'The central angle AOB equals its arc: 138°.',
        'OA and OB are radii, so triangle OAB is isosceles and the base angles are equal: (180° − 138°) ÷ 2 = 21°.',
        'Answer: 21',
      ],
    },
    {
      q: 'An angle of 148° is bisected with a compass and straightedge. Then one of the two new angles is bisected again. What is the measure of the smallest angle?',
      a: '37',
      steps: [
        'First bisector: 148° ÷ 2 = 74°.',
        'Bisect one of the halves again: 74° ÷ 2 = 37°.',
        'Answer: 37',
      ],
    },
    {
      q: 'In a right triangle, tan A = 40/9. What is sin A? Give a fraction.',
      a: '40/41',
      form: 'fraction',
      steps: [
        'tan A = 40/9, so take opposite = 40 and adjacent = 9.',
        'The hypotenuse is √(40² + 9²) = √1681 = 41.',
        'sin A = opposite ÷ hypotenuse = 40/41.',
        'Answer: 40/41',
      ],
    },
    {
      q: 'Segment MN has endpoints M(0, 5) and N(−7, −23), and P(−3, −7) is on it. What is MP ÷ PN? Give a fraction.',
      a: '3/4',
      form: 'fraction',
      steps: [
        'Use the x-values: MP is −3 − 0 = −3 and PN is −7 − −3 = −4.',
        'MP ÷ PN = −3/−4 = 3/4.',
        'Answer: 3/4',
      ],
    },
    {
      q: 'A figure has area 12 and its dilation has area 27. What is the scale factor? Give a fraction or whole number.',
      a: '3/2',
      form: 'fraction',
      steps: [
        'The area ratio is 27/12 = 9/4.',
        'The scale factor is the square root: √(9/4) = 3/2.',
        'Answer: 3/2',
      ],
    },
    {
      q: 'In the figure, the two horizontal lines are parallel and are cut by a transversal. Angle 3 measures 117°, angle 5 measures x°, and angle 6 measures (x + y)°. What is y?',
      a: '54',
      steps: [
        'Angles 3 and 5 are consecutive (same-side) interior angles, so they add up to 180°: x + 117 = 180, so x = 63.',
        'Angles 3 and 6 are alternate interior angles, so they are equal: x + y = 117.',
        'So x = 63 and x + y = 117, which gives y = 117 − 63 = 54.',
        'Answer: 54',
      ],
      fig: {
        kind: 'transversal',
        angle: 117,
        marks: [
          {
            line: 'top',
            quad: 3,
            text: '117°',
          },
          {
            line: 'bottom',
            quad: 2,
            text: 'x°',
          },
          {
            line: 'bottom',
            quad: 1,
            text: '(x + y)°',
          },
        ],
      },
    },
    {
      q: 'The diagonals of a rhombus are 16 and 30. How long is one side of the rhombus?',
      a: '17',
      steps: [
        'The diagonals of a rhombus are perpendicular and bisect each other, making four right triangles.',
        'Each right triangle has legs 8 and 15.',
        'Side² = 8² + 15² = 289, so the side is 17.',
        'Answer: 17',
      ],
    },
  ],
};
