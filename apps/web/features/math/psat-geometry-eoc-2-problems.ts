import type { GuideProblem } from './guide-problem';

/**
 * 50 problems per Geometry EOC Part 2 chapter, simple to complex (1–16 warm-up, 17–34 core,
 * 35–50 challenge), and a 50-problem final test that mixes every chapter. Generated from small
 * templates, so every answer is computed.
 */
export const GEOMETRY_EOC_2_PROBLEMS: Record<string, GuideProblem[]> = {
  trapezoids: [
    {
      q: 'The two bases of a trapezoid measure 23 m and 25 m. How long is the midsegment, in meters?',
      a: '24',
      steps: [
        'The midsegment joins the midpoints of the two legs, so it is half the sum of the bases.',
        '(23 + 25) ÷ 2 = 48 ÷ 2 = 24.',
        'Answer: 24',
      ],
    },
    {
      q: 'The two bases of a trapezoid measure 14 cm and 44 cm. How long is the midsegment, in centimeters?',
      a: '29',
      steps: [
        'The midsegment joins the midpoints of the two legs, so it is half the sum of the bases.',
        '(14 + 44) ÷ 2 = 58 ÷ 2 = 29.',
        'Answer: 29',
      ],
    },
    {
      q: 'The two bases of a trapezoid measure 26 in and 10 in. How long is the midsegment, in inches?',
      a: '18',
      steps: [
        'The midsegment joins the midpoints of the two legs, so it is half the sum of the bases.',
        '(26 + 10) ÷ 2 = 36 ÷ 2 = 18.',
        'Answer: 18',
      ],
    },
    {
      q: 'The two bases of a trapezoid measure 17 in and 9 in. How long is the midsegment, in inches?',
      a: '13',
      steps: [
        'The midsegment joins the midpoints of the two legs, so it is half the sum of the bases.',
        '(17 + 9) ÷ 2 = 26 ÷ 2 = 13.',
        'Answer: 13',
      ],
    },
    {
      q: 'The two bases of a trapezoid measure 3 ft and 21 ft. How long is the midsegment, in feet?',
      a: '12',
      steps: [
        'The midsegment joins the midpoints of the two legs, so it is half the sum of the bases.',
        '(3 + 21) ÷ 2 = 24 ÷ 2 = 12.',
        'Answer: 12',
      ],
    },
    {
      q: 'The two bases of a trapezoid measure 11 ft and 31 ft. How long is the midsegment, in feet?',
      a: '21',
      steps: [
        'The midsegment joins the midpoints of the two legs, so it is half the sum of the bases.',
        '(11 + 31) ÷ 2 = 42 ÷ 2 = 21.',
        'Answer: 21',
      ],
    },
    {
      q: 'A tabletop is a trapezoid with parallel sides of 17 m and 14 m and a height of 12 m. What is its area, in square meters?',
      a: '186',
      steps: [
        'Area of a trapezoid = ½ × height × (base 1 + base 2).',
        '½ × 12 × (17 + 14) = ½ × 12 × 31 = 186.',
        'Answer: 186',
      ],
    },
    {
      q: 'A tabletop is a trapezoid with parallel sides of 6 m and 24 m and a height of 16 m. What is its area, in square meters?',
      a: '240',
      steps: [
        'Area of a trapezoid = ½ × height × (base 1 + base 2).',
        '½ × 16 × (6 + 24) = ½ × 16 × 30 = 240.',
        'Answer: 240',
      ],
    },
    {
      q: 'A tabletop is a trapezoid with parallel sides of 16 m and 14 m and a height of 5 m. What is its area, in square meters?',
      a: '75',
      steps: [
        'Area of a trapezoid = ½ × height × (base 1 + base 2).',
        '½ × 5 × (16 + 14) = ½ × 5 × 30 = 75.',
        'Answer: 75',
      ],
    },
    {
      q: 'A tabletop is a trapezoid with parallel sides of 14 m and 30 m and a height of 11 m. What is its area, in square meters?',
      a: '242',
      steps: [
        'Area of a trapezoid = ½ × height × (base 1 + base 2).',
        '½ × 11 × (14 + 30) = ½ × 11 × 44 = 242.',
        'Answer: 242',
      ],
    },
    {
      q: 'A tabletop is a trapezoid with parallel sides of 3 m and 13 m and a height of 13 m. What is its area, in square meters?',
      a: '104',
      steps: [
        'Area of a trapezoid = ½ × height × (base 1 + base 2).',
        '½ × 13 × (3 + 13) = ½ × 13 × 16 = 104.',
        'Answer: 104',
      ],
    },
    {
      q: 'A tabletop is a trapezoid with parallel sides of 14 m and 8 m and a height of 5 m. What is its area, in square meters?',
      a: '55',
      steps: [
        'Area of a trapezoid = ½ × height × (base 1 + base 2).',
        '½ × 5 × (14 + 8) = ½ × 5 × 22 = 55.',
        'Answer: 55',
      ],
    },
    {
      q: 'A trapezoid has a midsegment of 20 inches and one base of 26 inches. What is the length of the other base, in inches?',
      a: '14',
      steps: [
        'The midsegment is half the sum of the bases, so the two bases add up to twice the midsegment.',
        '2 × 20 = 40, so the other base is 40 − 26 = 14.',
        'Answer: 14',
      ],
    },
    {
      q: 'A trapezoid has a midsegment of 11 inches and one base of 17 inches. What is the length of the other base, in inches?',
      a: '5',
      steps: [
        'The midsegment is half the sum of the bases, so the two bases add up to twice the midsegment.',
        '2 × 11 = 22, so the other base is 22 − 17 = 5.',
        'Answer: 5',
      ],
    },
    {
      q: 'A trapezoid has a midsegment of 30 inches and one base of 50 inches. What is the length of the other base, in inches?',
      a: '10',
      steps: [
        'The midsegment is half the sum of the bases, so the two bases add up to twice the midsegment.',
        '2 × 30 = 60, so the other base is 60 − 50 = 10.',
        'Answer: 10',
      ],
    },
    {
      q: 'A trapezoid has a midsegment of 20 inches and one base of 16 inches. What is the length of the other base, in inches?',
      a: '24',
      steps: [
        'The midsegment is half the sum of the bases, so the two bases add up to twice the midsegment.',
        '2 × 20 = 40, so the other base is 40 − 16 = 24.',
        'Answer: 24',
      ],
    },
    {
      q: 'A trapezoid has an area of 75 square feet and bases of 16 feet and 9 feet. What is its height, in feet?',
      a: '6',
      steps: [
        'Area = ½ × height × (base 1 + base 2), so height = 2 × area ÷ (base 1 + base 2).',
        '2 × 75 = 150, and 16 + 9 = 25.',
        '150 ÷ 25 = 6.',
        'Answer: 6',
      ],
    },
    {
      q: 'A trapezoid has an area of 99 square feet and bases of 11 feet and 7 feet. What is its height, in feet?',
      a: '11',
      steps: [
        'Area = ½ × height × (base 1 + base 2), so height = 2 × area ÷ (base 1 + base 2).',
        '2 × 99 = 198, and 11 + 7 = 18.',
        '198 ÷ 18 = 11.',
        'Answer: 11',
      ],
    },
    {
      q: 'A trapezoid has an area of 42 square feet and bases of 7 feet and 14 feet. What is its height, in feet?',
      a: '4',
      steps: [
        'Area = ½ × height × (base 1 + base 2), so height = 2 × area ÷ (base 1 + base 2).',
        '2 × 42 = 84, and 7 + 14 = 21.',
        '84 ÷ 21 = 4.',
        'Answer: 4',
      ],
    },
    {
      q: 'A trapezoid has an area of 196 square feet and bases of 10 feet and 18 feet. What is its height, in feet?',
      a: '14',
      steps: [
        'Area = ½ × height × (base 1 + base 2), so height = 2 × area ÷ (base 1 + base 2).',
        '2 × 196 = 392, and 10 + 18 = 28.',
        '392 ÷ 28 = 14.',
        'Answer: 14',
      ],
    },
    {
      q: 'A trapezoid has an area of 145 square feet and bases of 14 feet and 15 feet. What is its height, in feet?',
      a: '10',
      steps: [
        'Area = ½ × height × (base 1 + base 2), so height = 2 × area ÷ (base 1 + base 2).',
        '2 × 145 = 290, and 14 + 15 = 29.',
        '290 ÷ 29 = 10.',
        'Answer: 10',
      ],
    },
    {
      q: 'A trapezoid has an area of 117 square feet and bases of 16 feet and 23 feet. What is its height, in feet?',
      a: '6',
      steps: [
        'Area = ½ × height × (base 1 + base 2), so height = 2 × area ÷ (base 1 + base 2).',
        '2 × 117 = 234, and 16 + 23 = 39.',
        '234 ÷ 39 = 6.',
        'Answer: 6',
      ],
    },
    {
      q: 'An isosceles trapezoid has bases of 11 and 51 and a height of 21. What is its perimeter?',
      a: '120',
      steps: [
        'Each end sticks out by (51 − 11) ÷ 2 = 20.',
        'A leg is the hypotenuse of a right triangle with legs 20 and 21: 20² + 21² = 841, so the leg is 29.',
        'Perimeter = 11 + 51 + 2 × 29 = 120.',
        'Answer: 120',
      ],
    },
    {
      q: 'An isosceles trapezoid has bases of 17 and 41 and a height of 5. What is its perimeter?',
      a: '84',
      steps: [
        'Each end sticks out by (41 − 17) ÷ 2 = 12.',
        'A leg is the hypotenuse of a right triangle with legs 12 and 5: 12² + 5² = 169, so the leg is 13.',
        'Perimeter = 17 + 41 + 2 × 13 = 84.',
        'Answer: 84',
      ],
    },
    {
      q: 'An isosceles trapezoid has bases of 18 and 138 and a height of 11. What is its perimeter?',
      a: '278',
      steps: [
        'Each end sticks out by (138 − 18) ÷ 2 = 60.',
        'A leg is the hypotenuse of a right triangle with legs 60 and 11: 60² + 11² = 3721, so the leg is 61.',
        'Perimeter = 18 + 138 + 2 × 61 = 278.',
        'Answer: 278',
      ],
    },
    {
      q: 'An isosceles trapezoid has bases of 12 and 18 and a height of 4. What is its perimeter?',
      a: '40',
      steps: [
        'Each end sticks out by (18 − 12) ÷ 2 = 3.',
        'A leg is the hypotenuse of a right triangle with legs 3 and 4: 3² + 4² = 25, so the leg is 5.',
        'Perimeter = 12 + 18 + 2 × 5 = 40.',
        'Answer: 40',
      ],
    },
    {
      q: 'An isosceles trapezoid has bases of 6 and 12 and a height of 4. What is its perimeter?',
      a: '28',
      steps: [
        'Each end sticks out by (12 − 6) ÷ 2 = 3.',
        'A leg is the hypotenuse of a right triangle with legs 3 and 4: 3² + 4² = 25, so the leg is 5.',
        'Perimeter = 6 + 12 + 2 × 5 = 28.',
        'Answer: 28',
      ],
    },
    {
      q: 'An isosceles trapezoid has bases of 9 and 57 and a height of 7. What is its perimeter?',
      a: '116',
      steps: [
        'Each end sticks out by (57 − 9) ÷ 2 = 24.',
        'A leg is the hypotenuse of a right triangle with legs 24 and 7: 24² + 7² = 625, so the leg is 25.',
        'Perimeter = 9 + 57 + 2 × 25 = 116.',
        'Answer: 116',
      ],
    },
    {
      q: 'A trapezoid has vertices at (0, 0), (10, 0), (6, 4) and (2, 4). How long is its midsegment?',
      a: '7',
      steps: [
        'The bases are the two horizontal sides: the bottom is 10 units and the top is 4 units.',
        'The midsegment is half their sum: (10 + 4) ÷ 2 = 7.',
        'Answer: 7',
      ],
      fig: {
        kind: 'grid',
        x: [-1, 11],
        y: [-1, 5],
        pts: [
          {
            at: [0, 0],
          },
          {
            at: [10, 0],
          },
          {
            at: [6, 4],
          },
          {
            at: [2, 4],
          },
        ],
        shapes: [
          {
            pts: [
              [0, 0],
              [10, 0],
              [6, 4],
              [2, 4],
            ],
          },
        ],
      },
    },
    {
      q: 'A trapezoid has vertices at (0, 0), (5, 0), (4, 3) and (1, 3). How long is its midsegment?',
      a: '4',
      steps: [
        'The bases are the two horizontal sides: the bottom is 5 units and the top is 3 units.',
        'The midsegment is half their sum: (5 + 3) ÷ 2 = 4.',
        'Answer: 4',
      ],
      fig: {
        kind: 'grid',
        x: [-1, 6],
        y: [-1, 4],
        pts: [
          {
            at: [0, 0],
          },
          {
            at: [5, 0],
          },
          {
            at: [4, 3],
          },
          {
            at: [1, 3],
          },
        ],
        shapes: [
          {
            pts: [
              [0, 0],
              [5, 0],
              [4, 3],
              [1, 3],
            ],
          },
        ],
      },
    },
    {
      q: 'A trapezoid has vertices at (0, 0), (6, 0), (5, 4) and (1, 4). How long is its midsegment?',
      a: '5',
      steps: [
        'The bases are the two horizontal sides: the bottom is 6 units and the top is 4 units.',
        'The midsegment is half their sum: (6 + 4) ÷ 2 = 5.',
        'Answer: 5',
      ],
      fig: {
        kind: 'grid',
        x: [-1, 7],
        y: [-1, 5],
        pts: [
          {
            at: [0, 0],
          },
          {
            at: [6, 0],
          },
          {
            at: [5, 4],
          },
          {
            at: [1, 4],
          },
        ],
        shapes: [
          {
            pts: [
              [0, 0],
              [6, 0],
              [5, 4],
              [1, 4],
            ],
          },
        ],
      },
    },
    {
      q: 'A trapezoid has vertices at (0, 0), (8, 0), (3, 6) and (1, 6). How long is its midsegment?',
      a: '5',
      steps: [
        'The bases are the two horizontal sides: the bottom is 8 units and the top is 2 units.',
        'The midsegment is half their sum: (8 + 2) ÷ 2 = 5.',
        'Answer: 5',
      ],
      fig: {
        kind: 'grid',
        x: [-1, 9],
        y: [-1, 7],
        pts: [
          {
            at: [0, 0],
          },
          {
            at: [8, 0],
          },
          {
            at: [3, 6],
          },
          {
            at: [1, 6],
          },
        ],
        shapes: [
          {
            pts: [
              [0, 0],
              [8, 0],
              [3, 6],
              [1, 6],
            ],
          },
        ],
      },
    },
    {
      q: 'A trapezoid has vertices at (0, 0), (7, 0), (6, 6) and (3, 6). How long is its midsegment?',
      a: '5',
      steps: [
        'The bases are the two horizontal sides: the bottom is 7 units and the top is 3 units.',
        'The midsegment is half their sum: (7 + 3) ÷ 2 = 5.',
        'Answer: 5',
      ],
      fig: {
        kind: 'grid',
        x: [-1, 8],
        y: [-1, 7],
        pts: [
          {
            at: [0, 0],
          },
          {
            at: [7, 0],
          },
          {
            at: [6, 6],
          },
          {
            at: [3, 6],
          },
        ],
        shapes: [
          {
            pts: [
              [0, 0],
              [7, 0],
              [6, 6],
              [3, 6],
            ],
          },
        ],
      },
    },
    {
      q: 'A trapezoid has vertices at (0, 0), (6, 0), (5, 5) and (3, 5). How long is its midsegment?',
      a: '4',
      steps: [
        'The bases are the two horizontal sides: the bottom is 6 units and the top is 2 units.',
        'The midsegment is half their sum: (6 + 2) ÷ 2 = 4.',
        'Answer: 4',
      ],
      fig: {
        kind: 'grid',
        x: [-1, 7],
        y: [-1, 6],
        pts: [
          {
            at: [0, 0],
          },
          {
            at: [6, 0],
          },
          {
            at: [5, 5],
          },
          {
            at: [3, 5],
          },
        ],
        shapes: [
          {
            pts: [
              [0, 0],
              [6, 0],
              [5, 5],
              [3, 5],
            ],
          },
        ],
      },
    },
    {
      q: 'A trapezoid has a top base of 2, a bottom base of 14 and a height of 4. Its midsegment is drawn. What is the area of the part below the midsegment?',
      a: '22',
      steps: [
        'The midsegment is halfway up, so the lower part has height 4 ÷ 2 = 2.',
        'Its two bases are the midsegment, (2 + 14) ÷ 2 = 8, and the bottom base 14.',
        'Area = ½ × 2 × (8 + 14) = 22.',
        'Answer: 22',
      ],
    },
    {
      q: 'A trapezoid has a top base of 6, a bottom base of 22 and a height of 4. Its midsegment is drawn. What is the area of the part below the midsegment?',
      a: '36',
      steps: [
        'The midsegment is halfway up, so the lower part has height 4 ÷ 2 = 2.',
        'Its two bases are the midsegment, (6 + 22) ÷ 2 = 14, and the bottom base 22.',
        'Area = ½ × 2 × (14 + 22) = 36.',
        'Answer: 36',
      ],
    },
    {
      q: 'A trapezoid has a top base of 12, a bottom base of 20 and a height of 8. Its midsegment is drawn. What is the area of the part below the midsegment?',
      a: '72',
      steps: [
        'The midsegment is halfway up, so the lower part has height 8 ÷ 2 = 4.',
        'Its two bases are the midsegment, (12 + 20) ÷ 2 = 16, and the bottom base 20.',
        'Area = ½ × 4 × (16 + 20) = 72.',
        'Answer: 72',
      ],
    },
    {
      q: 'A trapezoid has a top base of 15, a bottom base of 23 and a height of 6. Its midsegment is drawn. What is the area of the part below the midsegment?',
      a: '63',
      steps: [
        'The midsegment is halfway up, so the lower part has height 6 ÷ 2 = 3.',
        'Its two bases are the midsegment, (15 + 23) ÷ 2 = 19, and the bottom base 23.',
        'Area = ½ × 3 × (19 + 23) = 63.',
        'Answer: 63',
      ],
    },
    {
      q: 'A trapezoid has a top base of 8, a bottom base of 10 and a height of 16. Its midsegment is drawn. What is the area of the part below the midsegment?',
      a: '76',
      steps: [
        'The midsegment is halfway up, so the lower part has height 16 ÷ 2 = 8.',
        'Its two bases are the midsegment, (8 + 10) ÷ 2 = 9, and the bottom base 10.',
        'Area = ½ × 8 × (9 + 10) = 76.',
        'Answer: 76',
      ],
    },
    {
      q: 'A trapezoid has a top base of 14, a bottom base of 22 and a height of 12. Its midsegment is drawn. What is the area of the part below the midsegment?',
      a: '120',
      steps: [
        'The midsegment is halfway up, so the lower part has height 12 ÷ 2 = 6.',
        'Its two bases are the midsegment, (14 + 22) ÷ 2 = 18, and the bottom base 22.',
        'Area = ½ × 6 × (18 + 22) = 120.',
        'Answer: 120',
      ],
    },
    {
      q: 'The bases of a trapezoid are (x + 4) and (2x + 3), and its midsegment is 14. What is the value of x?',
      a: '7',
      steps: [
        'Twice the midsegment is the sum of the bases.',
        '(x + 4) + (2x + 3) = 3x + 7, and 2 × 14 = 28.',
        '3x + 7 = 28, so 3x = 21 and x = 7.',
        'Answer: 7',
      ],
    },
    {
      q: 'The bases of a trapezoid are (2x + 3) and (x + 7), and its midsegment is 17. What is the value of x?',
      a: '8',
      steps: [
        'Twice the midsegment is the sum of the bases.',
        '(2x + 3) + (x + 7) = 3x + 10, and 2 × 17 = 34.',
        '3x + 10 = 34, so 3x = 24 and x = 8.',
        'Answer: 8',
      ],
    },
    {
      q: 'The bases of a trapezoid are (x + 2) and (3x + 12), and its midsegment is 13. What is the value of x?',
      a: '3',
      steps: [
        'Twice the midsegment is the sum of the bases.',
        '(x + 2) + (3x + 12) = 4x + 14, and 2 × 13 = 26.',
        '4x + 14 = 26, so 4x = 12 and x = 3.',
        'Answer: 3',
      ],
    },
    {
      q: 'The bases of a trapezoid are (4x + 10) and (4x + 4), and its midsegment is 39. What is the value of x?',
      a: '8',
      steps: [
        'Twice the midsegment is the sum of the bases.',
        '(4x + 10) + (4x + 4) = 8x + 14, and 2 × 39 = 78.',
        '8x + 14 = 78, so 8x = 64 and x = 8.',
        'Answer: 8',
      ],
    },
    {
      q: 'The bases of a trapezoid are (2x + 1) and (2x + 5), and its midsegment is 23. What is the value of x?',
      a: '10',
      steps: [
        'Twice the midsegment is the sum of the bases.',
        '(2x + 1) + (2x + 5) = 4x + 6, and 2 × 23 = 46.',
        '4x + 6 = 46, so 4x = 40 and x = 10.',
        'Answer: 10',
      ],
    },
    {
      q: 'An isosceles trapezoid has bases of 19 and 59 and legs of 29. What is its height?',
      a: '21',
      steps: [
        'Each end sticks out by (59 − 19) ÷ 2 = 20.',
        'The leg is the hypotenuse of a right triangle with one leg 20: 20² + height² = 29².',
        'height² = 841 − 400 = 441, so the height is 21.',
        'Answer: 21',
      ],
    },
    {
      q: 'An isosceles trapezoid has bases of 8 and 30 and legs of 61. What is its height?',
      a: '60',
      steps: [
        'Each end sticks out by (30 − 8) ÷ 2 = 11.',
        'The leg is the hypotenuse of a right triangle with one leg 11: 11² + height² = 61².',
        'height² = 3721 − 121 = 3600, so the height is 60.',
        'Answer: 60',
      ],
    },
    {
      q: 'An isosceles trapezoid has bases of 15 and 63 and legs of 25. What is its height?',
      a: '7',
      steps: [
        'Each end sticks out by (63 − 15) ÷ 2 = 24.',
        'The leg is the hypotenuse of a right triangle with one leg 24: 24² + height² = 25².',
        'height² = 625 − 576 = 49, so the height is 7.',
        'Answer: 7',
      ],
    },
    {
      q: 'An isosceles trapezoid has bases of 2 and 42 and legs of 29. What is its height?',
      a: '21',
      steps: [
        'Each end sticks out by (42 − 2) ÷ 2 = 20.',
        'The leg is the hypotenuse of a right triangle with one leg 20: 20² + height² = 29².',
        'height² = 841 − 400 = 441, so the height is 21.',
        'Answer: 21',
      ],
    },
    {
      q: 'An isosceles trapezoid has bases of 5 and 11 and legs of 5. What is its height?',
      a: '4',
      steps: [
        'Each end sticks out by (11 − 5) ÷ 2 = 3.',
        'The leg is the hypotenuse of a right triangle with one leg 3: 3² + height² = 5².',
        'height² = 25 − 9 = 16, so the height is 4.',
        'Answer: 4',
      ],
    },
  ],
  polygons: [
    {
      q: 'A triangle has a base of 34 cm and a height of 27 cm. What is its area, in square centimeters?',
      a: '459',
      steps: ['Area of a triangle = ½ × base × height.', '½ × 34 × 27 = 459.', 'Answer: 459'],
    },
    {
      q: 'A triangle has a base of 25 cm and a height of 6 cm. What is its area, in square centimeters?',
      a: '75',
      steps: ['Area of a triangle = ½ × base × height.', '½ × 25 × 6 = 75.', 'Answer: 75'],
    },
    {
      q: 'A triangle has a base of 10 cm and a height of 11 cm. What is its area, in square centimeters?',
      a: '55',
      steps: ['Area of a triangle = ½ × base × height.', '½ × 10 × 11 = 55.', 'Answer: 55'],
    },
    {
      q: 'A triangle has a base of 32 cm and a height of 12 cm. What is its area, in square centimeters?',
      a: '192',
      steps: ['Area of a triangle = ½ × base × height.', '½ × 32 × 12 = 192.', 'Answer: 192'],
    },
    {
      q: 'A triangle has a base of 15 cm and a height of 10 cm. What is its area, in square centimeters?',
      a: '75',
      steps: ['Area of a triangle = ½ × base × height.', '½ × 15 × 10 = 75.', 'Answer: 75'],
    },
    {
      q: 'A triangle has a base of 7 cm and a height of 14 cm. What is its area, in square centimeters?',
      a: '49',
      steps: ['Area of a triangle = ½ × base × height.', '½ × 7 × 14 = 49.', 'Answer: 49'],
    },
    {
      q: 'A regular dodecagon has sides of 5 and an apothem of 12. What is its area?',
      a: '360',
      steps: [
        'Perimeter = 12 × 5 = 60.',
        'Area of a regular polygon = ½ × apothem × perimeter.',
        '½ × 12 × 60 = 360.',
        'Answer: 360',
      ],
    },
    {
      q: 'A regular dodecagon has sides of 7 and an apothem of 5. What is its area?',
      a: '210',
      steps: [
        'Perimeter = 12 × 7 = 84.',
        'Area of a regular polygon = ½ × apothem × perimeter.',
        '½ × 5 × 84 = 210.',
        'Answer: 210',
      ],
    },
    {
      q: 'A regular octagon has sides of 12 and an apothem of 12. What is its area?',
      a: '576',
      steps: [
        'Perimeter = 8 × 12 = 96.',
        'Area of a regular polygon = ½ × apothem × perimeter.',
        '½ × 12 × 96 = 576.',
        'Answer: 576',
      ],
    },
    {
      q: 'A regular dodecagon has sides of 2 and an apothem of 10. What is its area?',
      a: '120',
      steps: [
        'Perimeter = 12 × 2 = 24.',
        'Area of a regular polygon = ½ × apothem × perimeter.',
        '½ × 10 × 24 = 120.',
        'Answer: 120',
      ],
    },
    {
      q: 'A regular hexagon has sides of 12 and an apothem of 11. What is its area?',
      a: '396',
      steps: [
        'Perimeter = 6 × 12 = 72.',
        'Area of a regular polygon = ½ × apothem × perimeter.',
        '½ × 11 × 72 = 396.',
        'Answer: 396',
      ],
    },
    {
      q: 'A regular hexagon has sides of 11 and an apothem of 10. What is its area?',
      a: '330',
      steps: [
        'Perimeter = 6 × 11 = 66.',
        'Area of a regular polygon = ½ × apothem × perimeter.',
        '½ × 10 × 66 = 330.',
        'Answer: 330',
      ],
    },
    {
      q: 'A triangle has an area of 96 square inches and a height of 16 inches. What is the length of its base, in inches?',
      a: '12',
      steps: [
        'Area = ½ × base × height, so base = 2 × area ÷ height.',
        '2 × 96 = 192, and 192 ÷ 16 = 12.',
        'Answer: 12',
      ],
    },
    {
      q: 'A triangle has an area of 36 square inches and a height of 6 inches. What is the length of its base, in inches?',
      a: '12',
      steps: [
        'Area = ½ × base × height, so base = 2 × area ÷ height.',
        '2 × 36 = 72, and 72 ÷ 6 = 12.',
        'Answer: 12',
      ],
    },
    {
      q: 'A triangle has an area of 81 square inches and a height of 18 inches. What is the length of its base, in inches?',
      a: '9',
      steps: [
        'Area = ½ × base × height, so base = 2 × area ÷ height.',
        '2 × 81 = 162, and 162 ÷ 18 = 9.',
        'Answer: 9',
      ],
    },
    {
      q: 'A triangle has an area of 112 square inches and a height of 8 inches. What is the length of its base, in inches?',
      a: '28',
      steps: [
        'Area = ½ × base × height, so base = 2 × area ÷ height.',
        '2 × 112 = 224, and 224 ÷ 8 = 28.',
        'Answer: 28',
      ],
    },
    {
      q: 'A regular dodecagon with sides of 9 has an area of 162. What is its apothem?',
      a: '3',
      steps: [
        'Perimeter = 12 × 9 = 108.',
        'Area = ½ × apothem × perimeter, so apothem = 2 × area ÷ perimeter.',
        '2 × 162 = 324, and 324 ÷ 108 = 3.',
        'Answer: 3',
      ],
    },
    {
      q: 'A regular pentagon with sides of 10 has an area of 200. What is its apothem?',
      a: '8',
      steps: [
        'Perimeter = 5 × 10 = 50.',
        'Area = ½ × apothem × perimeter, so apothem = 2 × area ÷ perimeter.',
        '2 × 200 = 400, and 400 ÷ 50 = 8.',
        'Answer: 8',
      ],
    },
    {
      q: 'A regular dodecagon with sides of 10 has an area of 120. What is its apothem?',
      a: '2',
      steps: [
        'Perimeter = 12 × 10 = 120.',
        'Area = ½ × apothem × perimeter, so apothem = 2 × area ÷ perimeter.',
        '2 × 120 = 240, and 240 ÷ 120 = 2.',
        'Answer: 2',
      ],
    },
    {
      q: 'A regular pentagon with sides of 8 has an area of 140. What is its apothem?',
      a: '7',
      steps: [
        'Perimeter = 5 × 8 = 40.',
        'Area = ½ × apothem × perimeter, so apothem = 2 × area ÷ perimeter.',
        '2 × 140 = 280, and 280 ÷ 40 = 7.',
        'Answer: 7',
      ],
    },
    {
      q: 'A regular hexagon with sides of 6 has an area of 234. What is its apothem?',
      a: '13',
      steps: [
        'Perimeter = 6 × 6 = 36.',
        'Area = ½ × apothem × perimeter, so apothem = 2 × area ÷ perimeter.',
        '2 × 234 = 468, and 468 ÷ 36 = 13.',
        'Answer: 13',
      ],
    },
    {
      q: 'A regular dodecagon with sides of 5 has an area of 330. What is its apothem?',
      a: '11',
      steps: [
        'Perimeter = 12 × 5 = 60.',
        'Area = ½ × apothem × perimeter, so apothem = 2 × area ÷ perimeter.',
        '2 × 330 = 660, and 660 ÷ 60 = 11.',
        'Answer: 11',
      ],
    },
    {
      q: 'The front of a shed is a rectangle 6 feet wide and 3 feet tall with a triangular roof of height 2 feet on top. What is the total area, in square feet?',
      a: '24',
      steps: [
        'Rectangle: 6 × 3 = 18.',
        'Triangle: ½ × 6 × 2 = 6.',
        'Total = 18 + 6 = 24.',
        'Answer: 24',
      ],
    },
    {
      q: 'The front of a shed is a rectangle 4 feet wide and 3 feet tall with a triangular roof of height 2 feet on top. What is the total area, in square feet?',
      a: '16',
      steps: [
        'Rectangle: 4 × 3 = 12.',
        'Triangle: ½ × 4 × 2 = 4.',
        'Total = 12 + 4 = 16.',
        'Answer: 16',
      ],
    },
    {
      q: 'The front of a shed is a rectangle 5 feet wide and 6 feet tall with a triangular roof of height 12 feet on top. What is the total area, in square feet?',
      a: '60',
      steps: [
        'Rectangle: 5 × 6 = 30.',
        'Triangle: ½ × 5 × 12 = 30.',
        'Total = 30 + 30 = 60.',
        'Answer: 60',
      ],
    },
    {
      q: 'The front of a shed is a rectangle 5 feet wide and 11 feet tall with a triangular roof of height 8 feet on top. What is the total area, in square feet?',
      a: '75',
      steps: [
        'Rectangle: 5 × 11 = 55.',
        'Triangle: ½ × 5 × 8 = 20.',
        'Total = 55 + 20 = 75.',
        'Answer: 75',
      ],
    },
    {
      q: 'The front of a shed is a rectangle 19 feet wide and 4 feet tall with a triangular roof of height 2 feet on top. What is the total area, in square feet?',
      a: '95',
      steps: [
        'Rectangle: 19 × 4 = 76.',
        'Triangle: ½ × 19 × 2 = 19.',
        'Total = 76 + 19 = 95.',
        'Answer: 95',
      ],
    },
    {
      q: 'The front of a shed is a rectangle 6 feet wide and 11 feet tall with a triangular roof of height 6 feet on top. What is the total area, in square feet?',
      a: '84',
      steps: [
        'Rectangle: 6 × 11 = 66.',
        'Triangle: ½ × 6 × 6 = 18.',
        'Total = 66 + 18 = 84.',
        'Answer: 84',
      ],
    },
    {
      q: 'A right triangle has legs of 30 and 16 and a hypotenuse of 34. What is its area?',
      a: '240',
      steps: [
        'In a right triangle the two legs are the base and the height.',
        '½ × 30 × 16 = 240. The hypotenuse is not used.',
        'Answer: 240',
      ],
    },
    {
      q: 'A right triangle has legs of 42 and 40 and a hypotenuse of 58. What is its area?',
      a: '840',
      steps: [
        'In a right triangle the two legs are the base and the height.',
        '½ × 42 × 40 = 840. The hypotenuse is not used.',
        'Answer: 840',
      ],
    },
    {
      q: 'A right triangle has legs of 45 and 28 and a hypotenuse of 53. What is its area?',
      a: '630',
      steps: [
        'In a right triangle the two legs are the base and the height.',
        '½ × 45 × 28 = 630. The hypotenuse is not used.',
        'Answer: 630',
      ],
    },
    {
      q: 'A right triangle has legs of 15 and 36 and a hypotenuse of 39. What is its area?',
      a: '270',
      steps: [
        'In a right triangle the two legs are the base and the height.',
        '½ × 15 × 36 = 270. The hypotenuse is not used.',
        'Answer: 270',
      ],
    },
    {
      q: 'A right triangle has legs of 16 and 30 and a hypotenuse of 34. What is its area?',
      a: '240',
      steps: [
        'In a right triangle the two legs are the base and the height.',
        '½ × 16 × 30 = 240. The hypotenuse is not used.',
        'Answer: 240',
      ],
    },
    {
      q: 'A right triangle has legs of 63 and 16 and a hypotenuse of 65. What is its area?',
      a: '504',
      steps: [
        'In a right triangle the two legs are the base and the height.',
        '½ × 63 × 16 = 504. The hypotenuse is not used.',
        'Answer: 504',
      ],
    },
    {
      q: 'A rectangle measures 22 by 16. A triangle with a base of 16 and a height of 2 is cut out of it. What area is left?',
      a: '336',
      steps: [
        'Rectangle: 22 × 16 = 352.',
        'Triangle: ½ × 16 × 2 = 16.',
        '352 − 16 = 336.',
        'Answer: 336',
      ],
    },
    {
      q: 'A rectangle measures 10 by 8. A triangle with a base of 8 and a height of 7 is cut out of it. What area is left?',
      a: '52',
      steps: [
        'Rectangle: 10 × 8 = 80.',
        'Triangle: ½ × 8 × 7 = 28.',
        '80 − 28 = 52.',
        'Answer: 52',
      ],
    },
    {
      q: 'A rectangle measures 10 by 10. A triangle with a base of 2 and a height of 2 is cut out of it. What area is left?',
      a: '98',
      steps: [
        'Rectangle: 10 × 10 = 100.',
        'Triangle: ½ × 2 × 2 = 2.',
        '100 − 2 = 98.',
        'Answer: 98',
      ],
    },
    {
      q: 'A rectangle measures 20 by 6. A triangle with a base of 6 and a height of 6 is cut out of it. What area is left?',
      a: '102',
      steps: [
        'Rectangle: 20 × 6 = 120.',
        'Triangle: ½ × 6 × 6 = 18.',
        '120 − 18 = 102.',
        'Answer: 102',
      ],
    },
    {
      q: 'A rectangle measures 18 by 6. A triangle with a base of 11 and a height of 6 is cut out of it. What area is left?',
      a: '75',
      steps: [
        'Rectangle: 18 × 6 = 108.',
        'Triangle: ½ × 11 × 6 = 33.',
        '108 − 33 = 75.',
        'Answer: 75',
      ],
    },
    {
      q: 'A rectangle measures 17 by 11. A triangle with a base of 11 and a height of 2 is cut out of it. What area is left?',
      a: '176',
      steps: [
        'Rectangle: 17 × 11 = 187.',
        'Triangle: ½ × 11 × 2 = 11.',
        '187 − 11 = 176.',
        'Answer: 176',
      ],
    },
    {
      q: 'A regular decagon has an area of 80 and an apothem of 8. How long is each side?',
      a: '2',
      steps: [
        'Area = ½ × apothem × perimeter, so perimeter = 2 × area ÷ apothem.',
        '2 × 80 ÷ 8 = 160 ÷ 8 = 20.',
        'A regular decagon has 10 equal sides: 20 ÷ 10 = 2.',
        'Answer: 2',
      ],
    },
    {
      q: 'A regular octagon has an area of 360 and an apothem of 10. How long is each side?',
      a: '9',
      steps: [
        'Area = ½ × apothem × perimeter, so perimeter = 2 × area ÷ apothem.',
        '2 × 360 ÷ 10 = 720 ÷ 10 = 72.',
        'A regular octagon has 8 equal sides: 72 ÷ 8 = 9.',
        'Answer: 9',
      ],
    },
    {
      q: 'A regular decagon has an area of 275 and an apothem of 11. How long is each side?',
      a: '5',
      steps: [
        'Area = ½ × apothem × perimeter, so perimeter = 2 × area ÷ apothem.',
        '2 × 275 ÷ 11 = 550 ÷ 11 = 50.',
        'A regular decagon has 10 equal sides: 50 ÷ 10 = 5.',
        'Answer: 5',
      ],
    },
    {
      q: 'A regular decagon has an area of 360 and an apothem of 12. How long is each side?',
      a: '6',
      steps: [
        'Area = ½ × apothem × perimeter, so perimeter = 2 × area ÷ apothem.',
        '2 × 360 ÷ 12 = 720 ÷ 12 = 60.',
        'A regular decagon has 10 equal sides: 60 ÷ 10 = 6.',
        'Answer: 6',
      ],
    },
    {
      q: 'A regular hexagon has an area of 231 and an apothem of 11. How long is each side?',
      a: '7',
      steps: [
        'Area = ½ × apothem × perimeter, so perimeter = 2 × area ÷ apothem.',
        '2 × 231 ÷ 11 = 462 ÷ 11 = 42.',
        'A regular hexagon has 6 equal sides: 42 ÷ 6 = 7.',
        'Answer: 7',
      ],
    },
    {
      q: 'A triangle has a base of (x + 3) and a height of 6. Its area is 15. What is the value of x?',
      a: '2',
      steps: [
        'Area = ½ × base × height, so base = 2 × area ÷ height.',
        '2 × 15 ÷ 6 = 5, so x + 3 = 5.',
        '1x = 2, so x = 2.',
        'Answer: 2',
      ],
    },
    {
      q: 'A triangle has a base of (2x + 6) and a height of 3. Its area is 27. What is the value of x?',
      a: '6',
      steps: [
        'Area = ½ × base × height, so base = 2 × area ÷ height.',
        '2 × 27 ÷ 3 = 18, so 2x + 6 = 18.',
        '2x = 12, so x = 6.',
        'Answer: 6',
      ],
    },
    {
      q: 'A triangle has a base of (2x + 2) and a height of 9. Its area is 63. What is the value of x?',
      a: '6',
      steps: [
        'Area = ½ × base × height, so base = 2 × area ÷ height.',
        '2 × 63 ÷ 9 = 14, so 2x + 2 = 14.',
        '2x = 12, so x = 6.',
        'Answer: 6',
      ],
    },
    {
      q: 'A triangle has a base of (3x + 9) and a height of 4. Its area is 42. What is the value of x?',
      a: '4',
      steps: [
        'Area = ½ × base × height, so base = 2 × area ÷ height.',
        '2 × 42 ÷ 4 = 21, so 3x + 9 = 21.',
        '3x = 12, so x = 4.',
        'Answer: 4',
      ],
    },
    {
      q: 'A triangle has a base of (3x + 3) and a height of 2. Its area is 18. What is the value of x?',
      a: '5',
      steps: [
        'Area = ½ × base × height, so base = 2 × area ÷ height.',
        '2 × 18 ÷ 2 = 18, so 3x + 3 = 18.',
        '3x = 15, so x = 5.',
        'Answer: 5',
      ],
    },
  ],
  similar: [
    {
      q: 'Rectangle A is 10 by 9. Rectangle B is similar to rectangle A and its longer matching side is 30. What is the length of the other side of rectangle B?',
      a: '27',
      steps: [
        'Matching sides are in the same ratio: 10/9 = 30/w.',
        'Cross multiply: 10w = 9 × 30 = 270.',
        'w = 270 ÷ 10 = 27.',
        'Answer: 27',
      ],
    },
    {
      q: 'Rectangle A is 9 by 6. Rectangle B is similar to rectangle A and its longer matching side is 36. What is the length of the other side of rectangle B?',
      a: '24',
      steps: [
        'Matching sides are in the same ratio: 9/6 = 36/w.',
        'Cross multiply: 9w = 6 × 36 = 216.',
        'w = 216 ÷ 9 = 24.',
        'Answer: 24',
      ],
    },
    {
      q: 'Rectangle A is 7 by 9. Rectangle B is similar to rectangle A and its longer matching side is 35. What is the length of the other side of rectangle B?',
      a: '45',
      steps: [
        'Matching sides are in the same ratio: 7/9 = 35/w.',
        'Cross multiply: 7w = 9 × 35 = 315.',
        'w = 315 ÷ 7 = 45.',
        'Answer: 45',
      ],
    },
    {
      q: 'Rectangle A is 14 by 5. Rectangle B is similar to rectangle A and its longer matching side is 28. What is the length of the other side of rectangle B?',
      a: '10',
      steps: [
        'Matching sides are in the same ratio: 14/5 = 28/w.',
        'Cross multiply: 14w = 5 × 28 = 140.',
        'w = 140 ÷ 14 = 10.',
        'Answer: 10',
      ],
    },
    {
      q: 'Rectangle A is 15 by 7. Rectangle B is similar to rectangle A and its longer matching side is 90. What is the length of the other side of rectangle B?',
      a: '42',
      steps: [
        'Matching sides are in the same ratio: 15/7 = 90/w.',
        'Cross multiply: 15w = 7 × 90 = 630.',
        'w = 630 ÷ 15 = 42.',
        'Answer: 42',
      ],
    },
    {
      q: 'Rectangle A is 2 by 3. Rectangle B is similar to rectangle A and its longer matching side is 4. What is the length of the other side of rectangle B?',
      a: '6',
      steps: [
        'Matching sides are in the same ratio: 2/3 = 4/w.',
        'Cross multiply: 2w = 3 × 4 = 12.',
        'w = 12 ÷ 2 = 6.',
        'Answer: 6',
      ],
    },
    {
      q: 'Triangle ABC is similar to triangle DEF. AB = 7, BC = 3 and DE = 35. How long is EF?',
      a: '15',
      steps: [
        'Matching sides of similar triangles are proportional, with the letters in the same order.',
        'AB/BC = DE/EF, so 7/3 = 35/EF.',
        '7 × EF = 3 × 35 = 105, so EF = 15.',
        'Answer: 15',
      ],
    },
    {
      q: 'Triangle ABC is similar to triangle DEF. AB = 10, BC = 13 and DE = 60. How long is EF?',
      a: '78',
      steps: [
        'Matching sides of similar triangles are proportional, with the letters in the same order.',
        'AB/BC = DE/EF, so 10/13 = 60/EF.',
        '10 × EF = 13 × 60 = 780, so EF = 78.',
        'Answer: 78',
      ],
    },
    {
      q: 'Triangle ABC is similar to triangle DEF. AB = 5, BC = 8 and DE = 15. How long is EF?',
      a: '24',
      steps: [
        'Matching sides of similar triangles are proportional, with the letters in the same order.',
        'AB/BC = DE/EF, so 5/8 = 15/EF.',
        '5 × EF = 8 × 15 = 120, so EF = 24.',
        'Answer: 24',
      ],
    },
    {
      q: 'Triangle ABC is similar to triangle DEF. AB = 3, BC = 5 and DE = 18. How long is EF?',
      a: '30',
      steps: [
        'Matching sides of similar triangles are proportional, with the letters in the same order.',
        'AB/BC = DE/EF, so 3/5 = 18/EF.',
        '3 × EF = 5 × 18 = 90, so EF = 30.',
        'Answer: 30',
      ],
    },
    {
      q: 'Triangle ABC is similar to triangle DEF. AB = 4, BC = 16 and DE = 8. How long is EF?',
      a: '32',
      steps: [
        'Matching sides of similar triangles are proportional, with the letters in the same order.',
        'AB/BC = DE/EF, so 4/16 = 8/EF.',
        '4 × EF = 16 × 8 = 128, so EF = 32.',
        'Answer: 32',
      ],
    },
    {
      q: 'Triangle ABC is similar to triangle DEF. AB = 5, BC = 10 and DE = 15. How long is EF?',
      a: '30',
      steps: [
        'Matching sides of similar triangles are proportional, with the letters in the same order.',
        'AB/BC = DE/EF, so 5/10 = 15/EF.',
        '5 × EF = 10 × 15 = 150, so EF = 30.',
        'Answer: 30',
      ],
    },
    {
      q: 'A figure with a side of 5 is similar to a larger figure whose matching side is 25. What is the scale factor from the small figure to the large one?',
      a: '5',
      steps: [
        'The scale factor is the matching side of the image divided by the side of the original.',
        '25 ÷ 5 = 5.',
        'Answer: 5',
      ],
    },
    {
      q: 'A figure with a side of 2 is similar to a larger figure whose matching side is 8. What is the scale factor from the small figure to the large one?',
      a: '4',
      steps: [
        'The scale factor is the matching side of the image divided by the side of the original.',
        '8 ÷ 2 = 4.',
        'Answer: 4',
      ],
    },
    {
      q: 'A figure with a side of 6 is similar to a larger figure whose matching side is 24. What is the scale factor from the small figure to the large one?',
      a: '4',
      steps: [
        'The scale factor is the matching side of the image divided by the side of the original.',
        '24 ÷ 6 = 4.',
        'Answer: 4',
      ],
    },
    {
      q: 'A figure with a side of 2 is similar to a larger figure whose matching side is 10. What is the scale factor from the small figure to the large one?',
      a: '5',
      steps: [
        'The scale factor is the matching side of the image divided by the side of the original.',
        '10 ÷ 2 = 5.',
        'Answer: 5',
      ],
    },
    {
      q: 'A person 4 feet tall casts a shadow 9 feet long. At the same time a flagpole casts a shadow 45 feet long. How tall is the flagpole, in feet?',
      a: '20',
      steps: [
        'The person and the flagpole make similar triangles with their shadows.',
        'height/shadow is the same for both: 4/9 = H/45.',
        '9H = 4 × 45 = 180, so H = 20.',
        'Answer: 20',
      ],
    },
    {
      q: 'A person 4 feet tall casts a shadow 4 feet long. At the same time a flagpole casts a shadow 28 feet long. How tall is the flagpole, in feet?',
      a: '28',
      steps: [
        'The person and the flagpole make similar triangles with their shadows.',
        'height/shadow is the same for both: 4/4 = H/28.',
        '4H = 4 × 28 = 112, so H = 28.',
        'Answer: 28',
      ],
    },
    {
      q: 'A person 7 feet tall casts a shadow 4 feet long. At the same time a flagpole casts a shadow 16 feet long. How tall is the flagpole, in feet?',
      a: '28',
      steps: [
        'The person and the flagpole make similar triangles with their shadows.',
        'height/shadow is the same for both: 7/4 = H/16.',
        '4H = 7 × 16 = 112, so H = 28.',
        'Answer: 28',
      ],
    },
    {
      q: 'A person 5 feet tall casts a shadow 5 feet long. At the same time a flagpole casts a shadow 45 feet long. How tall is the flagpole, in feet?',
      a: '45',
      steps: [
        'The person and the flagpole make similar triangles with their shadows.',
        'height/shadow is the same for both: 5/5 = H/45.',
        '5H = 5 × 45 = 225, so H = 45.',
        'Answer: 45',
      ],
    },
    {
      q: 'A person 7 feet tall casts a shadow 9 feet long. At the same time a flagpole casts a shadow 63 feet long. How tall is the flagpole, in feet?',
      a: '49',
      steps: [
        'The person and the flagpole make similar triangles with their shadows.',
        'height/shadow is the same for both: 7/9 = H/63.',
        '9H = 7 × 63 = 441, so H = 49.',
        'Answer: 49',
      ],
    },
    {
      q: 'A person 4 feet tall casts a shadow 5 feet long. At the same time a flagpole casts a shadow 30 feet long. How tall is the flagpole, in feet?',
      a: '24',
      steps: [
        'The person and the flagpole make similar triangles with their shadows.',
        'height/shadow is the same for both: 4/5 = H/30.',
        '5H = 4 × 30 = 120, so H = 24.',
        'Answer: 24',
      ],
    },
    {
      q: 'Two similar triangles have matching sides of 6 and 24. The smaller triangle has an area of 144. What is the area of the larger triangle?',
      a: '2304',
      steps: [
        'The scale factor is 24 ÷ 6 = 4.',
        'Areas are multiplied by the square of the scale factor: 4² = 16.',
        '144 × 16 = 2304.',
        'Answer: 2304',
      ],
    },
    {
      q: 'Two similar triangles have matching sides of 4 and 12. The smaller triangle has an area of 320. What is the area of the larger triangle?',
      a: '2880',
      steps: [
        'The scale factor is 12 ÷ 4 = 3.',
        'Areas are multiplied by the square of the scale factor: 3² = 9.',
        '320 × 9 = 2880.',
        'Answer: 2880',
      ],
    },
    {
      q: 'Two similar triangles have matching sides of 9 and 36. The smaller triangle has an area of 1377. What is the area of the larger triangle?',
      a: '22032',
      steps: [
        'The scale factor is 36 ÷ 9 = 4.',
        'Areas are multiplied by the square of the scale factor: 4² = 16.',
        '1377 × 16 = 22032.',
        'Answer: 22032',
      ],
    },
    {
      q: 'Two similar triangles have matching sides of 9 and 36. The smaller triangle has an area of 405. What is the area of the larger triangle?',
      a: '6480',
      steps: [
        'The scale factor is 36 ÷ 9 = 4.',
        'Areas are multiplied by the square of the scale factor: 4² = 16.',
        '405 × 16 = 6480.',
        'Answer: 6480',
      ],
    },
    {
      q: 'Two similar triangles have matching sides of 8 and 24. The smaller triangle has an area of 960. What is the area of the larger triangle?',
      a: '8640',
      steps: [
        'The scale factor is 24 ÷ 8 = 3.',
        'Areas are multiplied by the square of the scale factor: 3² = 9.',
        '960 × 9 = 8640.',
        'Answer: 8640',
      ],
    },
    {
      q: 'Two similar triangles have matching sides of 6 and 12. The smaller triangle has an area of 72. What is the area of the larger triangle?',
      a: '288',
      steps: [
        'The scale factor is 12 ÷ 6 = 2.',
        'Areas are multiplied by the square of the scale factor: 2² = 4.',
        '72 × 4 = 288.',
        'Answer: 288',
      ],
    },
    {
      q: 'In triangle ABC, a line parallel to BC crosses AB at D and AC at E. AD = 4, AB = 20 and AE = 12. How long is AC?',
      a: '60',
      steps: [
        'A line parallel to one side cuts a smaller triangle that is similar to the whole triangle.',
        'AD/AB = AE/AC, so 4/20 = 12/AC.',
        '4 × AC = 12 × 20, so AC = 60.',
        'Answer: 60',
      ],
    },
    {
      q: 'In triangle ABC, a line parallel to BC crosses AB at D and AC at E. AD = 6, AB = 12 and AE = 12. How long is AC?',
      a: '24',
      steps: [
        'A line parallel to one side cuts a smaller triangle that is similar to the whole triangle.',
        'AD/AB = AE/AC, so 6/12 = 12/AC.',
        '6 × AC = 12 × 12, so AC = 24.',
        'Answer: 24',
      ],
    },
    {
      q: 'In triangle ABC, a line parallel to BC crosses AB at D and AC at E. AD = 4, AB = 16 and AE = 7. How long is AC?',
      a: '28',
      steps: [
        'A line parallel to one side cuts a smaller triangle that is similar to the whole triangle.',
        'AD/AB = AE/AC, so 4/16 = 7/AC.',
        '4 × AC = 7 × 16, so AC = 28.',
        'Answer: 28',
      ],
    },
    {
      q: 'In triangle ABC, a line parallel to BC crosses AB at D and AC at E. AD = 4, AB = 12 and AE = 10. How long is AC?',
      a: '30',
      steps: [
        'A line parallel to one side cuts a smaller triangle that is similar to the whole triangle.',
        'AD/AB = AE/AC, so 4/12 = 10/AC.',
        '4 × AC = 10 × 12, so AC = 30.',
        'Answer: 30',
      ],
    },
    {
      q: 'In triangle ABC, a line parallel to BC crosses AB at D and AC at E. AD = 4, AB = 12 and AE = 9. How long is AC?',
      a: '27',
      steps: [
        'A line parallel to one side cuts a smaller triangle that is similar to the whole triangle.',
        'AD/AB = AE/AC, so 4/12 = 9/AC.',
        '4 × AC = 9 × 12, so AC = 27.',
        'Answer: 27',
      ],
    },
    {
      q: 'In triangle ABC, a line parallel to BC crosses AB at D and AC at E. AD = 7, AB = 14 and AE = 2. How long is AC?',
      a: '4',
      steps: [
        'A line parallel to one side cuts a smaller triangle that is similar to the whole triangle.',
        'AD/AB = AE/AC, so 7/14 = 2/AC.',
        '7 × AC = 2 × 14, so AC = 4.',
        'Answer: 4',
      ],
    },
    {
      q: 'Two similar pentagons have matching sides of 9 and 27. The perimeter of the smaller one is 34. What is the perimeter of the larger one?',
      a: '102',
      steps: [
        'The scale factor is 27 ÷ 9 = 3.',
        'A perimeter is a length, so it is multiplied by the scale factor, not its square.',
        '34 × 3 = 102.',
        'Answer: 102',
      ],
    },
    {
      q: 'Two similar pentagons have matching sides of 8 and 48. The perimeter of the smaller one is 34. What is the perimeter of the larger one?',
      a: '204',
      steps: [
        'The scale factor is 48 ÷ 8 = 6.',
        'A perimeter is a length, so it is multiplied by the scale factor, not its square.',
        '34 × 6 = 204.',
        'Answer: 204',
      ],
    },
    {
      q: 'Two similar pentagons have matching sides of 3 and 15. The perimeter of the smaller one is 25. What is the perimeter of the larger one?',
      a: '125',
      steps: [
        'The scale factor is 15 ÷ 3 = 5.',
        'A perimeter is a length, so it is multiplied by the scale factor, not its square.',
        '25 × 5 = 125.',
        'Answer: 125',
      ],
    },
    {
      q: 'Two similar pentagons have matching sides of 3 and 6. The perimeter of the smaller one is 9. What is the perimeter of the larger one?',
      a: '18',
      steps: [
        'The scale factor is 6 ÷ 3 = 2.',
        'A perimeter is a length, so it is multiplied by the scale factor, not its square.',
        '9 × 2 = 18.',
        'Answer: 18',
      ],
    },
    {
      q: 'Two similar pentagons have matching sides of 3 and 15. The perimeter of the smaller one is 15. What is the perimeter of the larger one?',
      a: '75',
      steps: [
        'The scale factor is 15 ÷ 3 = 5.',
        'A perimeter is a length, so it is multiplied by the scale factor, not its square.',
        '15 × 5 = 75.',
        'Answer: 75',
      ],
    },
    {
      q: 'Two similar pentagons have matching sides of 10 and 60. The perimeter of the smaller one is 22. What is the perimeter of the larger one?',
      a: '132',
      steps: [
        'The scale factor is 60 ÷ 10 = 6.',
        'A perimeter is a length, so it is multiplied by the scale factor, not its square.',
        '22 × 6 = 132.',
        'Answer: 132',
      ],
    },
    {
      q: 'Two similar figures have areas of 100 and 1600. A side of the smaller figure is 5. How long is the matching side of the larger figure?',
      a: '20',
      steps: [
        'The ratio of the areas is 1600 ÷ 100 = 16.',
        'Areas scale by k², so k = √16 = 4.',
        '5 × 4 = 20.',
        'Answer: 20',
      ],
    },
    {
      q: 'Two similar figures have areas of 150 and 3750. A side of the smaller figure is 5. How long is the matching side of the larger figure?',
      a: '25',
      steps: [
        'The ratio of the areas is 3750 ÷ 150 = 25.',
        'Areas scale by k², so k = √25 = 5.',
        '5 × 5 = 25.',
        'Answer: 25',
      ],
    },
    {
      q: 'Two similar figures have areas of 80 and 1280. A side of the smaller figure is 4. How long is the matching side of the larger figure?',
      a: '16',
      steps: [
        'The ratio of the areas is 1280 ÷ 80 = 16.',
        'Areas scale by k², so k = √16 = 4.',
        '4 × 4 = 16.',
        'Answer: 16',
      ],
    },
    {
      q: 'Two similar figures have areas of 75 and 1200. A side of the smaller figure is 5. How long is the matching side of the larger figure?',
      a: '20',
      steps: [
        'The ratio of the areas is 1200 ÷ 75 = 16.',
        'Areas scale by k², so k = √16 = 4.',
        '5 × 4 = 20.',
        'Answer: 20',
      ],
    },
    {
      q: 'Two similar figures have areas of 81 and 1296. A side of the smaller figure is 9. How long is the matching side of the larger figure?',
      a: '36',
      steps: [
        'The ratio of the areas is 1296 ÷ 81 = 16.',
        'Areas scale by k², so k = √16 = 4.',
        '9 × 4 = 36.',
        'Answer: 36',
      ],
    },
    {
      q: 'On a map, 9 cm stands for 11 meters. A path measures 54 cm on the map. How long is the path, in meters?',
      a: '66',
      steps: [
        'The ratio is the same: 9 cm/11 m = 54 cm/L.',
        '9L = 11 × 54 = 594.',
        'L = 594 ÷ 9 = 66.',
        'Answer: 66',
      ],
    },
    {
      q: 'On a map, 5 cm stands for 12 meters. A path measures 45 cm on the map. How long is the path, in meters?',
      a: '108',
      steps: [
        'The ratio is the same: 5 cm/12 m = 45 cm/L.',
        '5L = 12 × 45 = 540.',
        'L = 540 ÷ 5 = 108.',
        'Answer: 108',
      ],
    },
    {
      q: 'On a map, 6 cm stands for 5 meters. A path measures 66 cm on the map. How long is the path, in meters?',
      a: '55',
      steps: [
        'The ratio is the same: 6 cm/5 m = 66 cm/L.',
        '6L = 5 × 66 = 330.',
        'L = 330 ÷ 6 = 55.',
        'Answer: 55',
      ],
    },
    {
      q: 'On a map, 7 cm stands for 17 meters. A path measures 56 cm on the map. How long is the path, in meters?',
      a: '136',
      steps: [
        'The ratio is the same: 7 cm/17 m = 56 cm/L.',
        '7L = 17 × 56 = 952.',
        'L = 952 ÷ 7 = 136.',
        'Answer: 136',
      ],
    },
    {
      q: 'On a map, 7 cm stands for 17 meters. A path measures 35 cm on the map. How long is the path, in meters?',
      a: '85',
      steps: [
        'The ratio is the same: 7 cm/17 m = 35 cm/L.',
        '7L = 17 × 35 = 595.',
        'L = 595 ÷ 7 = 85.',
        'Answer: 85',
      ],
    },
  ],
  scale: [
    {
      q: 'A figure with a side of 8 is dilated by a scale factor of 4. How long is the matching side of the image?',
      a: '32',
      steps: [
        'A dilation multiplies every length by the scale factor.',
        '8 × 4 = 32.',
        'Answer: 32',
      ],
    },
    {
      q: 'A figure with a side of 2 is dilated by a scale factor of 8. How long is the matching side of the image?',
      a: '16',
      steps: [
        'A dilation multiplies every length by the scale factor.',
        '2 × 8 = 16.',
        'Answer: 16',
      ],
    },
    {
      q: 'A figure with a side of 7 is dilated by a scale factor of 8. How long is the matching side of the image?',
      a: '56',
      steps: [
        'A dilation multiplies every length by the scale factor.',
        '7 × 8 = 56.',
        'Answer: 56',
      ],
    },
    {
      q: 'A figure with a side of 19 is dilated by a scale factor of 2. How long is the matching side of the image?',
      a: '38',
      steps: [
        'A dilation multiplies every length by the scale factor.',
        '19 × 2 = 38.',
        'Answer: 38',
      ],
    },
    {
      q: 'A figure with a side of 11 is dilated by a scale factor of 3. How long is the matching side of the image?',
      a: '33',
      steps: [
        'A dilation multiplies every length by the scale factor.',
        '11 × 3 = 33.',
        'Answer: 33',
      ],
    },
    {
      q: 'A figure with a side of 13 is dilated by a scale factor of 3. How long is the matching side of the image?',
      a: '39',
      steps: [
        'A dilation multiplies every length by the scale factor.',
        '13 × 3 = 39.',
        'Answer: 39',
      ],
    },
    {
      q: 'A polygon has an area of 17 square units. It is dilated by a scale factor of 7. What is the area of the image, in square units?',
      a: '833',
      steps: [
        'Areas are multiplied by the square of the scale factor.',
        '7² = 49, so the area is 17 × 49 = 833.',
        'Answer: 833',
      ],
    },
    {
      q: 'A polygon has an area of 3 square units. It is dilated by a scale factor of 2. What is the area of the image, in square units?',
      a: '12',
      steps: [
        'Areas are multiplied by the square of the scale factor.',
        '2² = 4, so the area is 3 × 4 = 12.',
        'Answer: 12',
      ],
    },
    {
      q: 'A polygon has an area of 13 square units. It is dilated by a scale factor of 4. What is the area of the image, in square units?',
      a: '208',
      steps: [
        'Areas are multiplied by the square of the scale factor.',
        '4² = 16, so the area is 13 × 16 = 208.',
        'Answer: 208',
      ],
    },
    {
      q: 'A polygon has an area of 26 square units. It is dilated by a scale factor of 4. What is the area of the image, in square units?',
      a: '416',
      steps: [
        'Areas are multiplied by the square of the scale factor.',
        '4² = 16, so the area is 26 × 16 = 416.',
        'Answer: 416',
      ],
    },
    {
      q: 'A polygon has an area of 21 square units. It is dilated by a scale factor of 4. What is the area of the image, in square units?',
      a: '336',
      steps: [
        'Areas are multiplied by the square of the scale factor.',
        '4² = 16, so the area is 21 × 16 = 336.',
        'Answer: 336',
      ],
    },
    {
      q: 'A polygon has an area of 7 square units. It is dilated by a scale factor of 6. What is the area of the image, in square units?',
      a: '252',
      steps: [
        'Areas are multiplied by the square of the scale factor.',
        '6² = 36, so the area is 7 × 36 = 252.',
        'Answer: 252',
      ],
    },
    {
      q: 'A solid has a volume of 10 cubic units. It is dilated by a scale factor of 5. What is the volume of the image, in cubic units?',
      a: '1250',
      steps: [
        'Volumes are multiplied by the cube of the scale factor.',
        '5³ = 125, so the volume is 10 × 125 = 1250.',
        'Answer: 1250',
      ],
    },
    {
      q: 'A solid has a volume of 17 cubic units. It is dilated by a scale factor of 5. What is the volume of the image, in cubic units?',
      a: '2125',
      steps: [
        'Volumes are multiplied by the cube of the scale factor.',
        '5³ = 125, so the volume is 17 × 125 = 2125.',
        'Answer: 2125',
      ],
    },
    {
      q: 'A solid has a volume of 11 cubic units. It is dilated by a scale factor of 2. What is the volume of the image, in cubic units?',
      a: '88',
      steps: [
        'Volumes are multiplied by the cube of the scale factor.',
        '2³ = 8, so the volume is 11 × 8 = 88.',
        'Answer: 88',
      ],
    },
    {
      q: 'A solid has a volume of 2 cubic units. It is dilated by a scale factor of 3. What is the volume of the image, in cubic units?',
      a: '54',
      steps: [
        'Volumes are multiplied by the cube of the scale factor.',
        '3³ = 27, so the volume is 2 × 27 = 54.',
        'Answer: 54',
      ],
    },
    {
      q: 'A figure with an area of 16 is dilated and the image has an area of 784. What is the scale factor?',
      a: '7',
      steps: [
        'The areas are in the ratio 784 ÷ 16 = 49.',
        'That ratio is k², so k = √49 = 7.',
        'Answer: 7',
      ],
    },
    {
      q: 'A figure with an area of 13 is dilated and the image has an area of 52. What is the scale factor?',
      a: '2',
      steps: [
        'The areas are in the ratio 52 ÷ 13 = 4.',
        'That ratio is k², so k = √4 = 2.',
        'Answer: 2',
      ],
    },
    {
      q: 'A figure with an area of 8 is dilated and the image has an area of 72. What is the scale factor?',
      a: '3',
      steps: [
        'The areas are in the ratio 72 ÷ 8 = 9.',
        'That ratio is k², so k = √9 = 3.',
        'Answer: 3',
      ],
    },
    {
      q: 'A figure with an area of 20 is dilated and the image has an area of 180. What is the scale factor?',
      a: '3',
      steps: [
        'The areas are in the ratio 180 ÷ 20 = 9.',
        'That ratio is k², so k = √9 = 3.',
        'Answer: 3',
      ],
    },
    {
      q: 'A figure with an area of 11 is dilated and the image has an area of 99. What is the scale factor?',
      a: '3',
      steps: [
        'The areas are in the ratio 99 ÷ 11 = 9.',
        'That ratio is k², so k = √9 = 3.',
        'Answer: 3',
      ],
    },
    {
      q: 'A figure with an area of 2 is dilated and the image has an area of 32. What is the scale factor?',
      a: '4',
      steps: [
        'The areas are in the ratio 32 ÷ 2 = 16.',
        'That ratio is k², so k = √16 = 4.',
        'Answer: 4',
      ],
    },
    {
      q: 'A solid with a volume of 14 is dilated and the image has a volume of 1750. What is the scale factor?',
      a: '5',
      steps: [
        'The volumes are in the ratio 1750 ÷ 14 = 125.',
        'That ratio is k³, so k is the cube root of 125, which is 5.',
        'Answer: 5',
      ],
    },
    {
      q: 'A solid with a volume of 14 is dilated and the image has a volume of 896. What is the scale factor?',
      a: '4',
      steps: [
        'The volumes are in the ratio 896 ÷ 14 = 64.',
        'That ratio is k³, so k is the cube root of 64, which is 4.',
        'Answer: 4',
      ],
    },
    {
      q: 'A solid with a volume of 7 is dilated and the image has a volume of 56. What is the scale factor?',
      a: '2',
      steps: [
        'The volumes are in the ratio 56 ÷ 7 = 8.',
        'That ratio is k³, so k is the cube root of 8, which is 2.',
        'Answer: 2',
      ],
    },
    {
      q: 'A solid with a volume of 16 is dilated and the image has a volume of 128. What is the scale factor?',
      a: '2',
      steps: [
        'The volumes are in the ratio 128 ÷ 16 = 8.',
        'That ratio is k³, so k is the cube root of 8, which is 2.',
        'Answer: 2',
      ],
    },
    {
      q: 'A solid with a volume of 7 is dilated and the image has a volume of 448. What is the scale factor?',
      a: '4',
      steps: [
        'The volumes are in the ratio 448 ÷ 7 = 64.',
        'That ratio is k³, so k is the cube root of 64, which is 4.',
        'Answer: 4',
      ],
    },
    {
      q: 'A solid with a volume of 14 is dilated and the image has a volume of 378. What is the scale factor?',
      a: '3',
      steps: [
        'The volumes are in the ratio 378 ÷ 14 = 27.',
        'That ratio is k³, so k is the cube root of 27, which is 3.',
        'Answer: 3',
      ],
    },
    {
      q: 'A cylinder has a surface area of 13 square units. Every length is multiplied by 5. What is the surface area of the new cylinder, in square units?',
      a: '325',
      steps: [
        'A surface area is an area, so it is multiplied by k², not by k.',
        '5² = 25, so the surface area is 13 × 25 = 325.',
        'Answer: 325',
      ],
    },
    {
      q: 'A cylinder has a surface area of 6 square units. Every length is multiplied by 5. What is the surface area of the new cylinder, in square units?',
      a: '150',
      steps: [
        'A surface area is an area, so it is multiplied by k², not by k.',
        '5² = 25, so the surface area is 6 × 25 = 150.',
        'Answer: 150',
      ],
    },
    {
      q: 'A cylinder has a surface area of 14 square units. Every length is multiplied by 6. What is the surface area of the new cylinder, in square units?',
      a: '504',
      steps: [
        'A surface area is an area, so it is multiplied by k², not by k.',
        '6² = 36, so the surface area is 14 × 36 = 504.',
        'Answer: 504',
      ],
    },
    {
      q: 'A cylinder has a surface area of 15 square units. Every length is multiplied by 2. What is the surface area of the new cylinder, in square units?',
      a: '60',
      steps: [
        'A surface area is an area, so it is multiplied by k², not by k.',
        '2² = 4, so the surface area is 15 × 4 = 60.',
        'Answer: 60',
      ],
    },
    {
      q: 'A cylinder has a surface area of 24 square units. Every length is multiplied by 6. What is the surface area of the new cylinder, in square units?',
      a: '864',
      steps: [
        'A surface area is an area, so it is multiplied by k², not by k.',
        '6² = 36, so the surface area is 24 × 36 = 864.',
        'Answer: 864',
      ],
    },
    {
      q: 'A cylinder has a surface area of 4 square units. Every length is multiplied by 5. What is the surface area of the new cylinder, in square units?',
      a: '100',
      steps: [
        'A surface area is an area, so it is multiplied by k², not by k.',
        '5² = 25, so the surface area is 4 × 25 = 100.',
        'Answer: 100',
      ],
    },
    {
      q: 'A segment 16 units long is dilated by a scale factor of 1/4. How long is the image?',
      a: '4',
      steps: [
        'A scale factor between 0 and 1 makes the figure smaller.',
        '16 × 1/4 = 16 ÷ 4 = 4.',
        'Answer: 4',
      ],
    },
    {
      q: 'A segment 55 units long is dilated by a scale factor of 1/5. How long is the image?',
      a: '11',
      steps: [
        'A scale factor between 0 and 1 makes the figure smaller.',
        '55 × 1/5 = 55 ÷ 5 = 11.',
        'Answer: 11',
      ],
    },
    {
      q: 'A segment 21 units long is dilated by a scale factor of 1/3. How long is the image?',
      a: '7',
      steps: [
        'A scale factor between 0 and 1 makes the figure smaller.',
        '21 × 1/3 = 21 ÷ 3 = 7.',
        'Answer: 7',
      ],
    },
    {
      q: 'A segment 12 units long is dilated by a scale factor of 1/2. How long is the image?',
      a: '6',
      steps: [
        'A scale factor between 0 and 1 makes the figure smaller.',
        '12 × 1/2 = 12 ÷ 2 = 6.',
        'Answer: 6',
      ],
    },
    {
      q: 'A segment 60 units long is dilated by a scale factor of 1/5. How long is the image?',
      a: '12',
      steps: [
        'A scale factor between 0 and 1 makes the figure smaller.',
        '60 × 1/5 = 60 ÷ 5 = 12.',
        'Answer: 12',
      ],
    },
    {
      q: 'A segment 35 units long is dilated by a scale factor of 1/5. How long is the image?',
      a: '7',
      steps: [
        'A scale factor between 0 and 1 makes the figure smaller.',
        '35 × 1/5 = 35 ÷ 5 = 7.',
        'Answer: 7',
      ],
    },
    {
      q: 'Two similar solids have surface areas in the ratio 1 to 4. The smaller solid has a volume of 8. What is the volume of the larger one?',
      a: '64',
      steps: [
        'Surface areas are in the ratio k², so k² = 4 and k = 2.',
        'Volumes are in the ratio k³ = 8.',
        '8 × 8 = 64.',
        'Answer: 64',
      ],
    },
    {
      q: 'Two similar solids have surface areas in the ratio 1 to 9. The smaller solid has a volume of 2. What is the volume of the larger one?',
      a: '54',
      steps: [
        'Surface areas are in the ratio k², so k² = 9 and k = 3.',
        'Volumes are in the ratio k³ = 27.',
        '2 × 27 = 54.',
        'Answer: 54',
      ],
    },
    {
      q: 'Two similar solids have surface areas in the ratio 1 to 4. The smaller solid has a volume of 13. What is the volume of the larger one?',
      a: '104',
      steps: [
        'Surface areas are in the ratio k², so k² = 4 and k = 2.',
        'Volumes are in the ratio k³ = 8.',
        '13 × 8 = 104.',
        'Answer: 104',
      ],
    },
    {
      q: 'Two similar solids have surface areas in the ratio 1 to 25. The smaller solid has a volume of 4. What is the volume of the larger one?',
      a: '500',
      steps: [
        'Surface areas are in the ratio k², so k² = 25 and k = 5.',
        'Volumes are in the ratio k³ = 125.',
        '4 × 125 = 500.',
        'Answer: 500',
      ],
    },
    {
      q: 'Two similar solids have surface areas in the ratio 1 to 9. The smaller solid has a volume of 11. What is the volume of the larger one?',
      a: '297',
      steps: [
        'Surface areas are in the ratio k², so k² = 9 and k = 3.',
        'Volumes are in the ratio k³ = 27.',
        '11 × 27 = 297.',
        'Answer: 297',
      ],
    },
    {
      q: 'A solid has a volume of 27 and a surface area of 4. A similar solid has a volume of 216. What is the surface area of the larger solid?',
      a: '16',
      steps: [
        'The volumes are in the ratio 8, so k is the cube root of 8, which is 2.',
        'Surface areas are in the ratio k² = 4.',
        '4 × 4 = 16.',
        'Answer: 16',
      ],
    },
    {
      q: 'A solid has a volume of 729 and a surface area of 3. A similar solid has a volume of 46656. What is the surface area of the larger solid?',
      a: '48',
      steps: [
        'The volumes are in the ratio 64, so k is the cube root of 64, which is 4.',
        'Surface areas are in the ratio k² = 16.',
        '3 × 16 = 48.',
        'Answer: 48',
      ],
    },
    {
      q: 'A solid has a volume of 1331 and a surface area of 10. A similar solid has a volume of 35937. What is the surface area of the larger solid?',
      a: '90',
      steps: [
        'The volumes are in the ratio 27, so k is the cube root of 27, which is 3.',
        'Surface areas are in the ratio k² = 9.',
        '10 × 9 = 90.',
        'Answer: 90',
      ],
    },
    {
      q: 'A solid has a volume of 343 and a surface area of 8. A similar solid has a volume of 21952. What is the surface area of the larger solid?',
      a: '128',
      steps: [
        'The volumes are in the ratio 64, so k is the cube root of 64, which is 4.',
        'Surface areas are in the ratio k² = 16.',
        '8 × 16 = 128.',
        'Answer: 128',
      ],
    },
    {
      q: 'A solid has a volume of 125 and a surface area of 4. A similar solid has a volume of 3375. What is the surface area of the larger solid?',
      a: '36',
      steps: [
        'The volumes are in the ratio 27, so k is the cube root of 27, which is 3.',
        'Surface areas are in the ratio k² = 9.',
        '4 × 9 = 36.',
        'Answer: 36',
      ],
    },
  ],
  circleeq: [
    {
      q: 'A circle has the equation (x + 2)² + (y − 3)² = 144. What is the y-coordinate of its centre?',
      a: '3',
      steps: [
        'In (x − h)² + (y − k)² = r² the centre is (h, k), so take the opposite of the number inside each bracket.',
        'The centre is (−2, 3), so the y-coordinate is 3.',
        'Answer: 3',
      ],
    },
    {
      q: 'A circle has the equation (x + 5)² + y² = 64. What is the x-coordinate of its centre?',
      a: '-5',
      steps: [
        'In (x − h)² + (y − k)² = r² the centre is (h, k), so take the opposite of the number inside each bracket.',
        'The centre is (−5, 0), so the x-coordinate is −5.',
        'Answer: −5',
      ],
    },
    {
      q: 'A circle has the equation (x − 4)² + (y − 7)² = 121. What is the y-coordinate of its centre?',
      a: '7',
      steps: [
        'In (x − h)² + (y − k)² = r² the centre is (h, k), so take the opposite of the number inside each bracket.',
        'The centre is (4, 7), so the y-coordinate is 7.',
        'Answer: 7',
      ],
    },
    {
      q: 'A circle has the equation (x − 4)² + (y − 7)² = 36. What is the x-coordinate of its centre?',
      a: '4',
      steps: [
        'In (x − h)² + (y − k)² = r² the centre is (h, k), so take the opposite of the number inside each bracket.',
        'The centre is (4, 7), so the x-coordinate is 4.',
        'Answer: 4',
      ],
    },
    {
      q: 'A circle has the equation (x − 3)² + (y − 1)² = 49. What is the x-coordinate of its centre?',
      a: '3',
      steps: [
        'In (x − h)² + (y − k)² = r² the centre is (h, k), so take the opposite of the number inside each bracket.',
        'The centre is (3, 1), so the x-coordinate is 3.',
        'Answer: 3',
      ],
    },
    {
      q: 'A circle has the equation (x + 5)² + (y − 9)² = 16. What is the x-coordinate of its centre?',
      a: '-5',
      steps: [
        'In (x − h)² + (y − k)² = r² the centre is (h, k), so take the opposite of the number inside each bracket.',
        'The centre is (−5, 9), so the x-coordinate is −5.',
        'Answer: −5',
      ],
    },
    {
      q: 'What is the radius of the circle (x − 2)² + (y − 1)² = 100?',
      a: '10',
      steps: ['The number on the right is r², not r.', 'r² = 100, so r = √100 = 10.', 'Answer: 10'],
    },
    {
      q: 'What is the radius of the circle (x + 7)² + (y + 5)² = 225?',
      a: '15',
      steps: ['The number on the right is r², not r.', 'r² = 225, so r = √225 = 15.', 'Answer: 15'],
    },
    {
      q: 'What is the radius of the circle (x − 8)² + (y − 3)² = 36?',
      a: '6',
      steps: ['The number on the right is r², not r.', 'r² = 36, so r = √36 = 6.', 'Answer: 6'],
    },
    {
      q: 'What is the radius of the circle (x − 7)² + (y + 2)² = 4?',
      a: '2',
      steps: ['The number on the right is r², not r.', 'r² = 4, so r = √4 = 2.', 'Answer: 2'],
    },
    {
      q: 'What is the radius of the circle (x + 8)² + (y + 3)² = 9?',
      a: '3',
      steps: ['The number on the right is r², not r.', 'r² = 9, so r = √9 = 3.', 'Answer: 3'],
    },
    {
      q: 'What is the radius of the circle (x + 4)² + (y − 4)² = 225?',
      a: '15',
      steps: ['The number on the right is r², not r.', 'r² = 225, so r = √225 = 15.', 'Answer: 15'],
    },
    {
      q: 'A circle has centre (7, −1) and radius 2. In the equation (x − h)² + (y − k)² = r², what is the value of r²?',
      a: '4',
      steps: ['The right-hand side is the square of the radius.', '2² = 4.', 'Answer: 4'],
    },
    {
      q: 'A circle has centre (3, 5) and radius 4. In the equation (x − h)² + (y − k)² = r², what is the value of r²?',
      a: '16',
      steps: ['The right-hand side is the square of the radius.', '4² = 16.', 'Answer: 16'],
    },
    {
      q: 'A circle has centre (8, −7) and radius 5. In the equation (x − h)² + (y − k)² = r², what is the value of r²?',
      a: '25',
      steps: ['The right-hand side is the square of the radius.', '5² = 25.', 'Answer: 25'],
    },
    {
      q: 'A circle has centre (9, 4) and radius 6. In the equation (x − h)² + (y − k)² = r², what is the value of r²?',
      a: '36',
      steps: ['The right-hand side is the square of the radius.', '6² = 36.', 'Answer: 36'],
    },
    {
      q: 'A circle has centre (−1, −3) and passes through (5, 5). What is the value of r² in its equation?',
      a: '100',
      steps: [
        'r² is the squared distance from the centre to a point on the circle.',
        'Δx = 5 − (−1) = 6, Δy = 5 − (−3) = 8.',
        'r² = 6² + 8² = 36 + 64 = 100.',
        'Answer: 100',
      ],
    },
    {
      q: 'A circle has centre (−3, −3) and passes through (0, 1). What is the value of r² in its equation?',
      a: '25',
      steps: [
        'r² is the squared distance from the centre to a point on the circle.',
        'Δx = 0 − (−3) = 3, Δy = 1 − (−3) = 4.',
        'r² = 3² + 4² = 9 + 16 = 25.',
        'Answer: 25',
      ],
    },
    {
      q: 'A circle has centre (0, 1) and passes through (20, 16). What is the value of r² in its equation?',
      a: '625',
      steps: [
        'r² is the squared distance from the centre to a point on the circle.',
        'Δx = 20 − (0) = 20, Δy = 16 − (1) = 15.',
        'r² = 20² + 15² = 400 + 225 = 625.',
        'Answer: 625',
      ],
    },
    {
      q: 'A circle has centre (−7, −6) and passes through (8, 14). What is the value of r² in its equation?',
      a: '625',
      steps: [
        'r² is the squared distance from the centre to a point on the circle.',
        'Δx = 8 − (−7) = 15, Δy = 14 − (−6) = 20.',
        'r² = 15² + 20² = 225 + 400 = 625.',
        'Answer: 625',
      ],
    },
    {
      q: 'A circle has centre (5, 6) and passes through (11, 14). What is the value of r² in its equation?',
      a: '100',
      steps: [
        'r² is the squared distance from the centre to a point on the circle.',
        'Δx = 11 − (5) = 6, Δy = 14 − (6) = 8.',
        'r² = 6² + 8² = 36 + 64 = 100.',
        'Answer: 100',
      ],
    },
    {
      q: 'A circle has centre (7, −2) and passes through (12, 10). What is the value of r² in its equation?',
      a: '169',
      steps: [
        'r² is the squared distance from the centre to a point on the circle.',
        'Δx = 12 − (7) = 5, Δy = 10 − (−2) = 12.',
        'r² = 5² + 12² = 25 + 144 = 169.',
        'Answer: 169',
      ],
    },
    {
      q: 'The endpoints of a diameter of a circle are (−8, −16) and (10, 0). What is the x-coordinate of the centre?',
      a: '1',
      steps: [
        'The centre is the midpoint of a diameter, so average the coordinates.',
        '(−8 + 10) ÷ 2 = 2 ÷ 2 = 1.',
        'Answer: 1',
      ],
    },
    {
      q: 'The endpoints of a diameter of a circle are (−11, −10) and (−5, −6). What is the y-coordinate of the centre?',
      a: '-8',
      steps: [
        'The centre is the midpoint of a diameter, so average the coordinates.',
        '(−10 + −6) ÷ 2 = −16 ÷ 2 = −8.',
        'Answer: −8',
      ],
    },
    {
      q: 'The endpoints of a diameter of a circle are (0, −11) and (6, 3). What is the x-coordinate of the centre?',
      a: '3',
      steps: [
        'The centre is the midpoint of a diameter, so average the coordinates.',
        '(0 + 6) ÷ 2 = 6 ÷ 2 = 3.',
        'Answer: 3',
      ],
    },
    {
      q: 'The endpoints of a diameter of a circle are (4, −3) and (12, 1). What is the x-coordinate of the centre?',
      a: '8',
      steps: [
        'The centre is the midpoint of a diameter, so average the coordinates.',
        '(4 + 12) ÷ 2 = 16 ÷ 2 = 8.',
        'Answer: 8',
      ],
    },
    {
      q: 'The endpoints of a diameter of a circle are (−10, −4) and (6, 6). What is the y-coordinate of the centre?',
      a: '1',
      steps: [
        'The centre is the midpoint of a diameter, so average the coordinates.',
        '(−4 + 6) ÷ 2 = 2 ÷ 2 = 1.',
        'Answer: 1',
      ],
    },
    {
      q: 'The endpoints of a diameter of a circle are (−3, −10) and (1, 6). What is the y-coordinate of the centre?',
      a: '-2',
      steps: [
        'The centre is the midpoint of a diameter, so average the coordinates.',
        '(−10 + 6) ÷ 2 = −4 ÷ 2 = −2.',
        'Answer: −2',
      ],
    },
    {
      q: 'A circle has a diameter from (−7, −7) to (9, 5). What is its radius?',
      a: '10',
      steps: [
        'The diameter has Δx = 16 and Δy = 12, so its length is √(16² + 12²) = √400 = 20.',
        'The radius is half of that: 20 ÷ 2 = 10.',
        'Answer: 10',
      ],
    },
    {
      q: 'A circle has a diameter from (−6, −2) to (2, 4). What is its radius?',
      a: '5',
      steps: [
        'The diameter has Δx = 8 and Δy = 6, so its length is √(8² + 6²) = √100 = 10.',
        'The radius is half of that: 10 ÷ 2 = 5.',
        'Answer: 5',
      ],
    },
    {
      q: 'A circle has a diameter from (−8, −10) to (16, 8). What is its radius?',
      a: '15',
      steps: [
        'The diameter has Δx = 24 and Δy = 18, so its length is √(24² + 18²) = √900 = 30.',
        'The radius is half of that: 30 ÷ 2 = 15.',
        'Answer: 15',
      ],
    },
    {
      q: 'A circle has a diameter from (0, 2) to (8, 8). What is its radius?',
      a: '5',
      steps: [
        'The diameter has Δx = 8 and Δy = 6, so its length is √(8² + 6²) = √100 = 10.',
        'The radius is half of that: 10 ÷ 2 = 5.',
        'Answer: 5',
      ],
    },
    {
      q: 'A circle has a diameter from (−6, −5) to (10, 7). What is its radius?',
      a: '10',
      steps: [
        'The diameter has Δx = 16 and Δy = 12, so its length is √(16² + 12²) = √400 = 20.',
        'The radius is half of that: 20 ÷ 2 = 10.',
        'Answer: 10',
      ],
    },
    {
      q: 'A circle has a diameter from (−12, −19) to (4, 11). What is its radius?',
      a: '17',
      steps: [
        'The diameter has Δx = 16 and Δy = 30, so its length is √(16² + 30²) = √1156 = 34.',
        'The radius is half of that: 34 ÷ 2 = 17.',
        'Answer: 17',
      ],
    },
    {
      q: 'A circle has the equation x² + y² + 10x − 4y = 35. What is the y-coordinate of its centre?',
      a: '2',
      steps: [
        'Complete the square in x and in y: half of each coefficient, squared, is added to both sides.',
        'Half of 10 is 5 and half of −4 is −2, so the equation becomes (x + 5)² + (y − 2)² = 64.',
        'The centre is (−5, 2) and the radius is 8.',
        'Answer: 2',
      ],
    },
    {
      q: 'A circle has the equation x² + y² + 8x + 8y = −23. What is the x-coordinate of its centre?',
      a: '-4',
      steps: [
        'Complete the square in x and in y: half of each coefficient, squared, is added to both sides.',
        'Half of 8 is 4 and half of 8 is 4, so the equation becomes (x + 4)² + (y + 4)² = 9.',
        'The centre is (−4, −4) and the radius is 3.',
        'Answer: −4',
      ],
    },
    {
      q: 'A circle has the equation x² + y² − 8x + 8y = 4. What is the x-coordinate of its centre?',
      a: '4',
      steps: [
        'Complete the square in x and in y: half of each coefficient, squared, is added to both sides.',
        'Half of −8 is −4 and half of 8 is 4, so the equation becomes (x − 4)² + (y + 4)² = 36.',
        'The centre is (4, −4) and the radius is 6.',
        'Answer: 4',
      ],
    },
    {
      q: 'A circle has the equation x² + y² − 14x + 2y = 50. What is its radius?',
      a: '10',
      steps: [
        'Complete the square in x and in y: half of each coefficient, squared, is added to both sides.',
        'Half of −14 is −7 and half of 2 is 1, so the equation becomes (x − 7)² + (y + 1)² = 100.',
        'The centre is (7, −1) and the radius is 10.',
        'Answer: 10',
      ],
    },
    {
      q: 'A circle has the equation x² + y² − 8x + 12y = −36. What is its radius?',
      a: '4',
      steps: [
        'Complete the square in x and in y: half of each coefficient, squared, is added to both sides.',
        'Half of −8 is −4 and half of 12 is 6, so the equation becomes (x − 4)² + (y + 6)² = 16.',
        'The centre is (4, −6) and the radius is 4.',
        'Answer: 4',
      ],
    },
    {
      q: 'A circle has the equation x² + y² + 10x + 12y = −25. What is its radius?',
      a: '6',
      steps: [
        'Complete the square in x and in y: half of each coefficient, squared, is added to both sides.',
        'Half of 10 is 5 and half of 12 is 6, so the equation becomes (x + 5)² + (y + 6)² = 36.',
        'The centre is (−5, −6) and the radius is 6.',
        'Answer: 6',
      ],
    },
    {
      q: 'A circle has centre (3, 0) and radius 4. Is the point (15, 5) inside the circle, on it, or outside it? Answer 1 for inside, 2 for on and 3 for outside.',
      a: '3',
      steps: [
        'The squared distance to the centre is 12² + 5² = 169.',
        'r² = 16.',
        '169 is greater than 16, so the point is outside the circle.',
        'Answer: 3',
      ],
    },
    {
      q: 'A circle has centre (3, −1) and radius 5. Is the point (11, 5) inside the circle, on it, or outside it? Answer 1 for inside, 2 for on and 3 for outside.',
      a: '3',
      steps: [
        'The squared distance to the centre is 8² + 6² = 100.',
        'r² = 25.',
        '100 is greater than 25, so the point is outside the circle.',
        'Answer: 3',
      ],
    },
    {
      q: 'A circle has centre (−4, 2) and radius 12. Is the point (20, 9) inside the circle, on it, or outside it? Answer 1 for inside, 2 for on and 3 for outside.',
      a: '3',
      steps: [
        'The squared distance to the centre is 24² + 7² = 625.',
        'r² = 144.',
        '625 is greater than 144, so the point is outside the circle.',
        'Answer: 3',
      ],
    },
    {
      q: 'A circle has centre (−3, −6) and radius 7. Is the point (7, 18) inside the circle, on it, or outside it? Answer 1 for inside, 2 for on and 3 for outside.',
      a: '3',
      steps: [
        'The squared distance to the centre is 10² + 24² = 676.',
        'r² = 49.',
        '676 is greater than 49, so the point is outside the circle.',
        'Answer: 3',
      ],
    },
    {
      q: 'A circle has centre (−2, −5) and radius 11. Is the point (10, 11) inside the circle, on it, or outside it? Answer 1 for inside, 2 for on and 3 for outside.',
      a: '3',
      steps: [
        'The squared distance to the centre is 12² + 16² = 400.',
        'r² = 121.',
        '400 is greater than 121, so the point is outside the circle.',
        'Answer: 3',
      ],
    },
    {
      q: 'A circle has the equation (x − 2)² + (y − 5)² = 225. Is the point (14, 15) on the circle? Answer 1 for yes and 0 for no.',
      a: '0',
      steps: [
        'Put the point in the left side: (14 − (2))² + (15 − (5))² = 12² + 10² = 244.',
        'The right side is 225, so the point is not on the circle.',
        'Answer: 0',
      ],
    },
    {
      q: 'A circle has the equation (x − 4)² + (y + 2)² = 676. Is the point (14, 22) on the circle? Answer 1 for yes and 0 for no.',
      a: '1',
      steps: [
        'Put the point in the left side: (14 − (4))² + (22 − (−2))² = 10² + 24² = 676.',
        'The right side is 676, so the point is on the circle.',
        'Answer: 1',
      ],
    },
    {
      q: 'A circle has the equation (x − 2)² + (y − 4)² = 625. Is the point (26, 11) on the circle? Answer 1 for yes and 0 for no.',
      a: '1',
      steps: [
        'Put the point in the left side: (26 − (2))² + (11 − (4))² = 24² + 7² = 625.',
        'The right side is 625, so the point is on the circle.',
        'Answer: 1',
      ],
    },
    {
      q: 'A circle has the equation (x − 5)² + (y + 3)² = 169. Is the point (10, 10) on the circle? Answer 1 for yes and 0 for no.',
      a: '0',
      steps: [
        'Put the point in the left side: (10 − (5))² + (10 − (−3))² = 5² + 13² = 194.',
        'The right side is 169, so the point is not on the circle.',
        'Answer: 0',
      ],
    },
    {
      q: 'A circle has the equation (x − 4)² + (y − 2)² = 289. Is the point (12, 18) on the circle? Answer 1 for yes and 0 for no.',
      a: '0',
      steps: [
        'Put the point in the left side: (12 − (4))² + (18 − (2))² = 8² + 16² = 320.',
        'The right side is 289, so the point is not on the circle.',
        'Answer: 0',
      ],
    },
  ],
  distance: [
    {
      q: 'What is the distance between (8, 1) and (11, 5)?',
      a: '5',
      steps: ['Δx = 3 and Δy = 4.', 'Distance = √(3² + 4²) = √(9 + 16) = √25 = 5.', 'Answer: 5'],
    },
    {
      q: 'What is the distance between (−1, 2) and (3, 5)?',
      a: '5',
      steps: ['Δx = 4 and Δy = 3.', 'Distance = √(4² + 3²) = √(16 + 9) = √25 = 5.', 'Answer: 5'],
    },
    {
      q: 'What is the distance between (−2, 8) and (22, 26)?',
      a: '30',
      steps: [
        'Δx = 24 and Δy = 18.',
        'Distance = √(24² + 18²) = √(576 + 324) = √900 = 30.',
        'Answer: 30',
      ],
    },
    {
      q: 'What is the distance between (2, −7) and (17, 13)?',
      a: '25',
      steps: [
        'Δx = 15 and Δy = 20.',
        'Distance = √(15² + 20²) = √(225 + 400) = √625 = 25.',
        'Answer: 25',
      ],
    },
    {
      q: 'What is the distance between (−3, 0) and (4, 24)?',
      a: '25',
      steps: [
        'Δx = 7 and Δy = 24.',
        'Distance = √(7² + 24²) = √(49 + 576) = √625 = 25.',
        'Answer: 25',
      ],
    },
    {
      q: 'What is the distance between (7, 8) and (14, 32)?',
      a: '25',
      steps: [
        'Δx = 7 and Δy = 24.',
        'Distance = √(7² + 24²) = √(49 + 576) = √625 = 25.',
        'Answer: 25',
      ],
    },
    {
      q: 'What is the x-coordinate of the midpoint of the segment from (6, 0) to (14, 4)?',
      a: '10',
      steps: [
        'The midpoint averages the coordinates.',
        '(6 + 14) ÷ 2 = 20 ÷ 2 = 10.',
        'Answer: 10',
      ],
    },
    {
      q: 'What is the x-coordinate of the midpoint of the segment from (−3, −7) to (5, 9)?',
      a: '1',
      steps: ['The midpoint averages the coordinates.', '(−3 + 5) ÷ 2 = 2 ÷ 2 = 1.', 'Answer: 1'],
    },
    {
      q: 'What is the y-coordinate of the midpoint of the segment from (−10, 12) to (8, 26)?',
      a: '19',
      steps: [
        'The midpoint averages the coordinates.',
        '(12 + 26) ÷ 2 = 38 ÷ 2 = 19.',
        'Answer: 19',
      ],
    },
    {
      q: 'What is the y-coordinate of the midpoint of the segment from (−11, 0) to (−9, 14)?',
      a: '7',
      steps: ['The midpoint averages the coordinates.', '(0 + 14) ÷ 2 = 14 ÷ 2 = 7.', 'Answer: 7'],
    },
    {
      q: 'What is the y-coordinate of the midpoint of the segment from (−7, −8) to (−5, 0)?',
      a: '-4',
      steps: [
        'The midpoint averages the coordinates.',
        '(−8 + 0) ÷ 2 = −8 ÷ 2 = −4.',
        'Answer: −4',
      ],
    },
    {
      q: 'What is the y-coordinate of the midpoint of the segment from (−10, 10) to (4, 24)?',
      a: '17',
      steps: [
        'The midpoint averages the coordinates.',
        '(10 + 24) ÷ 2 = 34 ÷ 2 = 17.',
        'Answer: 17',
      ],
    },
    {
      q: 'How far is the point (12, −16) from the origin?',
      a: '20',
      steps: [
        'Use the distance formula from (0, 0): the signs do not matter once the numbers are squared.',
        '√(12² + 16²) = √400 = 20.',
        'Answer: 20',
      ],
    },
    {
      q: 'How far is the point (16, −30) from the origin?',
      a: '34',
      steps: [
        'Use the distance formula from (0, 0): the signs do not matter once the numbers are squared.',
        '√(16² + 30²) = √1156 = 34.',
        'Answer: 34',
      ],
    },
    {
      q: 'How far is the point (12, −35) from the origin?',
      a: '37',
      steps: [
        'Use the distance formula from (0, 0): the signs do not matter once the numbers are squared.',
        '√(12² + 35²) = √1369 = 37.',
        'Answer: 37',
      ],
    },
    {
      q: 'How far is the point (35, −12) from the origin?',
      a: '37',
      steps: [
        'Use the distance formula from (0, 0): the signs do not matter once the numbers are squared.',
        '√(35² + 12²) = √1369 = 37.',
        'Answer: 37',
      ],
    },
    {
      q: 'A segment has one endpoint at (−3, 1) and midpoint (6, 8). What is the y-coordinate of the other endpoint?',
      a: '15',
      steps: [
        'From the endpoint to the midpoint is half the way, so take the same step again.',
        'The step in y is 8 − (1) = 7, so the other endpoint is 8 + 7 = 15.',
        'Answer: 15',
      ],
    },
    {
      q: 'A segment has one endpoint at (−16, −2) and midpoint (−7, 3). What is the y-coordinate of the other endpoint?',
      a: '8',
      steps: [
        'From the endpoint to the midpoint is half the way, so take the same step again.',
        'The step in y is 3 − (−2) = 5, so the other endpoint is 3 + 5 = 8.',
        'Answer: 8',
      ],
    },
    {
      q: 'A segment has one endpoint at (−5, −14) and midpoint (1, −7). What is the y-coordinate of the other endpoint?',
      a: '0',
      steps: [
        'From the endpoint to the midpoint is half the way, so take the same step again.',
        'The step in y is −7 − (−14) = 7, so the other endpoint is −7 + 7 = 0.',
        'Answer: 0',
      ],
    },
    {
      q: 'A segment has one endpoint at (−10, −12) and midpoint (−2, −4). What is the x-coordinate of the other endpoint?',
      a: '6',
      steps: [
        'From the endpoint to the midpoint is half the way, so take the same step again.',
        'The step in x is −2 − (−10) = 8, so the other endpoint is −2 + 8 = 6.',
        'Answer: 6',
      ],
    },
    {
      q: 'A segment has one endpoint at (0, 0) and midpoint (4, 1). What is the y-coordinate of the other endpoint?',
      a: '2',
      steps: [
        'From the endpoint to the midpoint is half the way, so take the same step again.',
        'The step in y is 1 − (0) = 1, so the other endpoint is 1 + 1 = 2.',
        'Answer: 2',
      ],
    },
    {
      q: 'A segment has one endpoint at (−2, −9) and midpoint (3, 1). What is the x-coordinate of the other endpoint?',
      a: '8',
      steps: [
        'From the endpoint to the midpoint is half the way, so take the same step again.',
        'The step in x is 3 − (−2) = 5, so the other endpoint is 3 + 5 = 8.',
        'Answer: 8',
      ],
    },
    {
      q: 'A right triangle has vertices at (4, 5), (19, 5) and (4, 13). What is its perimeter?',
      a: '40',
      steps: [
        'The legs run along the grid: 15 across and 8 up.',
        'The hypotenuse is √(15² + 8²) = √289 = 17.',
        'Perimeter = 15 + 8 + 17 = 40.',
        'Answer: 40',
      ],
      fig: {
        kind: 'grid',
        x: [-1, 20],
        y: [-1, 14],
        pts: [
          {
            at: [4, 5],
          },
          {
            at: [19, 5],
          },
          {
            at: [4, 13],
          },
        ],
        shapes: [
          {
            pts: [
              [4, 5],
              [19, 5],
              [4, 13],
            ],
          },
        ],
      },
    },
    {
      q: 'A right triangle has vertices at (6, −1), (30, −1) and (6, 6). What is its perimeter?',
      a: '56',
      steps: [
        'The legs run along the grid: 24 across and 7 up.',
        'The hypotenuse is √(24² + 7²) = √625 = 25.',
        'Perimeter = 24 + 7 + 25 = 56.',
        'Answer: 56',
      ],
      fig: {
        kind: 'grid',
        x: [-1, 31],
        y: [-2, 7],
        pts: [
          {
            at: [6, -1],
          },
          {
            at: [30, -1],
          },
          {
            at: [6, 6],
          },
        ],
        shapes: [
          {
            pts: [
              [6, -1],
              [30, -1],
              [6, 6],
            ],
          },
        ],
      },
    },
    {
      q: 'A right triangle has vertices at (0, 1), (4, 1) and (0, 4). What is its perimeter?',
      a: '12',
      steps: [
        'The legs run along the grid: 4 across and 3 up.',
        'The hypotenuse is √(4² + 3²) = √25 = 5.',
        'Perimeter = 4 + 3 + 5 = 12.',
        'Answer: 12',
      ],
      fig: {
        kind: 'grid',
        x: [-1, 5],
        y: [-1, 5],
        pts: [
          {
            at: [0, 1],
          },
          {
            at: [4, 1],
          },
          {
            at: [0, 4],
          },
        ],
        shapes: [
          {
            pts: [
              [0, 1],
              [4, 1],
              [0, 4],
            ],
          },
        ],
      },
    },
    {
      q: 'A right triangle has vertices at (−4, 5), (20, 5) and (−4, 12). What is its perimeter?',
      a: '56',
      steps: [
        'The legs run along the grid: 24 across and 7 up.',
        'The hypotenuse is √(24² + 7²) = √625 = 25.',
        'Perimeter = 24 + 7 + 25 = 56.',
        'Answer: 56',
      ],
      fig: {
        kind: 'grid',
        x: [-5, 21],
        y: [-1, 13],
        pts: [
          {
            at: [-4, 5],
          },
          {
            at: [20, 5],
          },
          {
            at: [-4, 12],
          },
        ],
        shapes: [
          {
            pts: [
              [-4, 5],
              [20, 5],
              [-4, 12],
            ],
          },
        ],
      },
    },
    {
      q: 'A right triangle has vertices at (−4, −2), (11, −2) and (−4, 6). What is its perimeter?',
      a: '40',
      steps: [
        'The legs run along the grid: 15 across and 8 up.',
        'The hypotenuse is √(15² + 8²) = √289 = 17.',
        'Perimeter = 15 + 8 + 17 = 40.',
        'Answer: 40',
      ],
      fig: {
        kind: 'grid',
        x: [-5, 12],
        y: [-3, 7],
        pts: [
          {
            at: [-4, -2],
          },
          {
            at: [11, -2],
          },
          {
            at: [-4, 6],
          },
        ],
        shapes: [
          {
            pts: [
              [-4, -2],
              [11, -2],
              [-4, 6],
            ],
          },
        ],
      },
    },
    {
      q: 'A right triangle has vertices at (3, 4), (18, 4) and (3, 12). What is its perimeter?',
      a: '40',
      steps: [
        'The legs run along the grid: 15 across and 8 up.',
        'The hypotenuse is √(15² + 8²) = √289 = 17.',
        'Perimeter = 15 + 8 + 17 = 40.',
        'Answer: 40',
      ],
      fig: {
        kind: 'grid',
        x: [-1, 19],
        y: [-1, 13],
        pts: [
          {
            at: [3, 4],
          },
          {
            at: [18, 4],
          },
          {
            at: [3, 12],
          },
        ],
        shapes: [
          {
            pts: [
              [3, 4],
              [18, 4],
              [3, 12],
            ],
          },
        ],
      },
    },
    {
      q: 'What is the square of the distance between (−4, 3) and (4, 9)?',
      a: '100',
      steps: [
        'Δx = 8 and Δy = 6.',
        'The distance formula squares them and adds: 8² + 6² = 64 + 36 = 100.',
        'Answer: 100',
      ],
    },
    {
      q: 'What is the square of the distance between (−2, 3) and (8, 6)?',
      a: '109',
      steps: [
        'Δx = 10 and Δy = 3.',
        'The distance formula squares them and adds: 10² + 3² = 100 + 9 = 109.',
        'Answer: 109',
      ],
    },
    {
      q: 'What is the square of the distance between (−1, 6) and (9, 13)?',
      a: '149',
      steps: [
        'Δx = 10 and Δy = 7.',
        'The distance formula squares them and adds: 10² + 7² = 100 + 49 = 149.',
        'Answer: 149',
      ],
    },
    {
      q: 'What is the square of the distance between (−3, 7) and (6, 12)?',
      a: '106',
      steps: [
        'Δx = 9 and Δy = 5.',
        'The distance formula squares them and adds: 9² + 5² = 81 + 25 = 106.',
        'Answer: 106',
      ],
    },
    {
      q: 'What is the square of the distance between (4, 6) and (7, 13)?',
      a: '58',
      steps: [
        'Δx = 3 and Δy = 7.',
        'The distance formula squares them and adds: 3² + 7² = 9 + 49 = 58.',
        'Answer: 58',
      ],
    },
    {
      q: 'What is the square of the distance between (8, −6) and (14, −4)?',
      a: '40',
      steps: [
        'Δx = 6 and Δy = 2.',
        'The distance formula squares them and adds: 6² + 2² = 36 + 4 = 40.',
        'Answer: 40',
      ],
    },
    {
      q: 'Two sides of a triangle meet at a vertex. One has slope 1/2 and the other has slope −2. Is the angle at that vertex a right angle? Answer 1 for yes and 0 for no.',
      a: '1',
      steps: [
        'Two lines are perpendicular when their slopes multiply to −1 (they are negative reciprocals).',
        'The product of the slopes is −1, so the angle is a right angle.',
        'Answer: 1',
      ],
    },
    {
      q: 'Two sides of a triangle meet at a vertex. One has slope 1 and the other has slope −1. Is the angle at that vertex a right angle? Answer 1 for yes and 0 for no.',
      a: '1',
      steps: [
        'Two lines are perpendicular when their slopes multiply to −1 (they are negative reciprocals).',
        'The product of the slopes is −1, so the angle is a right angle.',
        'Answer: 1',
      ],
    },
    {
      q: 'Two sides of a triangle meet at a vertex. One has slope 5 and the other has slope −1/5. Is the angle at that vertex a right angle? Answer 1 for yes and 0 for no.',
      a: '1',
      steps: [
        'Two lines are perpendicular when their slopes multiply to −1 (they are negative reciprocals).',
        'The product of the slopes is −1, so the angle is a right angle.',
        'Answer: 1',
      ],
    },
    {
      q: 'Two sides of a triangle meet at a vertex. One has slope 1/3 and the other has slope −3. Is the angle at that vertex a right angle? Answer 1 for yes and 0 for no.',
      a: '1',
      steps: [
        'Two lines are perpendicular when their slopes multiply to −1 (they are negative reciprocals).',
        'The product of the slopes is −1, so the angle is a right angle.',
        'Answer: 1',
      ],
    },
    {
      q: 'Two sides of a triangle meet at a vertex. One has slope 2 and the other has slope −1/2. Is the angle at that vertex a right angle? Answer 1 for yes and 0 for no.',
      a: '1',
      steps: [
        'Two lines are perpendicular when their slopes multiply to −1 (they are negative reciprocals).',
        'The product of the slopes is −1, so the angle is a right angle.',
        'Answer: 1',
      ],
    },
    {
      q: 'Two sides of a triangle meet at a vertex. One has slope 4/5 and the other has slope −5/4. Is the angle at that vertex a right angle? Answer 1 for yes and 0 for no.',
      a: '1',
      steps: [
        'Two lines are perpendicular when their slopes multiply to −1 (they are negative reciprocals).',
        'The product of the slopes is −1, so the angle is a right angle.',
        'Answer: 1',
      ],
    },
    {
      q: 'M is the midpoint of the segment from (−6, 4) to (8, 20). What is the sum of the coordinates of M?',
      a: '13',
      steps: ['The midpoint is (−6 + 8)/2, (4 + 20)/2 = (1, 12).', '1 + 12 = 13.', 'Answer: 13'],
    },
    {
      q: 'M is the midpoint of the segment from (−4, 2) to (0, 12). What is the sum of the coordinates of M?',
      a: '5',
      steps: ['The midpoint is (−4 + 0)/2, (2 + 12)/2 = (−2, 7).', '−2 + 7 = 5.', 'Answer: 5'],
    },
    {
      q: 'M is the midpoint of the segment from (−9, −10) to (−1, 2). What is the sum of the coordinates of M?',
      a: '-9',
      steps: [
        'The midpoint is (−9 + −1)/2, (−10 + 2)/2 = (−5, −4).',
        '−5 + −4 = −9.',
        'Answer: −9',
      ],
    },
    {
      q: 'M is the midpoint of the segment from (−4, 5) to (2, 21). What is the sum of the coordinates of M?',
      a: '12',
      steps: ['The midpoint is (−4 + 2)/2, (5 + 21)/2 = (−1, 13).', '−1 + 13 = 12.', 'Answer: 12'],
    },
    {
      q: 'M is the midpoint of the segment from (6, −3) to (12, 1). What is the sum of the coordinates of M?',
      a: '8',
      steps: ['The midpoint is (6 + 12)/2, (−3 + 1)/2 = (9, −1).', '9 + −1 = 8.', 'Answer: 8'],
    },
    {
      q: 'Starting at (−1, −7) you walk 3 units to the right and then straight up. You stop 5 units from where you started. How far up did you walk?',
      a: '4',
      steps: [
        'The walk makes a right triangle with legs 3 and the distance up, and a hypotenuse of 5.',
        '3² + up² = 5², so up² = 25 − 9 = 16.',
        'up = √16 = 4.',
        'Answer: 4',
      ],
    },
    {
      q: 'Starting at (−5, 7) you walk 15 units to the right and then straight up. You stop 17 units from where you started. How far up did you walk?',
      a: '8',
      steps: [
        'The walk makes a right triangle with legs 15 and the distance up, and a hypotenuse of 17.',
        '15² + up² = 17², so up² = 289 − 225 = 64.',
        'up = √64 = 8.',
        'Answer: 8',
      ],
    },
    {
      q: 'Starting at (1, 7) you walk 16 units to the right and then straight up. You stop 20 units from where you started. How far up did you walk?',
      a: '12',
      steps: [
        'The walk makes a right triangle with legs 16 and the distance up, and a hypotenuse of 20.',
        '16² + up² = 20², so up² = 400 − 256 = 144.',
        'up = √144 = 12.',
        'Answer: 12',
      ],
    },
    {
      q: 'Starting at (6, −6) you walk 24 units to the right and then straight up. You stop 30 units from where you started. How far up did you walk?',
      a: '18',
      steps: [
        'The walk makes a right triangle with legs 24 and the distance up, and a hypotenuse of 30.',
        '24² + up² = 30², so up² = 900 − 576 = 324.',
        'up = √324 = 18.',
        'Answer: 18',
      ],
    },
    {
      q: 'Starting at (−5, 4) you walk 4 units to the right and then straight up. You stop 5 units from where you started. How far up did you walk?',
      a: '3',
      steps: [
        'The walk makes a right triangle with legs 4 and the distance up, and a hypotenuse of 5.',
        '4² + up² = 5², so up² = 25 − 16 = 9.',
        'up = √9 = 3.',
        'Answer: 3',
      ],
    },
  ],
  chords: [
    {
      q: 'In a circle, a diameter is perpendicular to a chord that is 10 units long. How long is each half of the chord?',
      a: '5',
      steps: ['A diameter perpendicular to a chord bisects the chord.', '10 ÷ 2 = 5.', 'Answer: 5'],
    },
    {
      q: 'In a circle, a diameter is perpendicular to a chord that is 38 units long. How long is each half of the chord?',
      a: '19',
      steps: [
        'A diameter perpendicular to a chord bisects the chord.',
        '38 ÷ 2 = 19.',
        'Answer: 19',
      ],
    },
    {
      q: 'In a circle, a diameter is perpendicular to a chord that is 14 units long. How long is each half of the chord?',
      a: '7',
      steps: ['A diameter perpendicular to a chord bisects the chord.', '14 ÷ 2 = 7.', 'Answer: 7'],
    },
    {
      q: 'In a circle, a diameter is perpendicular to a chord that is 48 units long. How long is each half of the chord?',
      a: '24',
      steps: [
        'A diameter perpendicular to a chord bisects the chord.',
        '48 ÷ 2 = 24.',
        'Answer: 24',
      ],
    },
    {
      q: 'In a circle, a diameter is perpendicular to a chord that is 16 units long. How long is each half of the chord?',
      a: '8',
      steps: ['A diameter perpendicular to a chord bisects the chord.', '16 ÷ 2 = 8.', 'Answer: 8'],
    },
    {
      q: 'In a circle, a diameter is perpendicular to a chord that is 24 units long. How long is each half of the chord?',
      a: '12',
      steps: [
        'A diameter perpendicular to a chord bisects the chord.',
        '24 ÷ 2 = 12.',
        'Answer: 12',
      ],
    },
    {
      q: 'A diameter CD of a circle is perpendicular to chord AB. Arc AC measures 33°. What is the measure of arc CB, in degrees?',
      a: '33',
      steps: [
        'A diameter perpendicular to a chord bisects the chord and bisects its arc.',
        'So arc CB equals arc AC: 33°.',
        'Answer: 33',
      ],
    },
    {
      q: 'A diameter CD of a circle is perpendicular to chord AB. Arc AC measures 85°. What is the measure of arc CB, in degrees?',
      a: '85',
      steps: [
        'A diameter perpendicular to a chord bisects the chord and bisects its arc.',
        'So arc CB equals arc AC: 85°.',
        'Answer: 85',
      ],
    },
    {
      q: 'A diameter CD of a circle is perpendicular to chord AB. Arc AC measures 51°. What is the measure of arc CB, in degrees?',
      a: '51',
      steps: [
        'A diameter perpendicular to a chord bisects the chord and bisects its arc.',
        'So arc CB equals arc AC: 51°.',
        'Answer: 51',
      ],
    },
    {
      q: 'A diameter CD of a circle is perpendicular to chord AB. Arc AC measures 40°. What is the measure of arc CB, in degrees?',
      a: '40',
      steps: [
        'A diameter perpendicular to a chord bisects the chord and bisects its arc.',
        'So arc CB equals arc AC: 40°.',
        'Answer: 40',
      ],
    },
    {
      q: 'A diameter CD of a circle is perpendicular to chord AB. Arc AC measures 10°. What is the measure of arc CB, in degrees?',
      a: '10',
      steps: [
        'A diameter perpendicular to a chord bisects the chord and bisects its arc.',
        'So arc CB equals arc AC: 10°.',
        'Answer: 10',
      ],
    },
    {
      q: 'A diameter CD of a circle is perpendicular to chord AB. Arc AC measures 73°. What is the measure of arc CB, in degrees?',
      a: '73',
      steps: [
        'A diameter perpendicular to a chord bisects the chord and bisects its arc.',
        'So arc CB equals arc AC: 73°.',
        'Answer: 73',
      ],
    },
    {
      q: 'A circle is cut into three arcs measuring 100°, 112° and one more. What is the measure of the third arc, in degrees?',
      a: '148',
      steps: [
        'The arcs of a whole circle add up to 360°.',
        '360 − 100 − 112 = 148.',
        'Answer: 148',
      ],
    },
    {
      q: 'A circle is cut into three arcs measuring 138°, 61° and one more. What is the measure of the third arc, in degrees?',
      a: '161',
      steps: ['The arcs of a whole circle add up to 360°.', '360 − 138 − 61 = 161.', 'Answer: 161'],
    },
    {
      q: 'A circle is cut into three arcs measuring 40°, 76° and one more. What is the measure of the third arc, in degrees?',
      a: '244',
      steps: ['The arcs of a whole circle add up to 360°.', '360 − 40 − 76 = 244.', 'Answer: 244'],
    },
    {
      q: 'A circle is cut into three arcs measuring 70°, 24° and one more. What is the measure of the third arc, in degrees?',
      a: '266',
      steps: ['The arcs of a whole circle add up to 360°.', '360 − 70 − 24 = 266.', 'Answer: 266'],
    },
    {
      q: 'A chord of a circle of radius 13 is 5 units from the centre. How long is the chord?',
      a: '24',
      steps: [
        'Half the chord, the distance to the centre and the radius form a right triangle.',
        'half² + 5² = 13², so half² = 169 − 25 = 144 and half = 12.',
        'The whole chord is 2 × 12 = 24.',
        'Answer: 24',
      ],
    },
    {
      q: 'A chord of a circle of radius 41 is 9 units from the centre. How long is the chord?',
      a: '80',
      steps: [
        'Half the chord, the distance to the centre and the radius form a right triangle.',
        'half² + 9² = 41², so half² = 1681 − 81 = 1600 and half = 40.',
        'The whole chord is 2 × 40 = 80.',
        'Answer: 80',
      ],
    },
    {
      q: 'A chord of a circle of radius 17 is 15 units from the centre. How long is the chord?',
      a: '16',
      steps: [
        'Half the chord, the distance to the centre and the radius form a right triangle.',
        'half² + 15² = 17², so half² = 289 − 225 = 64 and half = 8.',
        'The whole chord is 2 × 8 = 16.',
        'Answer: 16',
      ],
    },
    {
      q: 'A chord of a circle of radius 17 is 8 units from the centre. How long is the chord?',
      a: '30',
      steps: [
        'Half the chord, the distance to the centre and the radius form a right triangle.',
        'half² + 8² = 17², so half² = 289 − 64 = 225 and half = 15.',
        'The whole chord is 2 × 15 = 30.',
        'Answer: 30',
      ],
    },
    {
      q: 'A chord of a circle of radius 61 is 11 units from the centre. How long is the chord?',
      a: '120',
      steps: [
        'Half the chord, the distance to the centre and the radius form a right triangle.',
        'half² + 11² = 61², so half² = 3721 − 121 = 3600 and half = 60.',
        'The whole chord is 2 × 60 = 120.',
        'Answer: 120',
      ],
    },
    {
      q: 'A chord of a circle of radius 13 is 12 units from the centre. How long is the chord?',
      a: '10',
      steps: [
        'Half the chord, the distance to the centre and the radius form a right triangle.',
        'half² + 12² = 13², so half² = 169 − 144 = 25 and half = 5.',
        'The whole chord is 2 × 5 = 10.',
        'Answer: 10',
      ],
    },
    {
      q: 'A chord of length 70 is drawn in a circle of radius 37. How far is the chord from the centre?',
      a: '12',
      steps: [
        'Half the chord is 70 ÷ 2 = 35.',
        '35² + distance² = 37², so distance² = 1369 − 1225 = 144.',
        'distance = 12.',
        'Answer: 12',
      ],
    },
    {
      q: 'A chord of length 24 is drawn in a circle of radius 13. How far is the chord from the centre?',
      a: '5',
      steps: [
        'Half the chord is 24 ÷ 2 = 12.',
        '12² + distance² = 13², so distance² = 169 − 144 = 25.',
        'distance = 5.',
        'Answer: 5',
      ],
    },
    {
      q: 'A chord of length 24 is drawn in a circle of radius 37. How far is the chord from the centre?',
      a: '35',
      steps: [
        'Half the chord is 24 ÷ 2 = 12.',
        '12² + distance² = 37², so distance² = 1369 − 144 = 1225.',
        'distance = 35.',
        'Answer: 35',
      ],
    },
    {
      q: 'A chord of length 18 is drawn in a circle of radius 41. How far is the chord from the centre?',
      a: '40',
      steps: [
        'Half the chord is 18 ÷ 2 = 9.',
        '9² + distance² = 41², so distance² = 1681 − 81 = 1600.',
        'distance = 40.',
        'Answer: 40',
      ],
    },
    {
      q: 'A chord of length 48 is drawn in a circle of radius 25. How far is the chord from the centre?',
      a: '7',
      steps: [
        'Half the chord is 48 ÷ 2 = 24.',
        '24² + distance² = 25², so distance² = 625 − 576 = 49.',
        'distance = 7.',
        'Answer: 7',
      ],
    },
    {
      q: 'A chord of length 80 is drawn in a circle of radius 41. How far is the chord from the centre?',
      a: '9',
      steps: [
        'Half the chord is 80 ÷ 2 = 40.',
        '40² + distance² = 41², so distance² = 1681 − 1600 = 81.',
        'distance = 9.',
        'Answer: 9',
      ],
    },
    {
      q: 'Two chords of the same circle are congruent. One measures 29 and the other measures (8x + 5). What is the value of x?',
      a: '3',
      steps: [
        'Congruent chords have equal lengths, so set the two expressions equal.',
        '8x + 5 = 29, so 8x = 24 and x = 3.',
        'Answer: 3',
      ],
    },
    {
      q: 'Two chords of the same circle are congruent. One measures 33 and the other measures (8x + 1). What is the value of x?',
      a: '4',
      steps: [
        'Congruent chords have equal lengths, so set the two expressions equal.',
        '8x + 1 = 33, so 8x = 32 and x = 4.',
        'Answer: 4',
      ],
    },
    {
      q: 'Two chords of the same circle are congruent. One measures 129 and the other measures (8x + 1). What is the value of x?',
      a: '16',
      steps: [
        'Congruent chords have equal lengths, so set the two expressions equal.',
        '8x + 1 = 129, so 8x = 128 and x = 16.',
        'Answer: 16',
      ],
    },
    {
      q: 'Two chords of the same circle are congruent. One measures 54 and the other measures (4x + 6). What is the value of x?',
      a: '12',
      steps: [
        'Congruent chords have equal lengths, so set the two expressions equal.',
        '4x + 6 = 54, so 4x = 48 and x = 12.',
        'Answer: 12',
      ],
    },
    {
      q: 'Two chords of the same circle are congruent. One measures 85 and the other measures (8x + 13). What is the value of x?',
      a: '9',
      steps: [
        'Congruent chords have equal lengths, so set the two expressions equal.',
        '8x + 13 = 85, so 8x = 72 and x = 9.',
        'Answer: 9',
      ],
    },
    {
      q: 'Two chords of the same circle are congruent. One measures 21 and the other measures (2x + 1). What is the value of x?',
      a: '10',
      steps: [
        'Congruent chords have equal lengths, so set the two expressions equal.',
        '2x + 1 = 21, so 2x = 20 and x = 10.',
        'Answer: 10',
      ],
    },
    {
      q: 'A chord of length 24 is 35 units from the centre of a circle. What is the radius?',
      a: '37',
      steps: [
        'Half the chord is 12, so 12² + 35² = r².',
        'r² = 144 + 1225 = 1369, so r = 37.',
        'Answer: 37',
      ],
    },
    {
      q: 'A chord of length 10 is 12 units from the centre of a circle. What is the radius?',
      a: '13',
      steps: [
        'Half the chord is 5, so 5² + 12² = r².',
        'r² = 25 + 144 = 169, so r = 13.',
        'Answer: 13',
      ],
    },
    {
      q: 'A chord of length 48 is 7 units from the centre of a circle. What is the radius?',
      a: '25',
      steps: [
        'Half the chord is 24, so 24² + 7² = r².',
        'r² = 576 + 49 = 625, so r = 25.',
        'Answer: 25',
      ],
    },
    {
      q: 'A chord of length 80 is 9 units from the centre of a circle. What is the radius?',
      a: '41',
      steps: [
        'Half the chord is 40, so 40² + 9² = r².',
        'r² = 1600 + 81 = 1681, so r = 41.',
        'Answer: 41',
      ],
    },
    {
      q: 'A chord of length 8 is 3 units from the centre of a circle. What is the radius?',
      a: '5',
      steps: ['Half the chord is 4, so 4² + 3² = r².', 'r² = 16 + 9 = 25, so r = 5.', 'Answer: 5'],
    },
    {
      q: 'A chord of length 30 is 8 units from the centre of a circle. What is the radius?',
      a: '17',
      steps: [
        'Half the chord is 15, so 15² + 8² = r².',
        'r² = 225 + 64 = 289, so r = 17.',
        'Answer: 17',
      ],
    },
    {
      q: 'A diameter of a circle is perpendicular to chord AB and meets it at M. AM = (5x + 12) and MB = 87. What is the value of x?',
      a: '15',
      steps: [
        'The diameter bisects the chord, so the two halves are equal.',
        '5x + 12 = 87, so 5x = 75 and x = 15.',
        'Answer: 15',
      ],
    },
    {
      q: 'A diameter of a circle is perpendicular to chord AB and meets it at M. AM = (2x + 12) and MB = 20. What is the value of x?',
      a: '4',
      steps: [
        'The diameter bisects the chord, so the two halves are equal.',
        '2x + 12 = 20, so 2x = 8 and x = 4.',
        'Answer: 4',
      ],
    },
    {
      q: 'A diameter of a circle is perpendicular to chord AB and meets it at M. AM = (2x + 5) and MB = 11. What is the value of x?',
      a: '3',
      steps: [
        'The diameter bisects the chord, so the two halves are equal.',
        '2x + 5 = 11, so 2x = 6 and x = 3.',
        'Answer: 3',
      ],
    },
    {
      q: 'A diameter of a circle is perpendicular to chord AB and meets it at M. AM = (5x + 6) and MB = 56. What is the value of x?',
      a: '10',
      steps: [
        'The diameter bisects the chord, so the two halves are equal.',
        '5x + 6 = 56, so 5x = 50 and x = 10.',
        'Answer: 10',
      ],
    },
    {
      q: 'A diameter of a circle is perpendicular to chord AB and meets it at M. AM = (2x + 3) and MB = 33. What is the value of x?',
      a: '15',
      steps: [
        'The diameter bisects the chord, so the two halves are equal.',
        '2x + 3 = 33, so 2x = 30 and x = 15.',
        'Answer: 15',
      ],
    },
    {
      q: 'A diameter CD of a circle is perpendicular to chord AB. Arc AC measures (3x + 17)° and arc CB measures 80°. What is the value of x?',
      a: '21',
      steps: [
        'The perpendicular diameter bisects the arc, so the two arcs are equal.',
        '3x + 17 = 80, so 3x = 63 and x = 21.',
        'Answer: 21',
      ],
    },
    {
      q: 'A diameter CD of a circle is perpendicular to chord AB. Arc AC measures (3x + 25)° and arc CB measures 130°. What is the value of x?',
      a: '35',
      steps: [
        'The perpendicular diameter bisects the arc, so the two arcs are equal.',
        '3x + 25 = 130, so 3x = 105 and x = 35.',
        'Answer: 35',
      ],
    },
    {
      q: 'A diameter CD of a circle is perpendicular to chord AB. Arc AC measures (x + 23)° and arc CB measures 50°. What is the value of x?',
      a: '27',
      steps: [
        'The perpendicular diameter bisects the arc, so the two arcs are equal.',
        'x + 23 = 50, so 1x = 27 and x = 27.',
        'Answer: 27',
      ],
    },
    {
      q: 'A diameter CD of a circle is perpendicular to chord AB. Arc AC measures (x + 23)° and arc CB measures 30°. What is the value of x?',
      a: '7',
      steps: [
        'The perpendicular diameter bisects the arc, so the two arcs are equal.',
        'x + 23 = 30, so 1x = 7 and x = 7.',
        'Answer: 7',
      ],
    },
    {
      q: 'A diameter CD of a circle is perpendicular to chord AB. Arc AC measures (4x + 5)° and arc CB measures 153°. What is the value of x?',
      a: '37',
      steps: [
        'The perpendicular diameter bisects the arc, so the two arcs are equal.',
        '4x + 5 = 153, so 4x = 148 and x = 37.',
        'Answer: 37',
      ],
    },
  ],
  arcs: [
    {
      q: 'A central angle of a circle intercepts an arc of 151°. What is the measure of the central angle, in degrees?',
      a: '151',
      steps: [
        'A central angle has the same measure as the arc it intercepts.',
        'The angle is 151°.',
        'Answer: 151',
      ],
      fig: {
        kind: 'circle',
        p: {
          O: [0, 0],
          A: [-0.9681476403781077, -0.25038000405444155],
          B: [0.9681476403781076, -0.2503800040544419],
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
        t: [[0, 1.35, 'arc 151°']],
      },
    },
    {
      q: 'A central angle of a circle intercepts an arc of 165°. What is the measure of the central angle, in degrees?',
      a: '165',
      steps: [
        'A central angle has the same measure as the arc it intercepts.',
        'The angle is 165°.',
        'Answer: 165',
      ],
      fig: {
        kind: 'circle',
        p: {
          O: [0, 0],
          A: [-0.9914448613738105, -0.13052619222005132],
          B: [0.9914448613738104, -0.13052619222005168],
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
        t: [[0, 1.35, 'arc 165°']],
      },
    },
    {
      q: 'A central angle of a circle intercepts an arc of 240°. What is the measure of the central angle, in degrees?',
      a: '240',
      steps: [
        'A central angle has the same measure as the arc it intercepts.',
        'The angle is 240°.',
        'Answer: 240',
      ],
    },
    {
      q: 'A central angle of a circle intercepts an arc of 207°. What is the measure of the central angle, in degrees?',
      a: '207',
      steps: [
        'A central angle has the same measure as the arc it intercepts.',
        'The angle is 207°.',
        'Answer: 207',
      ],
    },
    {
      q: 'A central angle of a circle intercepts an arc of 160°. What is the measure of the central angle, in degrees?',
      a: '160',
      steps: [
        'A central angle has the same measure as the arc it intercepts.',
        'The angle is 160°.',
        'Answer: 160',
      ],
      fig: {
        kind: 'circle',
        p: {
          O: [0, 0],
          A: [-0.984807753012208, -0.17364817766693047],
          B: [0.9848077530122079, -0.17364817766693127],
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
        t: [[0, 1.35, 'arc 160°']],
      },
    },
    {
      q: 'A central angle of a circle intercepts an arc of 74°. What is the measure of the central angle, in degrees?',
      a: '74',
      steps: [
        'A central angle has the same measure as the arc it intercepts.',
        'The angle is 74°.',
        'Answer: 74',
      ],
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
        t: [[0, 1.35, 'arc 74°']],
      },
    },
    {
      q: 'An inscribed angle of a circle intercepts an arc of 26°. What is the measure of the inscribed angle, in degrees?',
      a: '13',
      steps: ['An inscribed angle is half the arc it intercepts.', '26 ÷ 2 = 13.', 'Answer: 13'],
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
        t: [[0, 1.35, 'arc 26°']],
      },
    },
    {
      q: 'An inscribed angle of a circle intercepts an arc of 102°. What is the measure of the inscribed angle, in degrees?',
      a: '51',
      steps: ['An inscribed angle is half the arc it intercepts.', '102 ÷ 2 = 51.', 'Answer: 51'],
      fig: {
        kind: 'circle',
        p: {
          O: [0, 0],
          A: [-0.7771459614569708, -0.6293203910498376],
          B: [0.7771459614569706, -0.6293203910498378],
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
        t: [[0, 1.35, 'arc 102°']],
      },
    },
    {
      q: 'An inscribed angle of a circle intercepts an arc of 28°. What is the measure of the inscribed angle, in degrees?',
      a: '14',
      steps: ['An inscribed angle is half the arc it intercepts.', '28 ÷ 2 = 14.', 'Answer: 14'],
      fig: {
        kind: 'circle',
        p: {
          O: [0, 0],
          A: [-0.24192189559966779, -0.9702957262759965],
          B: [0.24192189559966745, -0.9702957262759966],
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
        t: [[0, 1.35, 'arc 28°']],
      },
    },
    {
      q: 'An inscribed angle of a circle intercepts an arc of 58°. What is the measure of the inscribed angle, in degrees?',
      a: '29',
      steps: ['An inscribed angle is half the arc it intercepts.', '58 ÷ 2 = 29.', 'Answer: 29'],
      fig: {
        kind: 'circle',
        p: {
          O: [0, 0],
          A: [-0.48480962024633684, -0.8746197071393959],
          B: [0.4848096202463365, -0.8746197071393961],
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
        t: [[0, 1.35, 'arc 58°']],
      },
    },
    {
      q: 'An inscribed angle of a circle intercepts an arc of 56°. What is the measure of the inscribed angle, in degrees?',
      a: '28',
      steps: ['An inscribed angle is half the arc it intercepts.', '56 ÷ 2 = 28.', 'Answer: 28'],
      fig: {
        kind: 'circle',
        p: {
          O: [0, 0],
          A: [-0.46947156278589075, -0.882947592858927],
          B: [0.4694715627858904, -0.8829475928589271],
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
        t: [[0, 1.35, 'arc 56°']],
      },
    },
    {
      q: 'An inscribed angle of a circle intercepts an arc of 170°. What is the measure of the inscribed angle, in degrees?',
      a: '85',
      steps: ['An inscribed angle is half the arc it intercepts.', '170 ÷ 2 = 85.', 'Answer: 85'],
      fig: {
        kind: 'circle',
        p: {
          O: [0, 0],
          A: [-0.9961946980917455, -0.08715574274765794],
          B: [0.9961946980917455, -0.08715574274765832],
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
        t: [[0, 1.35, 'arc 170°']],
      },
    },
    {
      q: 'An inscribed angle measures 84°. What is the measure of the arc it intercepts, in degrees?',
      a: '168',
      steps: ['The arc is twice the inscribed angle.', '2 × 84 = 168.', 'Answer: 168'],
    },
    {
      q: 'An inscribed angle measures 21°. What is the measure of the arc it intercepts, in degrees?',
      a: '42',
      steps: ['The arc is twice the inscribed angle.', '2 × 21 = 42.', 'Answer: 42'],
    },
    {
      q: 'An inscribed angle measures 29°. What is the measure of the arc it intercepts, in degrees?',
      a: '58',
      steps: ['The arc is twice the inscribed angle.', '2 × 29 = 58.', 'Answer: 58'],
    },
    {
      q: 'An inscribed angle measures 59°. What is the measure of the arc it intercepts, in degrees?',
      a: '118',
      steps: ['The arc is twice the inscribed angle.', '2 × 59 = 118.', 'Answer: 118'],
    },
    {
      q: 'Triangle ABC is inscribed in a circle and AC is a diameter. Angle A measures 56°. What is the measure of angle C, in degrees?',
      a: '34',
      steps: [
        'An angle inscribed in a semicircle is a right angle, so angle B is 90°.',
        'The three angles add to 180°: 180 − 90 − 56 = 34.',
        'Answer: 34',
      ],
    },
    {
      q: 'Triangle ABC is inscribed in a circle and AC is a diameter. Angle A measures 49°. What is the measure of angle C, in degrees?',
      a: '41',
      steps: [
        'An angle inscribed in a semicircle is a right angle, so angle B is 90°.',
        'The three angles add to 180°: 180 − 90 − 49 = 41.',
        'Answer: 41',
      ],
    },
    {
      q: 'Triangle ABC is inscribed in a circle and AC is a diameter. Angle A measures 69°. What is the measure of angle C, in degrees?',
      a: '21',
      steps: [
        'An angle inscribed in a semicircle is a right angle, so angle B is 90°.',
        'The three angles add to 180°: 180 − 90 − 69 = 21.',
        'Answer: 21',
      ],
    },
    {
      q: 'Triangle ABC is inscribed in a circle and AC is a diameter. Angle A measures 50°. What is the measure of angle C, in degrees?',
      a: '40',
      steps: [
        'An angle inscribed in a semicircle is a right angle, so angle B is 90°.',
        'The three angles add to 180°: 180 − 90 − 50 = 40.',
        'Answer: 40',
      ],
    },
    {
      q: 'Triangle ABC is inscribed in a circle and AC is a diameter. Angle A measures 27°. What is the measure of angle C, in degrees?',
      a: '63',
      steps: [
        'An angle inscribed in a semicircle is a right angle, so angle B is 90°.',
        'The three angles add to 180°: 180 − 90 − 27 = 63.',
        'Answer: 63',
      ],
    },
    {
      q: 'Triangle ABC is inscribed in a circle and AC is a diameter. Angle A measures 70°. What is the measure of angle C, in degrees?',
      a: '20',
      steps: [
        'An angle inscribed in a semicircle is a right angle, so angle B is 90°.',
        'The three angles add to 180°: 180 − 90 − 70 = 20.',
        'Answer: 20',
      ],
    },
    {
      q: 'Angles ∠ADB and ∠ACB are both inscribed in a circle and both intercept arc AB. ∠ADB measures 55°. What is the measure of ∠ACB, in degrees?',
      a: '55',
      steps: [
        'Inscribed angles that intercept the same arc are equal: each is half that arc.',
        'So ∠ACB = 55°.',
        'Answer: 55',
      ],
    },
    {
      q: 'Angles ∠ADB and ∠ACB are both inscribed in a circle and both intercept arc AB. ∠ADB measures 17°. What is the measure of ∠ACB, in degrees?',
      a: '17',
      steps: [
        'Inscribed angles that intercept the same arc are equal: each is half that arc.',
        'So ∠ACB = 17°.',
        'Answer: 17',
      ],
    },
    {
      q: 'Angles ∠ADB and ∠ACB are both inscribed in a circle and both intercept arc AB. ∠ADB measures 45°. What is the measure of ∠ACB, in degrees?',
      a: '45',
      steps: [
        'Inscribed angles that intercept the same arc are equal: each is half that arc.',
        'So ∠ACB = 45°.',
        'Answer: 45',
      ],
    },
    {
      q: 'Angles ∠ADB and ∠ACB are both inscribed in a circle and both intercept arc AB. ∠ADB measures 52°. What is the measure of ∠ACB, in degrees?',
      a: '52',
      steps: [
        'Inscribed angles that intercept the same arc are equal: each is half that arc.',
        'So ∠ACB = 52°.',
        'Answer: 52',
      ],
    },
    {
      q: 'Angles ∠ADB and ∠ACB are both inscribed in a circle and both intercept arc AB. ∠ADB measures 53°. What is the measure of ∠ACB, in degrees?',
      a: '53',
      steps: [
        'Inscribed angles that intercept the same arc are equal: each is half that arc.',
        'So ∠ACB = 53°.',
        'Answer: 53',
      ],
    },
    {
      q: 'Angles ∠ADB and ∠ACB are both inscribed in a circle and both intercept arc AB. ∠ADB measures 22°. What is the measure of ∠ACB, in degrees?',
      a: '22',
      steps: [
        'Inscribed angles that intercept the same arc are equal: each is half that arc.',
        'So ∠ACB = 22°.',
        'Answer: 22',
      ],
    },
    {
      q: 'An inscribed angle of 37° intercepts arc AB. What is the measure of the rest of the circle, in degrees?',
      a: '286',
      steps: [
        'Arc AB is twice the inscribed angle: 2 × 37 = 74°.',
        'The rest of the circle is 360 − 74 = 286°.',
        'Answer: 286',
      ],
    },
    {
      q: 'An inscribed angle of 39° intercepts arc AB. What is the measure of the rest of the circle, in degrees?',
      a: '282',
      steps: [
        'Arc AB is twice the inscribed angle: 2 × 39 = 78°.',
        'The rest of the circle is 360 − 78 = 282°.',
        'Answer: 282',
      ],
    },
    {
      q: 'An inscribed angle of 34° intercepts arc AB. What is the measure of the rest of the circle, in degrees?',
      a: '292',
      steps: [
        'Arc AB is twice the inscribed angle: 2 × 34 = 68°.',
        'The rest of the circle is 360 − 68 = 292°.',
        'Answer: 292',
      ],
    },
    {
      q: 'An inscribed angle of 52° intercepts arc AB. What is the measure of the rest of the circle, in degrees?',
      a: '256',
      steps: [
        'Arc AB is twice the inscribed angle: 2 × 52 = 104°.',
        'The rest of the circle is 360 − 104 = 256°.',
        'Answer: 256',
      ],
    },
    {
      q: 'An inscribed angle of 59° intercepts arc AB. What is the measure of the rest of the circle, in degrees?',
      a: '242',
      steps: [
        'Arc AB is twice the inscribed angle: 2 × 59 = 118°.',
        'The rest of the circle is 360 − 118 = 242°.',
        'Answer: 242',
      ],
    },
    {
      q: 'An inscribed angle of 23° intercepts arc AB. What is the measure of the rest of the circle, in degrees?',
      a: '314',
      steps: [
        'Arc AB is twice the inscribed angle: 2 × 23 = 46°.',
        'The rest of the circle is 360 − 46 = 314°.',
        'Answer: 314',
      ],
    },
    {
      q: 'Quadrilateral ABCD has all four vertices on a circle. Angle A measures 121°. What is the measure of angle C, in degrees?',
      a: '59',
      steps: [
        'Opposite angles of a quadrilateral inscribed in a circle add up to 180°.',
        '180 − 121 = 59.',
        'Answer: 59',
      ],
    },
    {
      q: 'Quadrilateral ABCD has all four vertices on a circle. Angle A measures 60°. What is the measure of angle C, in degrees?',
      a: '120',
      steps: [
        'Opposite angles of a quadrilateral inscribed in a circle add up to 180°.',
        '180 − 60 = 120.',
        'Answer: 120',
      ],
    },
    {
      q: 'Quadrilateral ABCD has all four vertices on a circle. Angle A measures 61°. What is the measure of angle C, in degrees?',
      a: '119',
      steps: [
        'Opposite angles of a quadrilateral inscribed in a circle add up to 180°.',
        '180 − 61 = 119.',
        'Answer: 119',
      ],
    },
    {
      q: 'Quadrilateral ABCD has all four vertices on a circle. Angle A measures 66°. What is the measure of angle C, in degrees?',
      a: '114',
      steps: [
        'Opposite angles of a quadrilateral inscribed in a circle add up to 180°.',
        '180 − 66 = 114.',
        'Answer: 114',
      ],
    },
    {
      q: 'Quadrilateral ABCD has all four vertices on a circle. Angle A measures 89°. What is the measure of angle C, in degrees?',
      a: '91',
      steps: [
        'Opposite angles of a quadrilateral inscribed in a circle add up to 180°.',
        '180 − 89 = 91.',
        'Answer: 91',
      ],
    },
    {
      q: 'Quadrilateral ABCD has all four vertices on a circle. Angle A measures 40°. What is the measure of angle C, in degrees?',
      a: '140',
      steps: [
        'Opposite angles of a quadrilateral inscribed in a circle add up to 180°.',
        '180 − 40 = 140.',
        'Answer: 140',
      ],
    },
    {
      q: 'An inscribed angle measures (2x + 16)° and the arc it intercepts measures 68°. What is the value of x?',
      a: '9',
      steps: [
        'The inscribed angle is half the arc.',
        '2x + 16 = 68 ÷ 2 = 34, so 2x = 18 and x = 9.',
        'Answer: 9',
      ],
    },
    {
      q: 'An inscribed angle measures (x + 6)° and the arc it intercepts measures 32°. What is the value of x?',
      a: '10',
      steps: [
        'The inscribed angle is half the arc.',
        'x + 6 = 32 ÷ 2 = 16, so 1x = 10 and x = 10.',
        'Answer: 10',
      ],
    },
    {
      q: 'An inscribed angle measures (4x + 9)° and the arc it intercepts measures 122°. What is the value of x?',
      a: '13',
      steps: [
        'The inscribed angle is half the arc.',
        '4x + 9 = 122 ÷ 2 = 61, so 4x = 52 and x = 13.',
        'Answer: 13',
      ],
    },
    {
      q: 'An inscribed angle measures (x + 7)° and the arc it intercepts measures 50°. What is the value of x?',
      a: '18',
      steps: [
        'The inscribed angle is half the arc.',
        'x + 7 = 50 ÷ 2 = 25, so 1x = 18 and x = 18.',
        'Answer: 18',
      ],
    },
    {
      q: 'An inscribed angle measures (x + 14)° and the arc it intercepts measures 50°. What is the value of x?',
      a: '11',
      steps: [
        'The inscribed angle is half the arc.',
        'x + 14 = 50 ÷ 2 = 25, so 1x = 11 and x = 11.',
        'Answer: 11',
      ],
    },
    {
      q: 'A sector of a circle of radius 12 has a central angle of 180°. Its area is kπ square units. What is k?',
      a: '72',
      steps: [
        'The sector is 180/360 of the circle.',
        'The whole circle has area 12²π = 144π, so the sector is 180/360 × 144 = 72.',
        'Answer: 72',
      ],
    },
    {
      q: 'A sector of a circle of radius 18 has a central angle of 270°. Its area is kπ square units. What is k?',
      a: '243',
      steps: [
        'The sector is 270/360 of the circle.',
        'The whole circle has area 18²π = 324π, so the sector is 270/360 × 324 = 243.',
        'Answer: 243',
      ],
    },
    {
      q: 'A sector of a circle of radius 3 has a central angle of 120°. Its area is kπ square units. What is k?',
      a: '3',
      steps: [
        'The sector is 120/360 of the circle.',
        'The whole circle has area 3²π = 9π, so the sector is 120/360 × 9 = 3.',
        'Answer: 3',
      ],
    },
    {
      q: 'A sector of a circle of radius 6 has a central angle of 270°. Its area is kπ square units. What is k?',
      a: '27',
      steps: [
        'The sector is 270/360 of the circle.',
        'The whole circle has area 6²π = 36π, so the sector is 270/360 × 36 = 27.',
        'Answer: 27',
      ],
    },
    {
      q: 'A sector of a circle of radius 18 has a central angle of 120°. Its area is kπ square units. What is k?',
      a: '108',
      steps: [
        'The sector is 120/360 of the circle.',
        'The whole circle has area 18²π = 324π, so the sector is 120/360 × 324 = 108.',
        'Answer: 108',
      ],
    },
  ],
  revolve: [
    {
      q: 'A rectangle with one side on the line is rotated all the way round the line. Which solid does it sweep out? Answer 1 for a cylinder, 2 for a cone, 3 for a sphere, 4 for a hollow tube, 5 for a double cone and 6 for a hemisphere.',
      a: '1',
      steps: [
        'Picture the shape sweeping round the line and look at the outline it traces.',
        'Here every point sweeps a circle of the same radius, so the outline stays straight.',
        'It sweeps out a cylinder.',
        'Answer: 1',
      ],
    },
    {
      q: 'A square held a few units away from the line is rotated all the way round the line. Which solid does it sweep out? Answer 1 for a cylinder, 2 for a cone, 3 for a sphere, 4 for a hollow tube, 5 for a double cone and 6 for a hemisphere.',
      a: '4',
      steps: [
        'Picture the shape sweeping round the line and look at the outline it traces.',
        'Here the gap between the shape and the line is never filled, so the middle stays empty.',
        'It sweeps out a hollow tube.',
        'Answer: 4',
      ],
    },
    {
      q: 'A square with one side resting on the line is rotated all the way round the line. Which solid does it sweep out? Answer 1 for a cylinder, 2 for a cone, 3 for a sphere, 4 for a hollow tube, 5 for a double cone and 6 for a hemisphere.',
      a: '1',
      steps: [
        'Picture the shape sweeping round the line and look at the outline it traces.',
        'Here every point sweeps a circle of the same radius, so the outline stays straight.',
        'It sweeps out a cylinder.',
        'Answer: 1',
      ],
    },
    {
      q: 'A half disc with its straight edge on the line is rotated all the way round the line. Which solid does it sweep out? Answer 1 for a cylinder, 2 for a cone, 3 for a sphere, 4 for a hollow tube, 5 for a double cone and 6 for a hemisphere.',
      a: '3',
      steps: [
        'Picture the shape sweeping round the line and look at the outline it traces.',
        'Here every cross-section through the line is a circle of the sweeping radius.',
        'It sweeps out a sphere.',
        'Answer: 3',
      ],
    },
    {
      q: 'A right triangle with one leg on the line is rotated all the way round the line. Which solid does it sweep out? Answer 1 for a cylinder, 2 for a cone, 3 for a sphere, 4 for a hollow tube, 5 for a double cone and 6 for a hemisphere.',
      a: '2',
      steps: [
        'Picture the shape sweeping round the line and look at the outline it traces.',
        'Here the leg on the line is the height and the other leg is the radius.',
        'It sweeps out a cone.',
        'Answer: 2',
      ],
    },
    {
      q: 'A quarter circle with both straight sides on and along the line is rotated all the way round the line. Which solid does it sweep out? Answer 1 for a cylinder, 2 for a cone, 3 for a sphere, 4 for a hollow tube, 5 for a double cone and 6 for a hemisphere.',
      a: '6',
      steps: [
        'Picture the shape sweeping round the line and look at the outline it traces.',
        'Here half a sphere is swept, with the flat face on the line.',
        'It sweeps out a hemisphere.',
        'Answer: 6',
      ],
    },
    {
      q: 'A rectangle 6 wide and 10 tall is rotated about its height. The solid has a volume of kπ cubic units. What is k?',
      a: '360',
      steps: [
        'Spinning a rectangle about one side makes a cylinder with radius 6 and height 10.',
        'Volume = πr²h = π × 36 × 10 = 360π.',
        'Answer: 360',
      ],
    },
    {
      q: 'A rectangle 10 wide and 2 tall is rotated about its height. The solid has a volume of kπ cubic units. What is k?',
      a: '200',
      steps: [
        'Spinning a rectangle about one side makes a cylinder with radius 10 and height 2.',
        'Volume = πr²h = π × 100 × 2 = 200π.',
        'Answer: 200',
      ],
    },
    {
      q: 'A rectangle 6 wide and 12 tall is rotated about its height. The solid has a volume of kπ cubic units. What is k?',
      a: '432',
      steps: [
        'Spinning a rectangle about one side makes a cylinder with radius 6 and height 12.',
        'Volume = πr²h = π × 36 × 12 = 432π.',
        'Answer: 432',
      ],
    },
    {
      q: 'A rectangle 5 wide and 3 tall is rotated about its height. The solid has a volume of kπ cubic units. What is k?',
      a: '75',
      steps: [
        'Spinning a rectangle about one side makes a cylinder with radius 5 and height 3.',
        'Volume = πr²h = π × 25 × 3 = 75π.',
        'Answer: 75',
      ],
    },
    {
      q: 'A rectangle 2 wide and 10 tall is rotated about its height. The solid has a volume of kπ cubic units. What is k?',
      a: '40',
      steps: [
        'Spinning a rectangle about one side makes a cylinder with radius 2 and height 10.',
        'Volume = πr²h = π × 4 × 10 = 40π.',
        'Answer: 40',
      ],
    },
    {
      q: 'A rectangle 7 wide and 3 tall is rotated about its height. The solid has a volume of kπ cubic units. What is k?',
      a: '147',
      steps: [
        'Spinning a rectangle about one side makes a cylinder with radius 7 and height 3.',
        'Volume = πr²h = π × 49 × 3 = 147π.',
        'Answer: 147',
      ],
    },
    {
      q: 'A right triangle with legs 3 and 4 is rotated about the leg of length 4. The solid has a volume of kπ cubic units. What is k?',
      a: '12',
      steps: [
        'The leg it spins about is the height, and the other leg is the radius: a cone with r = 3 and h = 4.',
        'Volume = ⅓πr²h = ⅓ × 9 × 4 × π = 12π.',
        'Answer: 12',
      ],
    },
    {
      q: 'A right triangle with legs 7 and 9 is rotated about the leg of length 9. The solid has a volume of kπ cubic units. What is k?',
      a: '147',
      steps: [
        'The leg it spins about is the height, and the other leg is the radius: a cone with r = 7 and h = 9.',
        'Volume = ⅓πr²h = ⅓ × 49 × 9 × π = 147π.',
        'Answer: 147',
      ],
    },
    {
      q: 'A right triangle with legs 9 and 7 is rotated about the leg of length 7. The solid has a volume of kπ cubic units. What is k?',
      a: '189',
      steps: [
        'The leg it spins about is the height, and the other leg is the radius: a cone with r = 9 and h = 7.',
        'Volume = ⅓πr²h = ⅓ × 81 × 7 × π = 189π.',
        'Answer: 189',
      ],
    },
    {
      q: 'A right triangle with legs 5 and 9 is rotated about the leg of length 9. The solid has a volume of kπ cubic units. What is k?',
      a: '75',
      steps: [
        'The leg it spins about is the height, and the other leg is the radius: a cone with r = 5 and h = 9.',
        'Volume = ⅓πr²h = ⅓ × 25 × 9 × π = 75π.',
        'Answer: 75',
      ],
    },
    {
      q: 'A semicircle of radius 3 is rotated about its diameter. The solid has a volume of kπ cubic units. What is k?',
      a: '36',
      steps: [
        'A semicircle spun about its diameter makes a sphere of radius 3.',
        'Volume = ⁴⁄₃πr³ = ⁴⁄₃ × 27 × π = 36π.',
        'Answer: 36',
      ],
    },
    {
      q: 'A semicircle of radius 6 is rotated about its diameter. The solid has a volume of kπ cubic units. What is k?',
      a: '288',
      steps: [
        'A semicircle spun about its diameter makes a sphere of radius 6.',
        'Volume = ⁴⁄₃πr³ = ⁴⁄₃ × 216 × π = 288π.',
        'Answer: 288',
      ],
    },
    {
      q: 'A semicircle of radius 18 is rotated about its diameter. The solid has a volume of kπ cubic units. What is k?',
      a: '7776',
      steps: [
        'A semicircle spun about its diameter makes a sphere of radius 18.',
        'Volume = ⁴⁄₃πr³ = ⁴⁄₃ × 5832 × π = 7776π.',
        'Answer: 7776',
      ],
    },
    {
      q: 'A semicircle of radius 12 is rotated about its diameter. The solid has a volume of kπ cubic units. What is k?',
      a: '2304',
      steps: [
        'A semicircle spun about its diameter makes a sphere of radius 12.',
        'Volume = ⁴⁄₃πr³ = ⁴⁄₃ × 1728 × π = 2304π.',
        'Answer: 2304',
      ],
    },
    {
      q: 'A semicircle of radius 15 is rotated about its diameter. The solid has a volume of kπ cubic units. What is k?',
      a: '4500',
      steps: [
        'A semicircle spun about its diameter makes a sphere of radius 15.',
        'Volume = ⁴⁄₃πr³ = ⁴⁄₃ × 3375 × π = 4500π.',
        'Answer: 4500',
      ],
    },
    {
      q: 'A semicircle of radius 21 is rotated about its diameter. The solid has a volume of kπ cubic units. What is k?',
      a: '12348',
      steps: [
        'A semicircle spun about its diameter makes a sphere of radius 21.',
        'Volume = ⁴⁄₃πr³ = ⁴⁄₃ × 9261 × π = 12348π.',
        'Answer: 12348',
      ],
    },
    {
      q: 'A rectangle 4 by 8 is spun about the side of length 8, making a cylinder. Its total surface area is kπ square units. What is k?',
      a: '96',
      steps: [
        'The cylinder has radius 4 and height 8.',
        'Surface area = 2πr² + 2πrh = 2 × 16π + 2 × 4 × 8π.',
        '32 + 64 = 96.',
        'Answer: 96',
      ],
    },
    {
      q: 'A rectangle 2 by 2 is spun about the side of length 2, making a cylinder. Its total surface area is kπ square units. What is k?',
      a: '16',
      steps: [
        'The cylinder has radius 2 and height 2.',
        'Surface area = 2πr² + 2πrh = 2 × 4π + 2 × 2 × 2π.',
        '8 + 8 = 16.',
        'Answer: 16',
      ],
    },
    {
      q: 'A rectangle 9 by 4 is spun about the side of length 4, making a cylinder. Its total surface area is kπ square units. What is k?',
      a: '234',
      steps: [
        'The cylinder has radius 9 and height 4.',
        'Surface area = 2πr² + 2πrh = 2 × 81π + 2 × 9 × 4π.',
        '162 + 72 = 234.',
        'Answer: 234',
      ],
    },
    {
      q: 'A rectangle 4 by 11 is spun about the side of length 11, making a cylinder. Its total surface area is kπ square units. What is k?',
      a: '120',
      steps: [
        'The cylinder has radius 4 and height 11.',
        'Surface area = 2πr² + 2πrh = 2 × 16π + 2 × 4 × 11π.',
        '32 + 88 = 120.',
        'Answer: 120',
      ],
    },
    {
      q: 'A rectangle 6 by 9 is spun about the side of length 9, making a cylinder. Its total surface area is kπ square units. What is k?',
      a: '180',
      steps: [
        'The cylinder has radius 6 and height 9.',
        'Surface area = 2πr² + 2πrh = 2 × 36π + 2 × 6 × 9π.',
        '72 + 108 = 180.',
        'Answer: 180',
      ],
    },
    {
      q: 'A rectangle 3 by 3 is spun about the side of length 3, making a cylinder. Its total surface area is kπ square units. What is k?',
      a: '36',
      steps: [
        'The cylinder has radius 3 and height 3.',
        'Surface area = 2πr² + 2πrh = 2 × 9π + 2 × 3 × 3π.',
        '18 + 18 = 36.',
        'Answer: 36',
      ],
    },
    {
      q: "A right triangle with legs 5 and 12 is spun about the leg of length 12. The cone's total surface area is kπ square units. What is k?",
      a: '90',
      steps: [
        'The radius is 5 and the height is 12, so the slant height is √(5² + 12²) = 13.',
        'Surface area = πr² + πrl = 25π + 65π = 90π.',
        'Answer: 90',
      ],
    },
    {
      q: "A right triangle with legs 12 and 5 is spun about the leg of length 5. The cone's total surface area is kπ square units. What is k?",
      a: '300',
      steps: [
        'The radius is 12 and the height is 5, so the slant height is √(12² + 5²) = 13.',
        'Surface area = πr² + πrl = 144π + 156π = 300π.',
        'Answer: 300',
      ],
    },
    {
      q: "A right triangle with legs 21 and 20 is spun about the leg of length 20. The cone's total surface area is kπ square units. What is k?",
      a: '1050',
      steps: [
        'The radius is 21 and the height is 20, so the slant height is √(21² + 20²) = 29.',
        'Surface area = πr² + πrl = 441π + 609π = 1050π.',
        'Answer: 1050',
      ],
    },
    {
      q: "A right triangle with legs 60 and 11 is spun about the leg of length 11. The cone's total surface area is kπ square units. What is k?",
      a: '7260',
      steps: [
        'The radius is 60 and the height is 11, so the slant height is √(60² + 11²) = 61.',
        'Surface area = πr² + πrl = 3600π + 3660π = 7260π.',
        'Answer: 7260',
      ],
    },
    {
      q: "A right triangle with legs 9 and 40 is spun about the leg of length 40. The cone's total surface area is kπ square units. What is k?",
      a: '450',
      steps: [
        'The radius is 9 and the height is 40, so the slant height is √(9² + 40²) = 41.',
        'Surface area = πr² + πrl = 81π + 369π = 450π.',
        'Answer: 450',
      ],
    },
    {
      q: "A right triangle with legs 35 and 12 is spun about the leg of length 12. The cone's total surface area is kπ square units. What is k?",
      a: '2520',
      steps: [
        'The radius is 35 and the height is 12, so the slant height is √(35² + 12²) = 37.',
        'Surface area = πr² + πrl = 1225π + 1295π = 2520π.',
        'Answer: 2520',
      ],
    },
    {
      q: 'A rectangle 4 wide and 6 tall sits 7 units away from a vertical line and is rotated about it. The solid has a volume of kπ cubic units. What is k?',
      a: '432',
      steps: [
        'The rectangle does not touch the line, so the solid is a hollow tube: outer radius 11, inner radius 7.',
        'Volume = π(R² − r²)h = π(121 − 49) × 6.',
        '(72) × 6 = 432.',
        'Answer: 432',
      ],
    },
    {
      q: 'A rectangle 5 wide and 2 tall sits 7 units away from a vertical line and is rotated about it. The solid has a volume of kπ cubic units. What is k?',
      a: '190',
      steps: [
        'The rectangle does not touch the line, so the solid is a hollow tube: outer radius 12, inner radius 7.',
        'Volume = π(R² − r²)h = π(144 − 49) × 2.',
        '(95) × 2 = 190.',
        'Answer: 190',
      ],
    },
    {
      q: 'A rectangle 2 wide and 10 tall sits 1 units away from a vertical line and is rotated about it. The solid has a volume of kπ cubic units. What is k?',
      a: '80',
      steps: [
        'The rectangle does not touch the line, so the solid is a hollow tube: outer radius 3, inner radius 1.',
        'Volume = π(R² − r²)h = π(9 − 1) × 10.',
        '(8) × 10 = 80.',
        'Answer: 80',
      ],
    },
    {
      q: 'A rectangle 1 wide and 10 tall sits 7 units away from a vertical line and is rotated about it. The solid has a volume of kπ cubic units. What is k?',
      a: '150',
      steps: [
        'The rectangle does not touch the line, so the solid is a hollow tube: outer radius 8, inner radius 7.',
        'Volume = π(R² − r²)h = π(64 − 49) × 10.',
        '(15) × 10 = 150.',
        'Answer: 150',
      ],
    },
    {
      q: 'A rectangle 3 wide and 6 tall sits 5 units away from a vertical line and is rotated about it. The solid has a volume of kπ cubic units. What is k?',
      a: '234',
      steps: [
        'The rectangle does not touch the line, so the solid is a hollow tube: outer radius 8, inner radius 5.',
        'Volume = π(R² − r²)h = π(64 − 25) × 6.',
        '(39) × 6 = 234.',
        'Answer: 234',
      ],
    },
    {
      q: 'A rectangle 2 wide and 7 tall sits 4 units away from a vertical line and is rotated about it. The solid has a volume of kπ cubic units. What is k?',
      a: '140',
      steps: [
        'The rectangle does not touch the line, so the solid is a hollow tube: outer radius 6, inner radius 4.',
        'Volume = π(R² − r²)h = π(36 − 16) × 7.',
        '(20) × 7 = 140.',
        'Answer: 140',
      ],
    },
    {
      q: 'A right triangle with legs 3 and 4 is spun about the leg of length 3. The cone has a volume of kπ. What is k?',
      a: '16',
      steps: [
        'The leg it spins about is the height (3); the other leg is the radius (4).',
        'Volume = ⅓πr²h = ⅓ × 16 × 3 × π = 16π.',
        'Answer: 16',
      ],
    },
    {
      q: 'A right triangle with legs 7 and 6 is spun about the leg of length 7. The cone has a volume of kπ. What is k?',
      a: '84',
      steps: [
        'The leg it spins about is the height (7); the other leg is the radius (6).',
        'Volume = ⅓πr²h = ⅓ × 36 × 7 × π = 84π.',
        'Answer: 84',
      ],
    },
    {
      q: 'A right triangle with legs 6 and 2 is spun about the leg of length 6. The cone has a volume of kπ. What is k?',
      a: '8',
      steps: [
        'The leg it spins about is the height (6); the other leg is the radius (2).',
        'Volume = ⅓πr²h = ⅓ × 4 × 6 × π = 8π.',
        'Answer: 8',
      ],
    },
    {
      q: 'A right triangle with legs 4 and 6 is spun about the leg of length 4. The cone has a volume of kπ. What is k?',
      a: '48',
      steps: [
        'The leg it spins about is the height (4); the other leg is the radius (6).',
        'Volume = ⅓πr²h = ⅓ × 36 × 4 × π = 48π.',
        'Answer: 48',
      ],
    },
    {
      q: 'A right triangle with legs 6 and 5 is spun about the leg of length 6. The cone has a volume of kπ. What is k?',
      a: '50',
      steps: [
        'The leg it spins about is the height (6); the other leg is the radius (5).',
        'Volume = ⅓πr²h = ⅓ × 25 × 6 × π = 50π.',
        'Answer: 50',
      ],
    },
    {
      q: 'A quarter circle of radius 12 is rotated about one of its straight sides. The solid has a volume of kπ cubic units. What is k?',
      a: '1152',
      steps: [
        'A quarter circle spun about a straight side makes a hemisphere of radius 12.',
        'Volume = ½ × ⁴⁄₃πr³ = ⅔πr³ = ⅔ × 1728 × π = 1152π.',
        'Answer: 1152',
      ],
    },
    {
      q: 'A quarter circle of radius 6 is rotated about one of its straight sides. The solid has a volume of kπ cubic units. What is k?',
      a: '144',
      steps: [
        'A quarter circle spun about a straight side makes a hemisphere of radius 6.',
        'Volume = ½ × ⁴⁄₃πr³ = ⅔πr³ = ⅔ × 216 × π = 144π.',
        'Answer: 144',
      ],
    },
    {
      q: 'A quarter circle of radius 18 is rotated about one of its straight sides. The solid has a volume of kπ cubic units. What is k?',
      a: '3888',
      steps: [
        'A quarter circle spun about a straight side makes a hemisphere of radius 18.',
        'Volume = ½ × ⁴⁄₃πr³ = ⅔πr³ = ⅔ × 5832 × π = 3888π.',
        'Answer: 3888',
      ],
    },
    {
      q: 'A quarter circle of radius 15 is rotated about one of its straight sides. The solid has a volume of kπ cubic units. What is k?',
      a: '2250',
      steps: [
        'A quarter circle spun about a straight side makes a hemisphere of radius 15.',
        'Volume = ½ × ⁴⁄₃πr³ = ⅔πr³ = ⅔ × 3375 × π = 2250π.',
        'Answer: 2250',
      ],
    },
    {
      q: 'A quarter circle of radius 3 is rotated about one of its straight sides. The solid has a volume of kπ cubic units. What is k?',
      a: '18',
      steps: [
        'A quarter circle spun about a straight side makes a hemisphere of radius 3.',
        'Volume = ½ × ⁴⁄₃πr³ = ⅔πr³ = ⅔ × 27 × π = 18π.',
        'Answer: 18',
      ],
    },
  ],
  construct: [
    {
      q: 'What is the sum of the interior angles of a polygon with 8 sides, in degrees?',
      a: '1080',
      steps: [
        'The angle sum of a polygon with s sides is (s − 2) × 180°.',
        '(8 − 2) × 180 = 6 × 180 = 1080.',
        'Answer: 1080',
      ],
    },
    {
      q: 'What is the sum of the interior angles of a polygon with 3 sides, in degrees?',
      a: '180',
      steps: [
        'The angle sum of a polygon with s sides is (s − 2) × 180°.',
        '(3 − 2) × 180 = 1 × 180 = 180.',
        'Answer: 180',
      ],
    },
    {
      q: 'What is the sum of the interior angles of a polygon with 14 sides, in degrees?',
      a: '2160',
      steps: [
        'The angle sum of a polygon with s sides is (s − 2) × 180°.',
        '(14 − 2) × 180 = 12 × 180 = 2160.',
        'Answer: 2160',
      ],
    },
    {
      q: 'What is the sum of the interior angles of a polygon with 19 sides, in degrees?',
      a: '3060',
      steps: [
        'The angle sum of a polygon with s sides is (s − 2) × 180°.',
        '(19 − 2) × 180 = 17 × 180 = 3060.',
        'Answer: 3060',
      ],
    },
    {
      q: 'What is the sum of the interior angles of a polygon with 4 sides, in degrees?',
      a: '360',
      steps: [
        'The angle sum of a polygon with s sides is (s − 2) × 180°.',
        '(4 − 2) × 180 = 2 × 180 = 360.',
        'Answer: 360',
      ],
    },
    {
      q: 'What is the sum of the interior angles of a polygon with 12 sides, in degrees?',
      a: '1800',
      steps: [
        'The angle sum of a polygon with s sides is (s − 2) × 180°.',
        '(12 − 2) × 180 = 10 × 180 = 1800.',
        'Answer: 1800',
      ],
    },
    {
      q: 'An angle of 52° is bisected with a compass and straightedge, and one of the halves is then bisected again. What is the measure of the smallest angle, in degrees?',
      a: '13',
      steps: [
        'Bisecting splits the angle in two: 52 ÷ 2 = 26.',
        'Bisecting one half again: 26 ÷ 2 = 13.',
        'Answer: 13',
      ],
    },
    {
      q: 'An angle of 18° is bisected with a compass and straightedge. What is the measure of each half, in degrees?',
      a: '9',
      steps: ['A bisector splits an angle into two equal parts.', '18 ÷ 2 = 9.', 'Answer: 9'],
    },
    {
      q: 'An angle of 52° is bisected with a compass and straightedge. What is the measure of each half, in degrees?',
      a: '26',
      steps: ['A bisector splits an angle into two equal parts.', '52 ÷ 2 = 26.', 'Answer: 26'],
    },
    {
      q: 'An angle of 124° is bisected with a compass and straightedge, and one of the halves is then bisected again. What is the measure of the smallest angle, in degrees?',
      a: '31',
      steps: [
        'Bisecting splits the angle in two: 124 ÷ 2 = 62.',
        'Bisecting one half again: 62 ÷ 2 = 31.',
        'Answer: 31',
      ],
    },
    {
      q: 'An angle of 164° is bisected with a compass and straightedge, and one of the halves is then bisected again. What is the measure of the smallest angle, in degrees?',
      a: '41',
      steps: [
        'Bisecting splits the angle in two: 164 ÷ 2 = 82.',
        'Bisecting one half again: 82 ÷ 2 = 41.',
        'Answer: 41',
      ],
    },
    {
      q: 'An angle of 36° is bisected with a compass and straightedge, and one of the halves is then bisected again. What is the measure of the smallest angle, in degrees?',
      a: '9',
      steps: [
        'Bisecting splits the angle in two: 36 ÷ 2 = 18.',
        'Bisecting one half again: 18 ÷ 2 = 9.',
        'Answer: 9',
      ],
    },
    {
      q: 'To construct the perpendicular bisector of a segment 56 units long, arcs are drawn from both endpoints with the compass opened to 8 units. Will the two arcs cross? Answer 1 for yes and 0 for no.',
      a: '0',
      steps: [
        'The arcs only cross when the compass is opened to more than half the segment.',
        'Half of 56 is 28, and 8 is less than that, so the arcs do not cross.',
        'Answer: 0',
      ],
    },
    {
      q: 'To construct the perpendicular bisector of a segment 10 units long, arcs are drawn from both endpoints with the compass opened to 13 units. Will the two arcs cross? Answer 1 for yes and 0 for no.',
      a: '1',
      steps: [
        'The arcs only cross when the compass is opened to more than half the segment.',
        'Half of 10 is 5, and 13 is more than that, so the arcs do cross.',
        'Answer: 1',
      ],
    },
    {
      q: 'To construct the perpendicular bisector of a segment 38 units long, arcs are drawn from both endpoints with the compass opened to 9 units. Will the two arcs cross? Answer 1 for yes and 0 for no.',
      a: '0',
      steps: [
        'The arcs only cross when the compass is opened to more than half the segment.',
        'Half of 38 is 19, and 9 is less than that, so the arcs do not cross.',
        'Answer: 0',
      ],
    },
    {
      q: 'To construct the perpendicular bisector of a segment 10 units long, arcs are drawn from both endpoints with the compass opened to 40 units. Will the two arcs cross? Answer 1 for yes and 0 for no.',
      a: '1',
      steps: [
        'The arcs only cross when the compass is opened to more than half the segment.',
        'Half of 10 is 5, and 40 is more than that, so the arcs do cross.',
        'Answer: 1',
      ],
    },
    {
      q: 'What is the measure of each interior angle of a regular octagon, in degrees?',
      a: '135',
      steps: [
        'The angles add up to (8 − 2) × 180 = 1080°.',
        'A regular polygon has 8 equal angles: 1080 ÷ 8 = 135.',
        'Answer: 135',
      ],
    },
    {
      q: 'What is the measure of each interior angle of a regular decagon, in degrees?',
      a: '144',
      steps: [
        'The angles add up to (10 − 2) × 180 = 1440°.',
        'A regular polygon has 10 equal angles: 1440 ÷ 10 = 144.',
        'Answer: 144',
      ],
    },
    {
      q: 'What is the measure of each interior angle of a regular triangle, in degrees?',
      a: '60',
      steps: [
        'The angles add up to (3 − 2) × 180 = 180°.',
        'A regular polygon has 3 equal angles: 180 ÷ 3 = 60.',
        'Answer: 60',
      ],
    },
    {
      q: 'What is the measure of each interior angle of a regular nonagon, in degrees?',
      a: '140',
      steps: [
        'The angles add up to (9 − 2) × 180 = 1260°.',
        'A regular polygon has 9 equal angles: 1260 ÷ 9 = 140.',
        'Answer: 140',
      ],
    },
    {
      q: 'What is the measure of each interior angle of a regular 20-gon, in degrees?',
      a: '162',
      steps: [
        'The angles add up to (20 − 2) × 180 = 3240°.',
        'A regular polygon has 20 equal angles: 3240 ÷ 20 = 162.',
        'Answer: 162',
      ],
    },
    {
      q: 'What is the measure of each interior angle of a regular square, in degrees?',
      a: '90',
      steps: [
        'The angles add up to (4 − 2) × 180 = 360°.',
        'A regular polygon has 4 equal angles: 360 ÷ 4 = 90.',
        'Answer: 90',
      ],
    },
    {
      q: 'The interior angles of a polygon add up to 180°. How many sides does it have?',
      a: '3',
      steps: [
        '(s − 2) × 180 = the angle sum, so divide by 180 and add 2.',
        '180 ÷ 180 = 1, and 1 + 2 = 3.',
        'Answer: 3',
      ],
    },
    {
      q: 'The interior angles of a polygon add up to 2700°. How many sides does it have?',
      a: '17',
      steps: [
        '(s − 2) × 180 = the angle sum, so divide by 180 and add 2.',
        '2700 ÷ 180 = 15, and 15 + 2 = 17.',
        'Answer: 17',
      ],
    },
    {
      q: 'The interior angles of a polygon add up to 2160°. How many sides does it have?',
      a: '14',
      steps: [
        '(s − 2) × 180 = the angle sum, so divide by 180 and add 2.',
        '2160 ÷ 180 = 12, and 12 + 2 = 14.',
        'Answer: 14',
      ],
    },
    {
      q: 'The interior angles of a polygon add up to 360°. How many sides does it have?',
      a: '4',
      steps: [
        '(s − 2) × 180 = the angle sum, so divide by 180 and add 2.',
        '360 ÷ 180 = 2, and 2 + 2 = 4.',
        'Answer: 4',
      ],
    },
    {
      q: 'The interior angles of a polygon add up to 2520°. How many sides does it have?',
      a: '16',
      steps: [
        '(s − 2) × 180 = the angle sum, so divide by 180 and add 2.',
        '2520 ÷ 180 = 14, and 14 + 2 = 16.',
        'Answer: 16',
      ],
    },
    {
      q: 'The interior angles of a polygon add up to 2880°. How many sides does it have?',
      a: '18',
      steps: [
        '(s − 2) × 180 = the angle sum, so divide by 180 and add 2.',
        '2880 ÷ 180 = 16, and 16 + 2 = 18.',
        'Answer: 18',
      ],
    },
    {
      q: 'What is the measure of each exterior angle of a regular polygon with 10 sides, in degrees?',
      a: '36',
      steps: ['The exterior angles of any polygon add up to 360°.', '360 ÷ 10 = 36.', 'Answer: 36'],
    },
    {
      q: 'What is the measure of each exterior angle of a regular polygon with 4 sides, in degrees?',
      a: '90',
      steps: ['The exterior angles of any polygon add up to 360°.', '360 ÷ 4 = 90.', 'Answer: 90'],
    },
    {
      q: 'What is the measure of each exterior angle of a regular polygon with 12 sides, in degrees?',
      a: '30',
      steps: ['The exterior angles of any polygon add up to 360°.', '360 ÷ 12 = 30.', 'Answer: 30'],
    },
    {
      q: 'What is the measure of each exterior angle of a regular polygon with 3 sides, in degrees?',
      a: '120',
      steps: [
        'The exterior angles of any polygon add up to 360°.',
        '360 ÷ 3 = 120.',
        'Answer: 120',
      ],
    },
    {
      q: 'What is the measure of each exterior angle of a regular polygon with 8 sides, in degrees?',
      a: '45',
      steps: ['The exterior angles of any polygon add up to 360°.', '360 ÷ 8 = 45.', 'Answer: 45'],
    },
    {
      q: 'What is the measure of each exterior angle of a regular polygon with 9 sides, in degrees?',
      a: '40',
      steps: ['The exterior angles of any polygon add up to 360°.', '360 ÷ 9 = 40.', 'Answer: 40'],
    },
    {
      q: 'Which statement can be shown false by a counterexample? Statement 1: Every triangle with two equal sides has three equal sides. Statement 2: The angle sum of a quadrilateral is 360°. Answer 1 or 2.',
      a: '1',
      steps: [
        'A counterexample is a single case that makes a claim false, so look for the claim that is not always true.',
        'Every triangle with two equal sides has three equal sides. is false because a triangle with sides 5, 5 and 8 does not.',
        'The angle sum of a quadrilateral is 360°. is always true, so it has no counterexample.',
        'Answer: 1',
      ],
    },
    {
      q: 'Which statement can be shown false by a counterexample? Statement 1: Every square is a rectangle. Statement 2: If a quadrilateral has four equal sides, it is a square. Answer 1 or 2.',
      a: '2',
      steps: [
        'A counterexample is a single case that makes a claim false, so look for the claim that is not always true.',
        'If a quadrilateral has four equal sides, it is a square. is false because a rhombus with 60° angles has four equal sides.',
        'Every square is a rectangle. is always true, so it has no counterexample.',
        'Answer: 2',
      ],
    },
    {
      q: 'Which statement can be shown false by a counterexample? Statement 1: Every parallelogram has perpendicular diagonals. Statement 2: The angle sum of a quadrilateral is 360°. Answer 1 or 2.',
      a: '1',
      steps: [
        'A counterexample is a single case that makes a claim false, so look for the claim that is not always true.',
        'Every parallelogram has perpendicular diagonals. is false because a 3 by 7 rectangle is a parallelogram whose diagonals are not perpendicular.',
        'The angle sum of a quadrilateral is 360°. is always true, so it has no counterexample.',
        'Answer: 1',
      ],
    },
    {
      q: 'Which statement can be shown false by a counterexample? Statement 1: The angle sum of a quadrilateral is 360°. Statement 2: Every triangle with two equal sides has three equal sides. Answer 1 or 2.',
      a: '2',
      steps: [
        'A counterexample is a single case that makes a claim false, so look for the claim that is not always true.',
        'Every triangle with two equal sides has three equal sides. is false because a triangle with sides 5, 5 and 8 does not.',
        'The angle sum of a quadrilateral is 360°. is always true, so it has no counterexample.',
        'Answer: 2',
      ],
    },
    {
      q: 'Which statement can be shown false by a counterexample? Statement 1: The diagonals of a rectangle are equal. Statement 2: Every trapezoid is isosceles. Answer 1 or 2.',
      a: '2',
      steps: [
        'A counterexample is a single case that makes a claim false, so look for the claim that is not always true.',
        'Every trapezoid is isosceles. is false because a trapezoid with legs 3 and 5 is not isosceles.',
        'The diagonals of a rectangle are equal. is always true, so it has no counterexample.',
        'Answer: 2',
      ],
    },
    {
      q: 'Which statement can be shown false by a counterexample? Statement 1: If two angles are supplementary, both are acute. Statement 2: Vertical angles are congruent. Answer 1 or 2.',
      a: '1',
      steps: [
        'A counterexample is a single case that makes a claim false, so look for the claim that is not always true.',
        'If two angles are supplementary, both are acute. is false because 120° and 60° are supplementary and 120° is obtuse.',
        'Vertical angles are congruent. is always true, so it has no counterexample.',
        'Answer: 1',
      ],
    },
    {
      q: 'A student claims: “Vertical angles are congruent.” Another student answers that two crossing lines always make equal vertical angles. Is that a counterexample? Answer 1 for yes and 0 for no.',
      a: '0',
      steps: [
        'A counterexample must be a case where the claim is true to start with but its conclusion fails.',
        'The claim is always true, so no case can break it: this is not a counterexample.',
        'Answer: 0',
      ],
    },
    {
      q: 'A student claims: “If a quadrilateral has four equal sides, it is a square.” Another student answers that a rhombus with 60° angles has four equal sides. Is that a counterexample? Answer 1 for yes and 0 for no.',
      a: '1',
      steps: [
        'A counterexample must be a case where the claim is true to start with but its conclusion fails.',
        'The case fits the claim and breaks it, so it is a counterexample.',
        'Answer: 1',
      ],
    },
    {
      q: 'A student claims: “Every rectangle is a square.” Another student answers that a rectangle 2 by 5 is not a square. Is that a counterexample? Answer 1 for yes and 0 for no.',
      a: '1',
      steps: [
        'A counterexample must be a case where the claim is true to start with but its conclusion fails.',
        'The case fits the claim and breaks it, so it is a counterexample.',
        'Answer: 1',
      ],
    },
    {
      q: 'A student claims: “Every triangle with two equal sides has three equal sides.” Another student answers that a triangle with sides 5, 5 and 8 does not. Is that a counterexample? Answer 1 for yes and 0 for no.',
      a: '1',
      steps: [
        'A counterexample must be a case where the claim is true to start with but its conclusion fails.',
        'The case fits the claim and breaks it, so it is a counterexample.',
        'Answer: 1',
      ],
    },
    {
      q: 'A student claims: “The angle sum of a quadrilateral is 360°.” Another student answers that every quadrilateral has an angle sum of 360°. Is that a counterexample? Answer 1 for yes and 0 for no.',
      a: '0',
      steps: [
        'A counterexample must be a case where the claim is true to start with but its conclusion fails.',
        'The claim is always true, so no case can break it: this is not a counterexample.',
        'Answer: 0',
      ],
    },
    {
      q: 'Each interior angle of a regular polygon measures 108°. How many sides does it have?',
      a: '5',
      steps: [
        'Each exterior angle is 180 − 108 = 72°.',
        'The exterior angles add to 360°, so there are 360 ÷ 72 = 5 sides.',
        'Answer: 5',
      ],
    },
    {
      q: 'Each interior angle of a regular polygon measures 156°. How many sides does it have?',
      a: '15',
      steps: [
        'Each exterior angle is 180 − 156 = 24°.',
        'The exterior angles add to 360°, so there are 360 ÷ 24 = 15 sides.',
        'Answer: 15',
      ],
    },
    {
      q: 'Each interior angle of a regular polygon measures 150°. How many sides does it have?',
      a: '12',
      steps: [
        'Each exterior angle is 180 − 150 = 30°.',
        'The exterior angles add to 360°, so there are 360 ÷ 30 = 12 sides.',
        'Answer: 12',
      ],
    },
    {
      q: 'Each interior angle of a regular polygon measures 144°. How many sides does it have?',
      a: '10',
      steps: [
        'Each exterior angle is 180 − 144 = 36°.',
        'The exterior angles add to 360°, so there are 360 ÷ 36 = 10 sides.',
        'Answer: 10',
      ],
    },
    {
      q: 'Each interior angle of a regular polygon measures 140°. How many sides does it have?',
      a: '9',
      steps: [
        'Each exterior angle is 180 − 140 = 40°.',
        'The exterior angles add to 360°, so there are 360 ÷ 40 = 9 sides.',
        'Answer: 9',
      ],
    },
  ],
  final: [
    {
      q: 'A tabletop is a trapezoid with parallel sides of 20 m and 11 m and a height of 2 m. What is its area, in square meters?',
      a: '31',
      steps: [
        'Area of a trapezoid = ½ × height × (base 1 + base 2).',
        '½ × 2 × (20 + 11) = ½ × 2 × 31 = 31.',
        'Answer: 31',
      ],
    },
    {
      q: 'A triangle has a base of 19 cm and a height of 10 cm. What is its area, in square centimeters?',
      a: '95',
      steps: ['Area of a triangle = ½ × base × height.', '½ × 19 × 10 = 95.', 'Answer: 95'],
    },
    {
      q: 'Rectangle A is 15 by 12. Rectangle B is similar to rectangle A and its longer matching side is 90. What is the length of the other side of rectangle B?',
      a: '72',
      steps: [
        'Matching sides are in the same ratio: 15/12 = 90/w.',
        'Cross multiply: 15w = 12 × 90 = 1080.',
        'w = 1080 ÷ 15 = 72.',
        'Answer: 72',
      ],
    },
    {
      q: 'A figure with a side of 29 is dilated by a scale factor of 7. How long is the matching side of the image?',
      a: '203',
      steps: [
        'A dilation multiplies every length by the scale factor.',
        '29 × 7 = 203.',
        'Answer: 203',
      ],
    },
    {
      q: 'A circle has the equation (x + 7)² + (y + 6)² = 64. What is the x-coordinate of its centre?',
      a: '-7',
      steps: [
        'In (x − h)² + (y − k)² = r² the centre is (h, k), so take the opposite of the number inside each bracket.',
        'The centre is (−7, −6), so the x-coordinate is −7.',
        'Answer: −7',
      ],
    },
    {
      q: 'What is the distance between (8, −1) and (20, 15)?',
      a: '20',
      steps: [
        'Δx = 12 and Δy = 16.',
        'Distance = √(12² + 16²) = √(144 + 256) = √400 = 20.',
        'Answer: 20',
      ],
    },
    {
      q: 'In a circle, a diameter is perpendicular to a chord that is 18 units long. How long is each half of the chord?',
      a: '9',
      steps: ['A diameter perpendicular to a chord bisects the chord.', '18 ÷ 2 = 9.', 'Answer: 9'],
    },
    {
      q: 'An inscribed angle of a circle intercepts an arc of 100°. What is the measure of the inscribed angle, in degrees?',
      a: '50',
      steps: ['An inscribed angle is half the arc it intercepts.', '100 ÷ 2 = 50.', 'Answer: 50'],
      fig: {
        kind: 'circle',
        p: {
          O: [0, 0],
          A: [-0.7660444431189781, -0.6427876096865393],
          B: [0.7660444431189778, -0.6427876096865396],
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
        t: [[0, 1.35, 'arc 100°']],
      },
    },
    {
      q: 'A rectangle 4 wide and 4 tall is rotated about its height. The solid has a volume of kπ cubic units. What is k?',
      a: '64',
      steps: [
        'Spinning a rectangle about one side makes a cylinder with radius 4 and height 4.',
        'Volume = πr²h = π × 16 × 4 = 64π.',
        'Answer: 64',
      ],
    },
    {
      q: 'An angle of 148° is bisected with a compass and straightedge, and one of the halves is then bisected again. What is the measure of the smallest angle, in degrees?',
      a: '37',
      steps: [
        'Bisecting splits the angle in two: 148 ÷ 2 = 74.',
        'Bisecting one half again: 74 ÷ 2 = 37.',
        'Answer: 37',
      ],
    },
    {
      q: 'The two bases of a trapezoid measure 14 ft and 44 ft. How long is the midsegment, in feet?',
      a: '29',
      steps: [
        'The midsegment joins the midpoints of the two legs, so it is half the sum of the bases.',
        '(14 + 44) ÷ 2 = 58 ÷ 2 = 29.',
        'Answer: 29',
      ],
    },
    {
      q: 'A regular nonagon has sides of 6 and an apothem of 12. What is its area?',
      a: '324',
      steps: [
        'Perimeter = 9 × 6 = 54.',
        'Area of a regular polygon = ½ × apothem × perimeter.',
        '½ × 12 × 54 = 324.',
        'Answer: 324',
      ],
    },
    {
      q: 'Rectangle A is 15 by 6. Rectangle B is similar to rectangle A and its longer matching side is 60. What is the length of the other side of rectangle B?',
      a: '24',
      steps: [
        'Matching sides are in the same ratio: 15/6 = 60/w.',
        'Cross multiply: 15w = 6 × 60 = 360.',
        'w = 360 ÷ 15 = 24.',
        'Answer: 24',
      ],
    },
    {
      q: 'A figure with a side of 16 is dilated by a scale factor of 5. How long is the matching side of the image?',
      a: '80',
      steps: [
        'A dilation multiplies every length by the scale factor.',
        '16 × 5 = 80.',
        'Answer: 80',
      ],
    },
    {
      q: 'A circle has the equation (x + 4)² + (y − 5)² = 121. What is the x-coordinate of its centre?',
      a: '-4',
      steps: [
        'In (x − h)² + (y − k)² = r² the centre is (h, k), so take the opposite of the number inside each bracket.',
        'The centre is (−4, 5), so the x-coordinate is −4.',
        'Answer: −4',
      ],
    },
    {
      q: 'A trapezoid has vertices at (0, 0), (11, 0), (7, 4) and (4, 4). How long is its midsegment?',
      a: '7',
      steps: [
        'The bases are the two horizontal sides: the bottom is 11 units and the top is 3 units.',
        'The midsegment is half their sum: (11 + 3) ÷ 2 = 7.',
        'Answer: 7',
      ],
      fig: {
        kind: 'grid',
        x: [-1, 12],
        y: [-1, 5],
        pts: [
          {
            at: [0, 0],
          },
          {
            at: [11, 0],
          },
          {
            at: [7, 4],
          },
          {
            at: [4, 4],
          },
        ],
        shapes: [
          {
            pts: [
              [0, 0],
              [11, 0],
              [7, 4],
              [4, 4],
            ],
          },
        ],
      },
    },
    {
      q: 'The front of a shed is a rectangle 5 feet wide and 12 feet tall with a triangular roof of height 8 feet on top. What is the total area, in square feet?',
      a: '80',
      steps: [
        'Rectangle: 5 × 12 = 60.',
        'Triangle: ½ × 5 × 8 = 20.',
        'Total = 60 + 20 = 80.',
        'Answer: 80',
      ],
    },
    {
      q: 'Two similar triangles have matching sides of 7 and 28. The smaller triangle has an area of 98. What is the area of the larger triangle?',
      a: '1568',
      steps: [
        'The scale factor is 28 ÷ 7 = 4.',
        'Areas are multiplied by the square of the scale factor: 4² = 16.',
        '98 × 16 = 1568.',
        'Answer: 1568',
      ],
    },
    {
      q: 'A solid with a volume of 10 is dilated and the image has a volume of 1250. What is the scale factor?',
      a: '5',
      steps: [
        'The volumes are in the ratio 1250 ÷ 10 = 125.',
        'That ratio is k³, so k is the cube root of 125, which is 5.',
        'Answer: 5',
      ],
    },
    {
      q: 'The endpoints of a diameter of a circle are (−1, 1) and (15, 13). What is the x-coordinate of the centre?',
      a: '7',
      steps: [
        'The centre is the midpoint of a diameter, so average the coordinates.',
        '(−1 + 15) ÷ 2 = 14 ÷ 2 = 7.',
        'Answer: 7',
      ],
    },
    {
      q: 'A segment has one endpoint at (−4, −11) and midpoint (−1, −5). What is the x-coordinate of the other endpoint?',
      a: '2',
      steps: [
        'From the endpoint to the midpoint is half the way, so take the same step again.',
        'The step in x is −1 − (−4) = 3, so the other endpoint is −1 + 3 = 2.',
        'Answer: 2',
      ],
    },
    {
      q: 'Two chords of the same circle are congruent. One measures 40 and the other measures (2x + 20). What is the value of x?',
      a: '10',
      steps: [
        'Congruent chords have equal lengths, so set the two expressions equal.',
        '2x + 20 = 40, so 2x = 20 and x = 10.',
        'Answer: 10',
      ],
    },
    {
      q: 'Angles ∠ADB and ∠ACB are both inscribed in a circle and both intercept arc AB. ∠ADB measures 49°. What is the measure of ∠ACB, in degrees?',
      a: '49',
      steps: [
        'Inscribed angles that intercept the same arc are equal: each is half that arc.',
        'So ∠ACB = 49°.',
        'Answer: 49',
      ],
    },
    {
      q: "A right triangle with legs 7 and 24 is spun about the leg of length 24. The cone's total surface area is kπ square units. What is k?",
      a: '224',
      steps: [
        'The radius is 7 and the height is 24, so the slant height is √(7² + 24²) = 25.',
        'Surface area = πr² + πrl = 49π + 175π = 224π.',
        'Answer: 224',
      ],
    },
    {
      q: 'The interior angles of a polygon add up to 3060°. How many sides does it have?',
      a: '19',
      steps: [
        '(s − 2) × 180 = the angle sum, so divide by 180 and add 2.',
        '3060 ÷ 180 = 17, and 17 + 2 = 19.',
        'Answer: 19',
      ],
    },
    {
      q: 'An isosceles trapezoid has bases of 2 and 42 and a height of 21. What is its perimeter?',
      a: '102',
      steps: [
        'Each end sticks out by (42 − 2) ÷ 2 = 20.',
        'A leg is the hypotenuse of a right triangle with legs 20 and 21: 20² + 21² = 841, so the leg is 29.',
        'Perimeter = 2 + 42 + 2 × 29 = 102.',
        'Answer: 102',
      ],
    },
    {
      q: 'A regular octagon with sides of 7 has an area of 336. What is its apothem?',
      a: '12',
      steps: [
        'Perimeter = 8 × 7 = 56.',
        'Area = ½ × apothem × perimeter, so apothem = 2 × area ÷ perimeter.',
        '2 × 336 = 672, and 672 ÷ 56 = 12.',
        'Answer: 12',
      ],
    },
    {
      q: 'Two similar triangles have matching sides of 3 and 12. The smaller triangle has an area of 45. What is the area of the larger triangle?',
      a: '720',
      steps: [
        'The scale factor is 12 ÷ 3 = 4.',
        'Areas are multiplied by the square of the scale factor: 4² = 16.',
        '45 × 16 = 720.',
        'Answer: 720',
      ],
    },
    {
      q: 'A cylinder has a surface area of 18 square units. Every length is multiplied by 2. What is the surface area of the new cylinder, in square units?',
      a: '72',
      steps: [
        'A surface area is an area, so it is multiplied by k², not by k.',
        '2² = 4, so the surface area is 18 × 4 = 72.',
        'Answer: 72',
      ],
    },
    {
      q: 'The endpoints of a diameter of a circle are (−15, 4) and (−1, 8). What is the x-coordinate of the centre?',
      a: '-8',
      steps: [
        'The centre is the midpoint of a diameter, so average the coordinates.',
        '(−15 + −1) ÷ 2 = −16 ÷ 2 = −8.',
        'Answer: −8',
      ],
    },
    {
      q: 'An isosceles trapezoid has bases of 15 and 29 and legs of 25. What is its height?',
      a: '24',
      steps: [
        'Each end sticks out by (29 − 15) ÷ 2 = 7.',
        'The leg is the hypotenuse of a right triangle with one leg 7: 7² + height² = 25².',
        'height² = 625 − 49 = 576, so the height is 24.',
        'Answer: 24',
      ],
    },
    {
      q: 'A triangle has a base of (x + 7) and a height of 4. Its area is 32. What is the value of x?',
      a: '9',
      steps: [
        'Area = ½ × base × height, so base = 2 × area ÷ height.',
        '2 × 32 ÷ 4 = 16, so x + 7 = 16.',
        '1x = 9, so x = 9.',
        'Answer: 9',
      ],
    },
    {
      q: 'Two similar pentagons have matching sides of 6 and 18. The perimeter of the smaller one is 19. What is the perimeter of the larger one?',
      a: '57',
      steps: [
        'The scale factor is 18 ÷ 6 = 3.',
        'A perimeter is a length, so it is multiplied by the scale factor, not its square.',
        '19 × 3 = 57.',
        'Answer: 57',
      ],
    },
    {
      q: 'Two similar solids have surface areas in the ratio 1 to 25. The smaller solid has a volume of 2. What is the volume of the larger one?',
      a: '250',
      steps: [
        'Surface areas are in the ratio k², so k² = 25 and k = 5.',
        'Volumes are in the ratio k³ = 125.',
        '2 × 125 = 250.',
        'Answer: 250',
      ],
    },
    {
      q: 'A circle has the equation x² + (y − 1)² = 400. Is the point (12, 19) on the circle? Answer 1 for yes and 0 for no.',
      a: '0',
      steps: [
        'Put the point in the left side: (12 − (0))² + (19 − (1))² = 12² + 18² = 468.',
        'The right side is 400, so the point is not on the circle.',
        'Answer: 0',
      ],
    },
    {
      q: 'Two sides of a triangle meet at a vertex. One has slope 3/5 and the other has slope −5/4. Is the angle at that vertex a right angle? Answer 1 for yes and 0 for no.',
      a: '0',
      steps: [
        'Two lines are perpendicular when their slopes multiply to −1 (they are negative reciprocals).',
        'The product of the slopes is not −1, so the angle is not a right angle.',
        'Answer: 0',
      ],
    },
    {
      q: 'A diameter of a circle is perpendicular to chord AB and meets it at M. AM = (3x + 6) and MB = 21. What is the value of x?',
      a: '5',
      steps: [
        'The diameter bisects the chord, so the two halves are equal.',
        '3x + 6 = 21, so 3x = 15 and x = 5.',
        'Answer: 5',
      ],
    },
    {
      q: 'An inscribed angle measures (4x + 2)° and the arc it intercepts measures 132°. What is the value of x?',
      a: '16',
      steps: [
        'The inscribed angle is half the arc.',
        '4x + 2 = 132 ÷ 2 = 66, so 4x = 64 and x = 16.',
        'Answer: 16',
      ],
    },
    {
      q: 'A rectangle 5 wide and 10 tall sits 2 units away from a vertical line and is rotated about it. The solid has a volume of kπ cubic units. What is k?',
      a: '450',
      steps: [
        'The rectangle does not touch the line, so the solid is a hollow tube: outer radius 7, inner radius 2.',
        'Volume = π(R² − r²)h = π(49 − 4) × 10.',
        '(45) × 10 = 450.',
        'Answer: 450',
      ],
    },
    {
      q: 'Which statement can be shown false by a counterexample? Statement 1: If a quadrilateral has four equal sides, it is a square. Statement 2: Vertical angles are congruent. Answer 1 or 2.',
      a: '1',
      steps: [
        'A counterexample is a single case that makes a claim false, so look for the claim that is not always true.',
        'If a quadrilateral has four equal sides, it is a square. is false because a rhombus with 60° angles has four equal sides.',
        'Vertical angles are congruent. is always true, so it has no counterexample.',
        'Answer: 1',
      ],
    },
    {
      q: 'The bases of a trapezoid are (x + 10) and (x + 8), and its midsegment is 13. What is the value of x?',
      a: '4',
      steps: [
        'Twice the midsegment is the sum of the bases.',
        '(x + 10) + (x + 8) = 2x + 18, and 2 × 13 = 26.',
        '2x + 18 = 26, so 2x = 8 and x = 4.',
        'Answer: 4',
      ],
    },
    {
      q: 'A regular hexagon has an area of 72 and an apothem of 6. How long is each side?',
      a: '4',
      steps: [
        'Area = ½ × apothem × perimeter, so perimeter = 2 × area ÷ apothem.',
        '2 × 72 ÷ 6 = 144 ÷ 6 = 24.',
        'A regular hexagon has 6 equal sides: 24 ÷ 6 = 4.',
        'Answer: 4',
      ],
    },
    {
      q: 'On a map, 9 cm stands for 11 meters. A path measures 108 cm on the map. How long is the path, in meters?',
      a: '132',
      steps: [
        'The ratio is the same: 9 cm/11 m = 108 cm/L.',
        '9L = 11 × 108 = 1188.',
        'L = 1188 ÷ 9 = 132.',
        'Answer: 132',
      ],
    },
    {
      q: 'A segment 6 units long is dilated by a scale factor of 1/3. How long is the image?',
      a: '2',
      steps: [
        'A scale factor between 0 and 1 makes the figure smaller.',
        '6 × 1/3 = 6 ÷ 3 = 2.',
        'Answer: 2',
      ],
    },
    {
      q: 'A circle has the equation x² + y² + 10y = 39. What is the x-coordinate of its centre?',
      a: '0',
      steps: [
        'Complete the square in x and in y: half of each coefficient, squared, is added to both sides.',
        'Half of 0 is 0 and half of 10 is 5, so the equation becomes x² + (y + 5)² = 64.',
        'The centre is (0, −5) and the radius is 8.',
        'Answer: 0',
      ],
    },
    {
      q: 'Starting at (2, −3) you walk 20 units to the right and then straight up. You stop 25 units from where you started. How far up did you walk?',
      a: '15',
      steps: [
        'The walk makes a right triangle with legs 20 and the distance up, and a hypotenuse of 25.',
        '20² + up² = 25², so up² = 625 − 400 = 225.',
        'up = √225 = 15.',
        'Answer: 15',
      ],
    },
    {
      q: 'A diameter of a circle is perpendicular to chord AB and meets it at M. AM = (4x + 6) and MB = 34. What is the value of x?',
      a: '7',
      steps: [
        'The diameter bisects the chord, so the two halves are equal.',
        '4x + 6 = 34, so 4x = 28 and x = 7.',
        'Answer: 7',
      ],
    },
    {
      q: 'An inscribed angle measures (3x + 20)° and the arc it intercepts measures 124°. What is the value of x?',
      a: '14',
      steps: [
        'The inscribed angle is half the arc.',
        '3x + 20 = 124 ÷ 2 = 62, so 3x = 42 and x = 14.',
        'Answer: 14',
      ],
    },
    {
      q: 'A rectangle 5 wide and 10 tall sits 4 units away from a vertical line and is rotated about it. The solid has a volume of kπ cubic units. What is k?',
      a: '650',
      steps: [
        'The rectangle does not touch the line, so the solid is a hollow tube: outer radius 9, inner radius 4.',
        'Volume = π(R² − r²)h = π(81 − 16) × 10.',
        '(65) × 10 = 650.',
        'Answer: 650',
      ],
    },
    {
      q: 'Which statement can be shown false by a counterexample? Statement 1: Every trapezoid is isosceles. Statement 2: Every square is a rectangle. Answer 1 or 2.',
      a: '1',
      steps: [
        'A counterexample is a single case that makes a claim false, so look for the claim that is not always true.',
        'Every trapezoid is isosceles. is false because a trapezoid with legs 3 and 5 is not isosceles.',
        'Every square is a rectangle. is always true, so it has no counterexample.',
        'Answer: 1',
      ],
    },
  ],
};
