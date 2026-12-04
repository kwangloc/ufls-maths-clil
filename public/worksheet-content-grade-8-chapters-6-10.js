// Grade 8 interactive worksheets, Chapters VI-X. See worksheet-content-grade-8.js
// for how the rows are written.
(() => {
  const GRID = { background: "grid" };
  const sets = (window.WORKSHEET_SETS_GRADE_8 = window.WORKSHEET_SETS_GRADE_8 || {});
  const add = (id, title, rows) => {
    sets[id] = {
      title,
      questions: rows.map(([number, prompt, answer, drawing]) => ({
        number,
        ...(Array.isArray(prompt) ? { prompt: prompt[0], promptAfter: prompt[1] } : { prompt }),
        answer,
        ...(drawing ? { drawing } : {}),
      })),
    };
  };

  // ── Chapter VI ────────────────────────────────────────────────────────────
  add("lesson-21", "Lesson 21: Algebraic Fractions", [
    ["6.1", `Write the fraction whose numerator and denominator are:
a) 3x − 2 and x + 4;
b) x² − 2x and −3;
c) 5 and 3x + 2.`, `a) (3x − 2)/(x + 4).
b) (x² − 2x)/(−3).
c) 5/(3x + 2).`],
    ["6.2", `Write the condition for each fraction below to be defined:
a) (3x + 2)/(x² − 4);
b) (x³ + 2)/(x² + x + 1);
c) (3x² + 2)/(2x − 1).`,
      `a) x² − 4 ≠ 0, that is, x ≠ 2 and x ≠ −2.
b) x² + x + 1 = (x + 1/2)² + 3/4 > 0, so the fraction is defined for every x.
c) 2x − 1 ≠ 0, that is, x ≠ 1/2.`],
    ["6.3", `Write the fraction with numerator 3x² − 2 and denominator 3x + 1. Write the condition for this fraction to be defined. Find the value of the fraction at x = −2.`,
      `(3x² − 2)/(3x + 1), defined when x ≠ −1/3.
At x = −2: (12 − 2)/(−6 + 1) = −2.`],
    ["6.4", `Explain why the two fractions (x² − 2x − 3)/(x + 1) and (x² − 4x + 3)/(x − 1) are equal.`,
      `(x² − 2x − 3)(x − 1) = (x + 1)(x − 3)(x − 1) and (x² − 4x + 3)(x + 1) = (x − 1)(x − 3)(x + 1).
The two products are equal, so the two fractions are equal.`],
    ["6.5", `Find the set of integers x such that P(x) = 3/(x − 1) is an integer.`,
      `x − 1 must be a divisor of 3: x − 1 ∈ {−3; −1; 1; 3}, so x ∈ {−2; 0; 2; 4}.`],
  ]);

  add("lesson-22", "Lesson 22: The Basic Property of Algebraic Fractions", [
    ["6.6", `Use the basic property of fractions to prove that (x⁴ − 16)/(x − 2) = x³ + 2x² + 4x + 8.`,
      `x⁴ − 16 = (x − 2)(x + 2)(x² + 4) = (x − 2)(x³ + 2x² + 4x + 8).
Dividing the numerator and the denominator by x − 2 gives x³ + 2x² + 4x + 8.`],
    ["6.7", `Use the basic property of fractions and the sign-change rule to write the fraction (18x²y³)/(3xy⁶) as a fraction with denominator −y³, then find the polynomial B in the equality (18x²y³)/(3xy⁶) = B/(−y³).`,
      `(18x²y³)/(3xy⁶) = (6x)/(y³) = (−6x)/(−y³), so B = −6x.`],
    ["6.8", `Simplify the fraction (x − x²)/(3x² − 3), then find the polynomial A in the equality (x − x²)/(3x² − 3) = x/A.`,
      `(x − x²)/(3x² − 3) = (−x(x − 1))/(3(x − 1)(x + 1)) = (−x)/(3(x + 1)) = x/(−3x − 3), so A = −3x − 3.`],
    ["6.9", `Simplify the fraction (3x + 3xy + y + y²)/(y³ + 3y² + 3y + 1).`,
      `((y + 1)(3x + y))/((y + 1)³) = (3x + y)/((y + 1)²).`],
    ["6.10", `Simplify, then find the value of each fraction:
a) P = ((3x² + 3x)(3 − x)²)/((x³ − 9x)(x + 1)) at x = 1.5;
b) Q = (x³ − x²y + xy²)/(x³ + y³) at x = −4; y = 12.`,
      `a) P = (3(x − 3))/(x + 3). At x = 1.5: P = (3 · (−1.5))/(4.5) = −1.
b) Q = x/(x + y). At x = −4; y = 12: Q = (−4)/8 = −1/2.`],
    ["6.11", `Rewrite the fractions below with a common denominator:
a) 15/(10x²y) and 8/(15xy⁴);
b) (3x − 3)/(2x(x + 2)) and (x − 2)/(5x(x + 2)).`,
      `a) Common denominator 30x²y⁴: (45y³)/(30x²y⁴) and (16x)/(30x²y⁴).
b) Common denominator 10x(x + 2): (15x − 15)/(10x(x + 2)) and (2x − 4)/(10x(x + 2)).`],
    ["6.12", `Find the common denominator of the three fractions 1/(x² + x); x/(1 + x³) and (−1)/(x² − x + 1). Rewrite the three fractions with this common denominator.`,
      `Common denominator x(x + 1)(x² − x + 1) = x(x³ + 1):
(x² − x + 1)/(x(x³ + 1)); (x²)/(x(x³ + 1)) and (−x² − x)/(x(x³ + 1)).`],
    ["6.13", `Rewrite the fractions below with a common denominator:
a) 1/(xy²); 1/(yz²) and 1/(zx²);
b) 1/(2 − x); 1/(x + 2) and 1/(x² + 4).`,
      `a) Common denominator x²y²z²: (xz²)/(x²y²z²); (x²y)/(x²y²z²) and (y²z)/(x²y²z²).
b) Common denominator (x − 2)(x + 2)(x² + 4) = x⁴ − 16: (−(x + 2)(x² + 4))/(x⁴ − 16); ((x − 2)(x² + 4))/(x⁴ − 16) and (x² − 4)/(x⁴ − 16).`],
    ["6.14", `The numbers x, y, z satisfy x + y + z = 0 and y ≠ 0, z ≠ x. Simplify the fraction y/(z² − x²).`,
      `z + x = −y, so z² − x² = (z − x)(z + x) = −y(z − x) = y(x − z).
y/(z² − x²) = 1/(x − z).`],
  ]);

  add("lesson-23", "Lesson 23: Addition and Subtraction of Algebraic Fractions", [
    ["6.15", `Find the sums:
a) (x² − 3)/(x(x − 2)²) + (3 − 2x)/(x(x − 2)²);
b) (1 − 3x)/(4x²y) + (2 + 3x)/(4x²y) + (3x − 3)/(4x²y).`,
      `a) (x² − 2x)/(x(x − 2)²) = 1/(x − 2).
b) (3x)/(4x²y) = 3/(4xy).`],
    ["6.16", `Find the differences:
a) (2x² + 3)/(x² − 2x) − (x² + 3)/(x² − 2x);
b) 1/(3x − 2) − 8/((3x − 2)(3x + 6)).`,
      `a) (x²)/(x² − 2x) = x/(x − 2).
b) (3x + 6 − 8)/((3x − 2)(3x + 6)) = 1/(3x + 6).`],
    ["6.17", `Calculate:
a) (3x + y²)/(x²y) − (3y − x²)/(xy²);
b) y/(3x² − xy) + (9x)/(y² − 3xy).`,
      `a) (3xy + y³ − 3xy + x³)/(x²y²) = (x³ + y³)/(x²y²).
b) (y² − 9x²)/(xy(3x − y)) = −(3x + y)/(xy).`],
    ["6.18", `Find the sums:
a) 3/(4x²y) + 5/(6xy²) + 7/(12xy);
b) (x³ + 2x)/(x³ + 1) + (3x)/(x² − x + 1) + 1/(x + 1).`,
      `a) (9y + 10x + 7xy)/(12x²y²).
b) (x³ + 4x² + 4x + 1)/(x³ + 1) = ((x + 1)(x² + 3x + 1))/(x³ + 1) = (x² + 3x + 1)/(x² − x + 1).`],
    ["6.19", `a) Simplify the expression P = (x⁵)/(1 − x) + x⁴ + x³ + x² + x + 1.
b) Find the value of P at x = −49.`,
      `a) (x⁴ + x³ + x² + x + 1)(1 − x) = 1 − x⁵, so P = (x⁵ + 1 − x⁵)/(1 − x) = 1/(1 − x).
b) P = 1/50.`],
    ["6.20", `a) Simplify the expression Q = 8/((x − 2)(x² − 4)) − 2/(x² − 4x + 4) − x/(x² − 4).
b) Find the value of Q at x = 52.`,
      `a) Q = (8 − 2(x + 2) − x(x − 2))/((x − 2)²(x + 2)) = (4 − x²)/((x − 2)²(x + 2)) = 1/(2 − x).
b) Q = −1/50.`],
    ["6.21", `a) Prove that if a, b, c ≠ 0 and a + b + c = 0, then 1/(ab) + 1/(bc) + 1/(ca) = 0.
b) Prove that if x ≠ y, y ≠ z, z ≠ x, then 1/((x − y)(y − z)) + 1/((y − z)(z − x)) + 1/((z − x)(x − y)) = 0.`,
      `a) The sum is (c + a + b)/(abc) = 0.
b) Apply a) with a = x − y, b = y − z, c = z − x: they are not 0 and their sum is 0.`],
    ["6.22", `Given the expression P = x/(y − 2) + (3x − 2y)/(x − 2). Prove that when x and y change but always satisfy 2y − x = 4, the value of P does not change.`,
      `x = 2y − 4 = 2(y − 2), so x/(y − 2) = 2.
2y = x + 4, so (3x − 2y)/(x − 2) = (2x − 4)/(x − 2) = 2.
Hence P = 4 always.`],
    ["6.23", `Given the expression P = (3x − 6)/(x³ − 2x² − x + 2) + (3x²)/(1 − x²) − 4/(x − 2) (x ≠ 2, x ≠ 1, x ≠ −1).
a) Simplify the fraction (3x − 6)/(x³ − 2x² − x + 2).
b) Show that P can be written as P = a + b/(x − 2), where a and b are constants.
c) Find the set of integers x for which P is an integer.`,
      `a) (3(x − 2))/((x − 2)(x² − 1)) = 3/(x² − 1).
b) P = (3 − 3x²)/(x² − 1) − 4/(x − 2) = −3 + (−4)/(x − 2), so a = −3 and b = −4.
c) x − 2 must be a divisor of 4, so x ∈ {−2; 0; 1; 3; 4; 6}. As x ≠ 1, the set is {−2; 0; 3; 4; 6}.`],
    ["6.24", `a) Simplify the expression P = (2x² + 4x)/(x³ − 1) − 2/(x² − x) − 2/(x² + x + 1) (x ≠ 0, x ≠ 1).
b) Find all the integers x for which P is also an integer.`,
      `a) P = (2x³ + 4x² − 2(x² + x + 1) − 2x(x − 1))/(x(x³ − 1)) = (2x³ − 2)/(x(x³ − 1)) = 2/x.
b) x is a divisor of 2 and x ≠ 1, so x ∈ {−2; −1; 2}.`],
    ["6.25", `A cargo ship travels from port A to port B, 720 km apart, at a constant speed of x (km/h). After one third of the journey, one of the engines breaks down, so the ship can only travel at 10 km/h for 2 hours while the engine is being repaired. To arrive at port B no later than planned, the ship then has to increase its speed by 6 km/h. Write the fraction for the actual time the ship takes to go from A to B.`,
      `The ship travels 240 km at x (km/h), then 2 · 10 = 20 km in 2 hours, then 720 − 240 − 20 = 460 km at x + 6 (km/h).
The time is 240/x + 2 + 460/(x + 6) = (2x² + 712x + 1 440)/(x(x + 6)) (hours).`],
    ["6.26", `Two equal cuboids, each with a volume of 300 cm³, and one cuboid with a volume of 600 cm³ are arranged as in the figure (the lengths of the edges are in cm). Write the fractions giving the lengths (in cm) of the segments AC and DE.`,
      `AB = 600/(x(x + 2)) and BC = 300/(x(x + 2)), so AC = 900/(x(x + 2)) (cm).
DF = AB = 600/(x(x + 2)) and EF = 300/(x(x + 1)), so DE = DF − EF = (600(x + 1) − 300(x + 2))/(x(x + 1)(x + 2)) = 300/((x + 1)(x + 2)) (cm).`],
  ]);

  add("lesson-24", "Lesson 24: Multiplication and Division of Algebraic Fractions", [
    ["6.27", `Carry out the following operations:
a) (3x³)/(4y²) · (16y⁵)/(9x);
b) (18y⁵)/(5x²) · (−(15x)/(9y³)).`,
      `a) (4x²y³)/3.
b) −(6y²)/x.`],
    ["6.28", `Calculate:
a) (x² − 4x + 4)/(x² − 2x + 4) · (x³ + 8)/(2x − 4);
b) (3x² − 24x + 48)/(2x + 2) · (x² − 1)/(6(x − 4)³).`,
      `a) ((x − 2)(x + 2))/2 = (x² − 4)/2.
b) (x − 1)/(4(x − 4)).`],
    ["6.29", `Calculate:
a) (x² − y²)/(4x²y) : (x − y)/(2xy);
b) 12x³y² : (−(9x²y⁴)/4);
c) (1 − 9x²)/(x² + 3x) : (2 − 6x)/(5x).`,
      `a) (x + y)/(2x).
b) −(16x)/(3y²).
c) (5(1 + 3x))/(2(x + 3)).`],
    ["6.30", `Carry out the following operations:
a) (4/(x² + 2x) − (4 − x)/(x + 2)) : (4/x + x − 4);
b) ((2x)/(1 − 2x) + (3x)/(2x + 1)) : (10x − 4x²)/(1 − 4x + 4x²).`,
      `a) ((x − 2)²)/(x(x + 2)) : ((x − 2)²)/x = 1/(x + 2).
b) (x(5 − 2x))/((1 − 2x)(1 + 2x)) · ((1 − 2x)²)/(2x(5 − 2x)) = (1 − 2x)/(2(1 + 2x)).`],
    ["6.31", `Simplify the expressions:
a) (4/(x³ − 4x) + 1/(x + 2)) : ((x − 2)/(x² + 2x) − x/(2x + 4));
b) (x − 1)/(x + 3) · ((x + 3)/(x + 2) : (x + 2)/(x − 1)).`,
      `a) (x² − 2x + 4)/(x(x − 2)(x + 2)) : (−(x² − 2x + 4))/(2x(x + 2)) = 2/(2 − x).
b) ((x − 1)²)/((x + 2)²).`],
    ["6.32", `Given the expression P = (1/(x − 1) − x/(1 − x³) · (x² + x + 1)/(x + 1)) : (4x + 2)/(x² + 2x + 1).
a) Write the condition for P to be defined.
b) Simplify P.
c) Find the value of P when x = 3.`,
      `a) x ≠ 1, x ≠ −1 and x ≠ −1/2.
b) P = (2x + 1)/((x − 1)(x + 1)) · ((x + 1)²)/(2(2x + 1)) = (x + 1)/(2(x − 1)).
c) P = 4/4 = 1.`],
    ["6.33", `Two workers make the same product. The first worker makes 900 products in x (hours); the second worker makes 1 200 products in x + 12 (hours).
a) Write the fractions giving the number of products the first worker makes in 1 hour, the number of products the second worker makes in 1 hour, and the ratio of the productivity of the second worker to that of the first worker.
b) Find the value of this ratio when x = 108. In this case, by what percentage is the productivity of the second worker higher than that of the first worker?`,
      `a) First worker: 900/x; second worker: (1 200)/(x + 12); ratio: (1 200x)/(900(x + 12)) = (4x)/(3(x + 12)).
b) When x = 108, the ratio is 432/360 = 1.2. The second worker's productivity is 20% higher.`],
  ]);

  add("chapter-6-review", "Chapter VI: Review", [
    ["1", `Which of the following expressions is not an algebraic fraction?
(A) 2x + 1;
(B) √5;
(C) π;
(D) √x.`, `(D) √x.`],
    ["2", `Which fraction is equal to the fraction (81x⁴ − 1)/(27x³ − 3x)?
(A) (9x² − 1)/(3x);
(B) (9x² + 1)/(3x);
(C) (9x² − 1)/(9x − 3);
(D) (9x² + 1)/(9 − 3x).`, `(B) (9x² + 1)/(3x): the numerator is (9x² − 1)(9x² + 1) and the denominator is 3x(9x² − 1).`],
    ["3", `Which polynomial cannot be chosen as a common denominator of the two fractions x/(3(x² − 1)(x + 2)) and (x³ − x + 1)/((x² − 4)(x³ + 1))?
(A) 3(x² − 1)(x² − 4)(x² − x + 1);
(B) 3(x² − 1)(x² − 4)(x³ + 1);
(C) 3(x² − 1)(x² − 4)(x² + x + 1);
(D) 3(x⁴ − 1)(x⁶ − 1)(x⁶ − 64).`, `(C) 3(x² − 1)(x² − 4)(x² + x + 1): it is not divisible by x² − x + 1, which is a factor of x³ + 1.`],
    ["4", `The value of the fraction (6x − 3)/(8x³ − 1) at x = −0.5 is
(A) 3;
(B) −3;
(C) 1/3;
(D) −1/3.`, `(A) 3: (−3 − 3)/(−1 − 1) = 3.`],
    ["5", `Simplifying the expression (x − 1)/(x³ + 1) + (1 − 2x)/(x − 1) − (3x + 2)/(x³ + 1) + (1 − x)/(x³ + 1) + (3x)/(x³ + 1) + (1 − 2x)/(1 − x), we get
(A) 2/(x − 1);
(B) (−2)/(x³ + 1);
(C) 2/(x³ + 1);
(D) 2/(x + 1).`, `(B) (−2)/(x³ + 1).`],
    ["6.34", `Given the fraction P = (x² − 5x + 6)/(x² − 4).
a) Write the condition for the fraction to be defined. Find the set of all values of x that do not satisfy this condition.
b) Simplify the fraction.
c) Find the set of all integers x for which P is an integer.`,
      `a) x² − 4 ≠ 0. The values that do not satisfy this condition are {−2; 2}.
b) P = ((x − 2)(x − 3))/((x − 2)(x + 2)) = (x − 3)/(x + 2).
c) P = 1 − 5/(x + 2), so x + 2 must be a divisor of 5: x ∈ {−7; −3; −1; 3}.`],
    ["6.35", `Given two fractions P = 1/(2x² + 5x − 3) and Q = 1/(x² + x − 6). Can the two fractions be rewritten with the common denominator M = 2x³ + x² − 13x + 6? Why?`,
      `Yes, because M is divisible by both denominators: M = (2x² + 5x − 3)(x − 2) = (x² + x − 6)(2x − 1).
P = (x − 2)/M and Q = (2x − 1)/M.`],
    ["6.36", `Simplify the expression P = (x − (x² + y²)/(x + y)) · ((2x)/y + (4x)/(x − y)) : 1/y (y ≠ 0, y ≠ x, y ≠ −x).`,
      `P = (y(x − y))/(x + y) · (2x(x + y))/(y(x − y)) · y = 2xy.`],
    ["6.37", `Given the fraction P = (x² − y²)/((x + y)(ay − ax)) (a ≠ 0, y ≠ x, y ≠ −x). Prove that the value of P does not depend on x and y.`,
      `P = ((x − y)(x + y))/(−a(x + y)(x − y)) = −1/a, which does not depend on x and y.`],
    ["6.38", `Given that x + y + z = 0 and x, y ≠ 0. Prove that the fraction (xy)/(x² + y² − z²) has a constant value.`,
      `z = −(x + y), so z² = x² + 2xy + y² and x² + y² − z² = −2xy.
The fraction is (xy)/(−2xy) = −1/2.`],
    ["6.39", `Given that x + y + z = 0 and x, y, z ≠ 0. Simplify the expression
(xy)/(x² + y² − z²) + (yz)/(y² + z² − x²) + (zx)/(z² + x² − y²).`,
      `As in question 6.38, each fraction is −1/2, so the expression is −3/2.`],
    ["6.40", `Given the fraction P = (6x² + x + 2)/(2x + 1) (x ≠ −1/2).
a) Find the quotient and the remainder when the polynomial 6x² + x + 2 is divided by the polynomial 2x + 1.
b) Use the result of part a to write P as the sum of a polynomial and a fraction whose numerator is a constant. Use this to find all integers x for which P is also an integer.`,
      `a) 6x² + x + 2 = (2x + 1)(3x − 1) + 3: quotient 3x − 1, remainder 3.
b) P = 3x − 1 + 3/(2x + 1). 2x + 1 must be a divisor of 3, so x ∈ {−2; −1; 0; 1}.`],
    ["6.41", `a) Simplify the expression P = ((x + 3)²)/x · (1 − (x²)/(x + 3)) − (x² + 9x + 9)/x.
b) Find the largest value of P.`,
      `a) P = ((x + 3)(x + 3 − x²) − x² − 9x − 9)/x = (−x³ − 3x² − 3x)/x = −x² − 3x − 3.
b) P = −(x + 3/2)² − 3/4 ≤ −3/4. The largest value of P is −3/4, when x = −3/2.`],
    ["6.42", `Given the fraction P = (x² − 6x + 14)/(x² − 6x + 12). Let t = x − 3. Write P as a fraction in the variable t. Deduce that P is always positive.`,
      `x² − 6x = t² − 9, so P = (t² + 5)/(t² + 3). Both the numerator and the denominator are positive, so P > 0.`],
    ["6.43", `A water tank has two outlet taps. When the tank is full, it takes x (hours) to empty it using only the first tap, and y (hours) using only the second tap.
a) Write the fraction for the time needed to empty the full tank if both taps are open.
b) Find the time needed to empty the full tank if both taps are open, given that the first tap alone empties it in 3 hours and the second tap alone empties it in 6 hours.`,
      `a) In 1 hour both taps empty 1/x + 1/y = (x + y)/(xy) of the tank, so the time is (xy)/(x + y) (hours).
b) (3 · 6)/(3 + 6) = 2 (hours).`],
  ]);

  // ── Chapter VII ───────────────────────────────────────────────────────────
  add("lesson-25", "Lesson 25: Linear Equations in One Variable", [
    ["7.1", `Solve the following equations:
a) 3x + 6 = 0;
b) 10 − 5x = 0;
c) 2/3 x + 4/9 = 0;
d) 0.3 − 1.5x = 0.`, `a) x = −2.
b) x = 2.
c) x = −2/3.
d) x = 0.2.`],
    ["7.2", `Solve the following equations:
a) 5x − 3 = 2x + 6;
b) −3x − 4 = 4x − 18;
c) 3(2x − 1) = 4(x + 1);
d) 4(1 − 2x) = −3(3x + 2).`, `a) x = 3.
b) x = 2.
c) x = 7/2.
d) x = −10.`],
    ["7.3", `Solve the following equations:
a) x/2 − 1/3 = 3 − x/3;
b) 1 − (x + 7)/3 = (2(x − 1))/4;
c) (6(x − 1))/7 − 6 = (2(x − 8))/3;
d) (5 − 2x)/2 − 2/5 (2 − x) = 1/2.`, `a) x = 4.
b) x = −1.
c) x = 8.
d) x = 2.`],
    ["7.4", `Find all real numbers a such that:
a) x = 5 is a solution of the equation x + 2a = 17 + ax − 6a;
b) x = 3 is a solution of the equation x + a = x − 8 + ax.`,
      `a) 5 + 2a = 17 + 5a − 6a, so 3a = 12 and a = 4.
b) 3 + a = 3 − 8 + 3a, so 2a = 8 and a = 4.`],
    ["7.5", `Depending on the value of m, solve the following equation in the unknown x:
(m² − 4)x + 2 − m = 0.`,
      `The equation becomes (m − 2)(m + 2)x = m − 2.
If m ≠ 2 and m ≠ −2: one solution x = 1/(m + 2).
If m = 2: 0x = 0, so every real number x is a solution.
If m = −2: 0x = −4, so there is no solution.`],
    ["7.6", `Mr Minh deposits 200 million dong in a bank with simple interest at a fixed annual interest rate r (r written as a decimal). Then the amount A (million dong, principal plus interest) he gets after t years is given by A = 200(1 + rt).
a) If he saves for 3 years and gets 230 million dong in total, what is the annual interest rate?
b) If the annual interest rate is 6%, after how many years will he get 248 million dong?`,
      `a) 200(1 + 3r) = 230, so r = 0.05 = 5%.
b) 200(1 + 0.06t) = 248, so t = 4 (years).`],
    ["7.7", `In the USA, temperature is usually measured in degrees Fahrenheit (°F). The formula to change °F into °C is C = 5/9 (F − 32).
a) The highest temperature recorded in a desert town is 122 °F. What is this temperature in °C?
b) In winter, the temperature often falls below 0 °C. Does it then also fall below 0 °F?
c) The lowest temperature recorded in a very cold town is −40 °C. What is this temperature in °F?`,
      `a) C = 5/9 (122 − 32) = 50 (°C).
b) Not necessarily. 0 °C is 32 °F, and the temperature is below 0 °F only when it is below about −17.8 °C.
c) −40 = 5/9 (F − 32), so F = −40 (°F).`],
    ["7.8", `When concrete dries, it shrinks. The more water the concrete contains, the more it shrinks. Suppose a concrete beam with a water content of w (kg/m³) shrinks by the factor S = (0.032w − 2.5)/(10 000), where S is the fraction of the original length of the beam that is lost by shrinking.
a) A beam 12 m long is made of concrete containing 225 kg/m³ of water. What is its shrinkage factor S?
b) For a certain beam, the shrinkage factor must be S = 0.00055. What water content gives this amount of shrinkage?`,
      `a) S = (0.032 · 225 − 2.5)/(10 000) = 0.00047.
b) 0.032w − 2.5 = 5.5, so w = 250 (kg/m³).`],
  ]);

  add("lesson-26", "Lesson 26: Solving Problems by Writing Equations", [
    ["7.9", `Suppose the temperature now is 20 °C. It is expected that in the next hours the temperature will rise by 2.5 °C every hour. After how long will the temperature be 30 °C?`,
      `20 + 2.5x = 30, so x = 4. After 4 hours.`],
    ["7.10", `Two teams sew the same kind of shirt. If the first team sews for 4 days and the second team sews for 6 days, both teams together sew 1 000 shirts. The first team sews 10 more shirts per day than the second team. Find the number of shirts each team sews per day.`,
      `Let the second team sew x shirts per day: 4(x + 10) + 6x = 1 000, so x = 96.
The first team sews 106 shirts per day and the second team sews 96 shirts per day.`],
    ["7.11", `A drinks company advertises its orange soda as "natural flavour", although it contains only 4% orange juice. A drink can be called "natural flavour" only if it contains at least 10% fruit juice. At least how many millilitres of pure orange juice must be added to 750 ml of orange soda to meet this requirement?`,
      `The soda has 750 · 4% = 30 ml of juice. 30 + x = 10% · (750 + x), so 0.9x = 45 and x = 50.
At least 50 ml of pure orange juice.`],
    ["7.12", `The perimeter of a rectangle is 50 cm. Its width is 7 cm shorter than its length. Find the dimensions of the rectangle.`,
      `2(x + x − 7) = 50, so x = 16. The length is 16 cm and the width is 9 cm.`],
    ["7.13", `Find three consecutive even numbers whose sum is 72.`,
      `x + (x + 2) + (x + 4) = 72, so x = 22. The numbers are 22, 24 and 26.`],
    ["7.14", `Two car rental companies charge as follows: Company A charges 2.8 million dong per day and 12 thousand dong for each kilometre driven. Company B charges 2.2 million dong per day and 16 thousand dong for each kilometre driven. In one day, for how many kilometres are the rental costs of the two companies the same?`,
      `2 800 + 12x = 2 200 + 16x, so x = 150. For 150 km.`],
    ["7.15", `In a recycling campaign at a lower secondary school, Grade 7 students have collected 420 cans and plan to collect 120 cans every day from now on. Grade 8 students have collected 300 cans and plan to collect 135 cans every day. If both grades keep to their plans, after how many days (from now) will the two grades have collected the same number of cans?`,
      `420 + 120x = 300 + 135x, so x = 8. After 8 days.`],
    ["7.16", `A tour boat goes downstream from pier A to pier B in 3 hours and goes back upstream from B to A in 4 hours. Find the distance between A and B, given that the speed of the current is 3 km/h and the speed of the boat in still water does not change.`,
      `Let the speed of the boat in still water be x (km/h): 3(x + 3) = 4(x − 3), so x = 21.
The distance is 3 · 24 = 72 (km).`],
  ]);

  add("lesson-27", "Lesson 27: The Idea of a Function and the Graph of a Function", [
    ["7.17", `The corresponding values of two quantities x and y are given in the tables below. Is y a function of x?`,
      `a) Yes. Each value of x gives exactly one value of y (a constant function).
b) No. When x = 1, y has two values: 1 and −1.`],
    ["7.18", [`The relation between the age x (months) and the weight y (kg) of a baby in its first 6 months is given in the table below:`, `Is the weight y of the baby a function of its age x? Find the weight of the baby at 4 months.`],
      `Yes, because each value of x gives exactly one value of y. At 4 months the baby weighs 6.0 kg.`],
    ["7.19", [`Given the function y = f(x) = 3x² − 2.
a) Find f(0); f(−1).
b) Complete the table below:`, `c) Find all the values of x such that y = 25.`],
      `a) f(0) = −2; f(−1) = 1.
b) x = −2: 10; x = −1: 1; x = 0: −2; x = 1: 1; x = 2: 10.
c) 3x² − 2 = 25, so x² = 9 and x = 3 or x = −3.`],
    ["7.20", `a) Find the coordinates of the points A, B, C, D in the figure.
b) Mark the points E(0; −2) and F(−3; 2) in the figure.`,
      `a) A(−3; 4), B(−2; −2), C(1; −3), D(3; 0).
b) E is on the y-axis, 2 units below O. F is 3 units to the left of the y-axis and 2 units above the x-axis.`, GRID],
    ["7.21", [`The function y = f(x) is given in the table below:`, `Draw the graph of the function y = f(x).`],
      `The graph consists of the five points (−2; −4), (−1; −2), (0; 0), (1; 2), (2; 4).`, GRID],
    ["7.22", `Does the relation x² + y² = 4 define a function y = f(x)? Why?`,
      `No. For example, when x = 0, y has two values: 2 and −2.`],
    ["7.23", `Write the area S of a rectangle as a function of its length x, if the length of the rectangle is three times its width.`,
      `The width is x/3, so S = x · x/3 = (x²)/3.`],
    ["7.24", [`The graph below shows the speed v (km/h) of Mr Nam's motorbike as a function of the time t (minutes).`, `Use the graph to answer the following questions:
a) During which period of time does Mr Nam ride fastest?
b) During which periods of time is his speed 0?
c) What is his speed from minute 2 to minute 4?
d) During which period of time does he ride at 30 km/h?`],
      `a) From minute 7 to minute 7.5 (45 km/h).
b) From minute 4.5 to minute 6 (and at the moments he starts, t = 0, and stops, t = 9.2).
c) 25 km/h.
d) From minute 7.7 to minute 8.`],
  ]);

  add("lesson-28", "Lesson 28: Linear Functions and Their Graphs", [
    ["7.25", `Given the function y = (2 − 3m)x + 1.
a) For which values of m is the function a linear function?
b) Find m, given that the graph of the function passes through the point (−1; 5).
c) With the value of m found in part b, complete the table of values below in your notebook.`,
      `a) 2 − 3m ≠ 0, that is, m ≠ 2/3.
b) 5 = −(2 − 3m) + 1, so m = 2.
c) y = −4x + 1. x = −2: 9; x = −1: 5; x = 0: 1; x = 1: −3; x = 2: −7.`],
    ["7.26", `Draw the graphs of the following functions:
a) y = 3x − 2;
b) y = −2x + 4;
c) y = 1/3 x;
d) y = −4/3 x.`,
      `Each graph is the line through the two given points:
a) (0; −2) and (1; 1).
b) (0; 4) and (2; 0).
c) (0; 0) and (3; 1).
d) (0; 0) and (3; −4).`, GRID],
    ["7.27", `Given three lines: (d₁): y = −3x + 2, (d₂): y = x − 2 and (d₃): y = 2mx + 3 (m ≠ 0).
a) Find the point where the two lines (d₁) and (d₂) meet.
b) Find the value of m for which the three lines meet at one point.`,
      `a) −3x + 2 = x − 2, so x = 1 and y = −1: the point (1; −1).
b) −1 = 2m + 3, so m = −2.`],
    ["7.28", `An air-conditioner repair shop charges 60 thousand dong for a service call plus 90 thousand dong for each hour of work. Write the function giving the charge C (thousand dong) for a service call with x hours of work. What is the charge for 3 hours of work?`,
      `C = 90x + 60. For 3 hours: C = 330 (thousand dong).`],
    ["7.29", `Mr Nam is saving money to buy a new laptop that costs 18 million dong. He already has 6 million dong and plans to save 400 thousand dong every week.
a) Write the function y = f(x) giving the amount of money y (million dong) Mr Nam has saved after x (weeks).
b) Draw the graph of the function found in part a. Use it to find the number of weeks after which Mr Nam will have saved enough money to buy the laptop.`,
      `a) y = 0.4x + 6.
b) The graph is the part with x ≥ 0 of the line through (0; 6) and (10; 10). y = 18 when x = 30, so after 30 weeks.`, GRID],
    ["7.30", `The nautical mile is a unit of length used at sea; 1 nautical mile is 1.852 km.
a) Write the formula giving y (km) in terms of x (nautical miles). Do negative values of x have any meaning in this situation? Explain.
b) Draw the graph of the function y = f(x) found in part a.
c) A sea journey is 400 nautical miles long. How many kilometres long is it?`,
      `a) y = 1.852x. Negative values of x have no meaning, because a length cannot be negative.
b) The part with x ≥ 0 of the line through (0; 0) and (1; 1.852).
c) y = 1.852 · 400 = 740.8 (km).`, GRID],
    ["7.31", `A car rental company charges 1.2 million dong per day plus 8 thousand dong for each kilometre driven.
a) Write the linear function giving the cost C (thousand dong) of renting a car for one day in terms of the distance x (km) driven that day.
b) What is the cost if the car is driven 150 km in total that day?`,
      `a) C = 8x + 1 200.
b) C = 8 · 150 + 1 200 = 2 400 (thousand dong), that is, 2.4 million dong.`],
    ["7.32", `The book value is the value of an asset that a company uses in its balance sheet. Some companies depreciate their assets by the straight-line method, so that the value of an asset decreases by a fixed amount each year. Suppose a transport company buys some new cars at 720 million dong each and depreciates each car by the straight-line method over 9 years. This means that each year the value of each car decreases by 720 : 9 = 80 million dong.
a) Find the linear function giving the book value V (million dong) of each car in terms of its age x (years).
b) Draw the graph of the linear function found in part a.
c) What is the book value of each car after 4 years?
d) When is the book value of each car 240 million dong?`,
      `a) V = −80x + 720 (0 ≤ x ≤ 9).
b) The segment from (0; 720) to (9; 0).
c) V = −80 · 4 + 720 = 400 (million dong).
d) −80x + 720 = 240, so x = 6: after 6 years.`, GRID],
  ]);

  add("lesson-29", "Lesson 29: The Slope of a Line", [
    ["7.33", `Find the linear function whose graph is the line passing through the point (2; 1) with slope −2.`,
      `y = −2x + b and 1 = −4 + b, so b = 5: y = −2x + 5.`],
    ["7.34", `Find the linear function whose graph is the line with slope 3 that cuts the x-axis at the point with x-coordinate −2.`,
      `y = 3x + b and 0 = −6 + b, so b = 6: y = 3x + 6.`],
    ["7.35", `Point out the pairs of parallel lines and the pairs of intersecting lines among the following lines:
a) y = 3x + 1;
b) y = −2x + 1;
c) y = −2x + 3;
d) y = 3x + 2.`,
      `Parallel: a and d; b and c.
Intersecting: a and b; a and c; b and d; c and d.`],
    ["7.36", `Given the two functions y = 3x + 2m and y = (2m − 1)x − 4. Find the values of m for which the graphs of the two functions are:
a) two parallel lines;
b) two intersecting lines.`,
      `a) 2m − 1 = 3 and 2m ≠ −4, so m = 2.
b) 2m − 1 ≠ 3, so m ≠ 2.`],
    ["7.37", `Find the linear function whose graph is the line parallel to the line y = 3x − 2 and passing through the point (−1; 2).`,
      `y = 3x + b and 2 = −3 + b, so b = 5: y = 3x + 5.`],
    ["7.38", `It can be proved that two lines y = ax + b (a ≠ 0) and y = a′x + b′ (a′ ≠ 0) are perpendicular when the product of their slopes is −1, that is, when aa′ = −1. Find the value of m for which the line y = (3m − 6)x + 2 (m ≠ 2) is perpendicular to the line y = 1/3 x + 1.`,
      `(3m − 6) · 1/3 = −1, so m − 2 = −1 and m = 1.`],
    ["7.39", `In the same coordinate plane Oxy, consider the two lines
(dₘ): y = (2 − m)x + 1 and (d′ₘ): y = (m + 4)x − 2.
Depending on the value of m, describe the relative position of the two lines.`,
      `The slopes are equal when 2 − m = m + 4, that is, m = −1.
If m = −1, the two lines are parallel (1 ≠ −2).
If m ≠ −1, the two lines intersect. They never coincide.`],
    ["7.40", `The inch (in) is a unit of length in the US system of measurement. The line in the figure shows how to change x (in) into y (cm).
a) Find the slope of this line.
b) Is y directly proportional to x? If so, what is the constant of proportionality?
c) Is x directly proportional to y? If so, what is the constant of proportionality?`,
      `a) The line passes through O and (20; 50.8), so its slope is 50.8 : 20 = 2.54.
b) Yes, y = 2.54x. The constant of proportionality is 2.54.
c) Yes, x = 1/2.54 y. The constant of proportionality is 1/2.54 ≈ 0.394.`],
  ]);

  add("chapter-7-review", "Chapter VII: Review", [
    ["1", `Which of the following is a linear equation in one variable?
(A) 0x + 1 = 0;
(B) x − 1 = x + 2;
(C) 3x² + 2 = 0;
(D) −3x = 2.`, `(D) −3x = 2.`],
    ["2", `The solution set S of the equation 2(x + 1) − (x − 3) = 8 − x is
(A) S = {0};
(B) S = {3/2};
(C) S = ∅;
(D) S = ℝ.`, `(B) S = {3/2}.`],
    ["3", `Which of the following is a linear function?
(A) y = 0x + 3;
(B) y = 2x² + 5;
(C) y = −x;
(D) y = 0.`, `(C) y = −x.`],
    ["4", `The equation of the line with slope −3 passing through the point (1; 2) is
(A) y = −3x + 2;
(B) y = −3x + 1;
(C) y = −3x + 4;
(D) y = −3x + 5.`, `(D) y = −3x + 5.`],
    ["5", `The slope of the line y = (2 − 6x)/3 is
(A) −6;
(B) 2/3;
(C) 1;
(D) −2.`, `(D) −2.`],
    ["6", `The value of m for which the line y = (m − 2)x + 3 (m ≠ 2) is parallel to the line y = x is
(A) m = 3;
(B) m = 2;
(C) m = 0;
(D) there is no value of m.`, `(A) m = 3.`],
    ["7", `The linear function whose graph is parallel to the line y = −2x + 3 and cuts the y-axis at the point with y-coordinate 1 is
(A) y = 2x + 1;
(B) y = −2x + 1;
(C) y = 1;
(D) there is no such function.`, `(B) y = −2x + 1.`],
    ["8", `The linear function whose graph is parallel to the line y = −3x and passes through the point A(1; −2) is
(A) y = 3x + 1;
(B) y = −3x + 1;
(C) y = 1;
(D) there is no such function.`, `(B) y = −3x + 1.`],
    ["9", `The value of m for which the equation (m − 3)x + 9 − m² = 0 has infinitely many solutions is
(A) m ≠ 3;
(B) m = −3;
(C) m = 0;
(D) m = 3.`, `(D) m = 3.`],
    ["10", `The value of m for which the equation (m² − 4)x + 2 − m = 0 has no solution is
(A) m ≠ ±2;
(B) m = 2;
(C) m = −2;
(D) m = 0.`, `(C) m = −2.`],
    ["7.41", `Solve the following equations:
a) 3(x − 2) − (4 − x) = 5x − 7;
b) (2x − 1)/3 − (5 − 3x)/2 = (x + 4)/4.`, `a) x = −3.
b) x = 2.`],
    ["7.42", `For taxi company A, the fare for a trip of no more than 30 km is given by the formula T(x) = 11x + 12 (thousand dong), where 0 ≤ x ≤ 30 is the number of kilometres travelled.
a) Find the fare for a 20 km trip.
b) If a passenger pays 177 thousand dong, how many kilometres did the passenger travel?`,
      `a) T(20) = 232 (thousand dong).
b) 11x + 12 = 177, so x = 15 (km).`],
    ["7.43", `According to the plan, two production teams must make 800 products. Thanks to better techniques, team I exceeded its plan by 20% and team II exceeded its plan by 15%. So the two teams made 145 products more than planned. How many products did each team actually make?`,
      `Let team I plan x products: 0.2x + 0.15(800 − x) = 145, so x = 500. Team II planned 300.
Team I actually made 500 · 1.2 = 600 products; team II made 300 · 1.15 = 345 products.`],
    ["7.44", `Mixing 300 g of salt solution of type I with 700 g of salt solution of type II gives a salt solution with a concentration of 22%. Find the concentrations of the type I and type II solutions, given that the concentration of type I is 10% higher than that of type II.`,
      `Let the concentration of type II be x%: 300(x + 10) + 700x = 1 000 · 22, so x = 19.
Type I: 29%; type II: 19%.`],
    ["7.45", `In each term, the maths grade consists of 4 regular test scores (weight 1), a mid-term test score (weight 2) and an end-of-term test score (weight 3). An's 4 regular scores are 7; 9; 10; 10 and his mid-term score is 9. His average maths score is 9.2. What is An's end-of-term score?`,
      `(7 + 9 + 10 + 10 + 2 · 9 + 3x)/9 = 9.2, so 54 + 3x = 82.8 and x = 9.6.`],
    ["7.46", `Given the function y = (2m + 1)x + 4 (m ≠ −1/2).
a) Find m so that the graph of the function is parallel to the line y = −3x.
b) Draw the graph of the function with the value of m found in part a.
c) Find the point A where the graph in part b meets the graph of the function y = x + 4. Find the area of triangle OAB, where B is the point where the graph of y = x + 4 meets the axis Ox.`,
      `a) 2m + 1 = −3, so m = −2.
b) y = −3x + 4: the line through (0; 4) and (1; 1).
c) −3x + 4 = x + 4, so x = 0: A(0; 4). B(−4; 0). The area of triangle OAB is 1/2 · 4 · 4 = 8.`, GRID],
    ["7.47", `Given the line y = mx − 3 (m ≠ 0). Find m so that:
a) the line meets the line y = −x + 2 at the point with x-coordinate 3;
b) the line meets the line y = 2x − 4 at the point with y-coordinate 2.`,
      `a) The point is (3; −1): −1 = 3m − 3, so m = 2/3.
b) 2 = 2x − 4 gives x = 3. The point is (3; 2): 2 = 3m − 3, so m = 5/3.`],
    ["7.48", `A tour boat company charges a fee of 800 thousand dong to rent a boat, plus 400 thousand dong per hour.
a) Write the function giving the total cost y (thousand dong) of renting a boat for x (hours).
b) Draw the graph of the function in part a and use it to find the total cost of a 3-hour rental.
c) What does the point where the graph meets the y-axis represent?`,
      `a) y = 400x + 800.
b) The part with x ≥ 0 of the line through (0; 800) and (1; 1 200). When x = 3, y = 2 000 (thousand dong).
c) The fixed fee of 800 thousand dong, which is paid before any hours are counted.`, GRID],
    ["7.49", `Lan borrows 1 200 thousand dong from her mother and plans to pay back 150 thousand dong every week.
a) Write the function giving the amount of money y (thousand dong) Lan still owes after x (weeks).
b) Draw the graph of the function in part a. Use it to find how much Lan still owes after 4 weeks.
c) What does the point where the graph meets the x-axis represent?`,
      `a) y = 1 200 − 150x.
b) The segment from (0; 1 200) to (8; 0). When x = 4, y = 600 (thousand dong).
c) The point (8; 0): after 8 weeks Lan has paid back all the money.`, GRID],
    ["7.50", `Suppose that the supply S and the demand D of T-shirts at a concert are given by the functions S(p) = −500 + 10p, D(p) = 1 300 − 20p, where p (thousand dong) is the price of one T-shirt.
a) Find the equilibrium price (the price at which supply equals demand) of the T-shirts at this concert.
b) Draw the graphs of the two functions S(p) and D(p) on the same coordinate axes.
c) From part b, find the prices at which the supply is greater than the demand. What will happen then?`,
      `a) −500 + 10p = 1 300 − 20p, so p = 60 (thousand dong).
b) S(p) is the line through (50; 0) and (60; 100). D(p) is the line through (60; 100) and (65; 0).
c) When p > 60 (thousand dong). Then some T-shirts cannot be sold, so the price will tend to go down.`, GRID],
  ]);

  // ── Chapter VIII ──────────────────────────────────────────────────────────
  add("lesson-30", "Lesson 30: Possible Outcomes and Favourable Outcomes", [
    ["8.1", `Class 8C has 18 boys and 20 girls; 4 of the boys and 3 of the girls are left-handed. One student of the class is chosen at random, and we note whether the student is a boy or a girl and whether the student is left-handed or right-handed.
a) List the possible outcomes of this action.
b) List the outcomes favourable for the event E: "The chosen student is a right-handed boy".
c) List the outcomes favourable for the event F: "The chosen student is a left-handed girl".
d) List the outcomes favourable for the event G: "The chosen student is left-handed".`,
      `a) Left-handed boy; right-handed boy; left-handed girl; right-handed girl.
b) Right-handed boy.
c) Left-handed girl.
d) Left-handed boy; left-handed girl.`],
    ["8.2", `A box contains 24 cards numbered 1, 2, ..., 24. Mai draws one card from the box at random.
a) List the possible outcomes of this action.
b) List the outcomes favourable for each of the following events:
• E: "The number on the card is odd";
• F: "The number on the card is divisible by 5";
• G: "The number on the card is a prime number".`,
      `a) 1; 2; 3; ...; 24.
b) E: 1; 3; 5; 7; 9; 11; 13; 15; 17; 19; 21; 23.
F: 5; 10; 15; 20.
G: 2; 3; 5; 7; 11; 13; 17; 19; 23.`],
    ["8.3", `A bag contains 6 marbles numbered 1, 2, 3, 4, 5, 6. Bình takes two marbles from the bag at random.
a) List the possible outcomes of this action.
b) List the outcomes favourable for each of the following events:
• M: "The sum of the two numbers on the two marbles is even";
• N: "The product of the two numbers on the two marbles is odd".`,
      `a) 15 outcomes: {1, 2}; {1, 3}; {1, 4}; {1, 5}; {1, 6}; {2, 3}; {2, 4}; {2, 5}; {2, 6}; {3, 4}; {3, 5}; {3, 6}; {4, 5}; {4, 6}; {5, 6}.
b) M: {1, 3}; {1, 5}; {3, 5}; {2, 4}; {2, 6}; {4, 6}.
N: {1, 3}; {1, 5}; {3, 5}.`],
  ]);

  add("lesson-31", "Lesson 31: Calculating the Probability of an Event Using a Ratio", [
    ["8.4", `A bag contains 12 blue marbles, 14 red marbles and 19 white marbles of the same mass and size. Việt takes one marble from the bag at random. Find the probability that Việt takes a white marble.`,
      `There are 12 + 14 + 19 = 45 marbles, so the probability is 19/45.`],
    ["8.5", `A box contains cards numbered 20, 21, 22, ..., 30. One card is drawn from the box at random. Find the probability that the number on the card is:
a) a prime number;
b) an odd number;
c) a number divisible by 4.`,
      `There are 11 cards.
a) 23, 29: 2/11.
b) 21, 23, 25, 27, 29: 5/11.
c) 20, 24, 28: 3/11.`],
    ["8.6", `An has 10 cards; each card shows one letter of the word "CALCULATOR". An draws one card at random. Find the probability that the card shows:
a) the letter C;
b) the letter O or the letter T.`,
      `a) 2/10 = 1/5.
b) 2/10 = 1/5.`],
    ["8.7", `A group of 40 people consists of 10 men, 8 women, 14 boys and 8 girls. One person in the group is chosen at random. Find the probability of choosing:
a) a male person;
b) a woman or a boy.`,
      `a) (10 + 14)/40 = 3/5.
b) (8 + 14)/40 = 11/20.`],
    ["8.8", `A box contains 48 balls numbered from 1 to 48. One ball is taken from the box at random. Find the probabilities of the following events:
a) E: "The number on the ball is a multiple of both 4 and 6";
b) F: "The number on the ball is a multiple of 4 or a multiple of 6".`,
      `a) 12, 24, 36, 48: 4/48 = 1/12.
b) There are 12 multiples of 4 and 8 multiples of 6, and 4 numbers are both: (12 + 8 − 4)/48 = 16/48 = 1/3.`],
    ["8.9", `A bag contains sweets of the same mass and size: 8 red sweets, 5 green sweets, 3 yellow sweets and 4 black sweets. One sweet is taken from the bag at random. Find the probabilities of the following events:
a) E: "The sweet is red or yellow";
b) F: "The sweet is black or green";
c) G: "The sweet is not black".`,
      `There are 20 sweets.
a) 11/20.
b) 9/20.
c) 16/20 = 4/5.`],
    ["8.10", `A box contains 30 marbles of the same mass and size: some are red, some are blue and the rest are black. One marble is taken from the box at random. The probabilities of taking a red marble and a blue marble are 1/3 and 1/5. Find the number of black marbles in the box.`,
      `Red: 30 · 1/3 = 10; blue: 30 · 1/5 = 6; black: 30 − 10 − 6 = 14 marbles.`],
    ["8.11", `A bag contains some cards numbered 1, 2, 3, 4. One card is drawn from the bag at random. The probability of drawing a card with the number 3 is three times the probability of drawing a card with the number 1; the probability of drawing a card with the number 2 is twice the probability of drawing a card with the number 3; and the probability of drawing a card with the number 2 equals the probability of drawing a card with the number 4. Find the probability of drawing a card with a prime number.`,
      `Let the probability of drawing a 1 be p. Then the probabilities of 3, 2 and 4 are 3p, 6p and 6p.
p + 6p + 3p + 6p = 1, so p = 1/16.
The prime numbers are 2 and 3: 6p + 3p = 9/16.`],
  ]);

  add("lesson-32", "Lesson 32: The Relation Between Experimental Probability and Probability. Applications", [
    ["8.12", [`In a game, the player rolls two dice at the same time in each round. The player wins if the total number of dots on the two dice is a multiple of 3. A player played 100 rounds, and the results are recorded in the table below:`, `Find the experimental probability of the event A: "The player wins a round".`],
      `The player wins when the total is 3, 6, 9 or 12: (5 + 13 + 10 + 4)/100 = 32/100 = 0.32.`],
    ["8.13", [`An electronics shop recorded the numbers of items it sold last year in the table below:`, `a) Find the experimental probability of selling each kind of item.
b) Suppose that next year the shop sells 8 400 items in total. Predict how many of them are TVs, and how many are fridges, fans or air conditioners.`],
      `a) The shop sold 7 000 items. TV: 12/35 ≈ 34.3%; fridge: 3/7 ≈ 42.9%; phone: 9/70 ≈ 12.9%; computer: 9/140 ≈ 6.4%; fan: 3/140 ≈ 2.1%; air conditioner: 1/70 ≈ 1.4%.
b) TVs: 8 400 · 12/35 = 2 880. Fridges, fans or air conditioners: 8 400 · (3 000 + 150 + 100)/(7 000) = 3 900.`],
    ["8.14", [`The data on 2 000 traffic accidents in a city are given in the table below:`, `Find the experimental probabilities of the following events:
a) E: "An accident involves a car";
b) F: "An accident involves a motorbike or a bicycle";
c) G: "An accident involves a bicycle, another vehicle or walking".`],
      `a) 420/(2 000) = 0.21.
b) (1 460 + 70)/(2 000) = 0.765.
c) (70 + 50)/(2 000) = 0.06.`],
    ["8.15", [`Last month, 4 000 people made a short visit to country X. The customs office recorded the purposes of their visits in the table below:`, `a) Find the experimental probability (as a percentage) that a visitor came for: business; tourism; working or studying; business or a conference.
b) Next month, 2 600 people are expected to make a short visit to country X. Predict how many of them will come for tourism, and how many will come for business, working or studying.`],
      `a) Business: 10%; tourism: 50%; working or studying: 7%; business or a conference: 13%.
b) Tourism: 2 600 · 50% = 1 300 people. Business, working or studying: 2 600 · 17% = 442 people.`],
    ["8.16", `A camera on road X recorded traffic jams in the morning rush hour (from 7:30 to 8:00) on 219 out of 365 consecutive days. Based on these data, predict on about how many days in the next 100 days there will be traffic jams in the morning rush hour on road X.`,
      `219/365 = 0.6, so about 100 · 0.6 = 60 days.`],
  ]);

  add("chapter-8-review", "Chapter VIII: Review", [
    ["1", `A two-digit number is chosen at random. The probability that it is a perfect square is
(A) 1/15;
(B) 1/16;
(C) 1/14;
(D) 2/31.`, `(A) 1/15: there are 90 two-digit numbers and 6 perfect squares (16, 25, 36, 49, 64, 81).`],
    ["2", `Use the following data to answer questions 2 and 3. Class 8B has 40 students, 16 of whom are boys. The class goes on a trip by plane. At check-in, 5 boys check in luggage and 9 girls do not check in luggage. One student of the class is chosen at random.
The probability of choosing a girl who checks in luggage is
(A) 3/8;
(B) 3/5;
(C) 8/21;
(D) 9/23.`, `(A) 3/8: 24 − 9 = 15 girls check in luggage, and 15/40 = 3/8.`],
    ["3", `The probability of choosing a student who does not check in luggage is
(A) 11/20;
(B) 1/2;
(C) 13/21;
(D) 10/19.`, `(B) 1/2: 11 boys and 9 girls do not check in luggage, and 20/40 = 1/2.`],
    ["4", `Use the following data to answer questions 4 to 8. A bag contains marbles of the same mass and size: 24 red, 60 purple, 10 yellow, 8 white and 18 black marbles. One marble is taken from the bag at random.
The probability of taking a purple marble is
(A) 1/2;
(B) 20/39;
(C) 63/118;
(D) 65/118.`, `(A) 1/2: 60/120.`],
    ["5", `The probability of taking a white marble is
(A) 1/15;
(B) 1/13;
(C) 13/118;
(D) 15/118.`, `(A) 1/15: 8/120.`],
    ["6", `The probability of taking a white or a black marble is
(A) 13/60;
(B) 19/119;
(C) 7/39;
(D) 20/119.`, `(A) 13/60: 26/120.`],
    ["7", `Take 2 red marbles and 1 white marble out of the bag. Then choose one marble from the bag at random. The probability of choosing a marble that is not yellow is
(A) 107/117;
(B) 109/115;
(C) 103/115;
(D) 53/57.`, `(A) 107/117: 117 marbles are left, and 10 of them are yellow.`],
    ["8", `Instead, put 2 more red marbles and 1 more white marble into the original bag. Then choose one marble at random. The probability of choosing a marble that is not red is
(A) 23/30;
(B) 91/120;
(C) 93/121;
(D) 97/123.`, `(D) 97/123: there are 123 marbles, and 26 of them are red.`],
    ["8.17", `A deck of playing cards has 52 cards in four suits: diamonds (red), hearts (red), spades (black) and clubs (black). Each suit has 13 cards: 2, 3, 4, 5, 6, 7, 8, 9, 10, J, Q, K, A. One card is drawn at random. Find the probabilities of the following events:
a) A: "The card is black";
b) B: "The card is a red A";
c) C: "The card is a 3";
d) D: "The card is a diamond";
e) E: "The card is not a spade";
f) F: "The card is a picture card (J, Q or K)".`,
      `a) 26/52 = 1/2.
b) 2/52 = 1/26.
c) 4/52 = 1/13.
d) 13/52 = 1/4.
e) 39/52 = 3/4.
f) 12/52 = 3/13.`],
    ["8.18", `Class 8A has 25 boys and 33 girls. Suppose that at the end of the year, 6 boys and 10 girls move to other classes. One student of class 8A is then chosen at random. Find the probability of choosing a boy.`,
      `19 boys and 23 girls are left, so the probability is 19/42.`],
    ["8.19", `A box contains 60 marbles of the same mass and size in three colours: red, yellow and black. If one marble is taken from the box at random, the probabilities of taking a red marble and a yellow marble are 1/4 and 1/3. Minh puts 20 more red marbles and 10 more yellow marbles into the box and takes 10 black marbles out. Minh then takes one marble from the box at random. Find the probability that it is yellow.`,
      `At first there are 15 red, 20 yellow and 25 black marbles. Afterwards there are 35 red, 30 yellow and 15 black marbles, 80 in total.
The probability is 30/80 = 3/8.`],
    ["8.20", `At first, a restaurant has 60 customers, 35 of whom are men. After an hour, 15 men leave and 20 new women arrive. One customer in the restaurant is chosen at random. Find the probability of choosing a woman.`,
      `There are now 20 men and 25 + 20 = 45 women, so the probability is 45/65 = 9/13.`],
    ["8.21", [`Bình recorded his scores in 50 English tests (the maximum score is 100):`, `Bình will take a test next week. Find the experimental probabilities of the events:
a) A: "Bình scores less than 84";
b) B: "Bình scores from 84 to 95".`],
      `a) 4/50 = 0.08.
b) (6 + 10 + 20)/50 = 0.72.`],
    ["8.22", [`The numbers of traffic accidents in city X in the last 60 days are recorded in the table below:`, `a) Find the experimental probability of the event A: "In city X, there are at most 3 accidents in a day".
b) Find the experimental probability of the event B: "In city X, there are 5 or more accidents in a day".
c) From these data, predict how many of the next 100 days in city X will have at most 3 accidents, and how many will have 5 or more accidents.`],
      `a) (5 + 10 + 14 + 11)/60 = 40/60 = 2/3.
b) (5 + 4 + 2 + 2)/60 = 13/60.
c) About 100 · 2/3 ≈ 67 days with at most 3 accidents, and about 100 · 13/60 ≈ 22 days with 5 or more accidents.`],
    ["8.23", [`A survey of the jobs of 200 people working in education in district X gave the results below:`, `a) One of these people is chosen at random. Find the experimental probabilities of the events A: "The person is a teacher" and B: "The person is office staff".
b) Suppose district X has 1 200 people working in education. Predict how many of them are teachers and how many are office staff.`],
      `a) A: 150/200 = 0.75; B: 30/200 = 0.15.
b) Teachers: 1 200 · 0.75 = 900; office staff: 1 200 · 0.15 = 180.`],
  ]);

  // ── Chapter IX ────────────────────────────────────────────────────────────
  add("lesson-33", "Lesson 33: Similar Triangles", [
    ["9.1", `When we write ΔABC ∽ ΔMNP, which angle of triangle ABC corresponds to the angle PNM of triangle MNP? Write the pairs of equal angles and the pairs of corresponding sides in proportion of the two triangles.`,
      `Angle CBA corresponds to angle PNM.
∠A = ∠M, ∠B = ∠N, ∠C = ∠P; AB/MN = BC/NP = CA/PM.`],
    ["9.2", `Given ΔABC ∽ ΔDEF. Which of the following are written correctly?
(1) ΔBCA ∽ ΔFED;
(2) ΔCAB ∽ ΔEDF;
(3) ΔBAC ∽ ΔEDF;
(4) ΔCBA ∽ ΔFED.`, `(3) and (4).`],
    ["9.3", `For any two triangles ABC and MNP with ΔABC ∽ ΔMNP, which statements below are true?
(1) AB = MN, AC = MP, BC = NP.
(2) ∠A = ∠M, ∠B = ∠N, ∠C = ∠P.
(3) AB/MN = AC/MP = BC/NP.
(4) ∠B = ∠P, ∠C = ∠M, ∠A = ∠N.`, `(2) and (3).`],
    ["9.4", `Given ΔABC ∽ ΔA′B′C′ with ∠A = 70° and ∠B′ = 45°. Find the remaining angles of triangle ABC and triangle A′B′C′.`,
      `∠A′ = ∠A = 70°, ∠B = ∠B′ = 45°, ∠C = ∠C′ = 180° − 70° − 45° = 65°.`],
    ["9.5", `Given ΔABC ∽ ΔMNP with AB = 6 cm, MN = 9 cm, and the perimeter of triangle ABC is 24 cm. What is the ratio of similarity of ΔABC to ΔMNP, and what is the perimeter of triangle MNP?`,
      `The ratio is AB/MN = 6/9 = 2/3. The perimeter of triangle MNP is 24 : 2/3 = 36 (cm).`],
    ["9.6", `Triangle ABC is similar to a triangle whose three vertices are D, E, F. Given that ∠A > ∠B = 60° = ∠D > ∠E, point out the corresponding vertices and write the similarity correctly.`,
      `∠B = ∠D, so B corresponds to D. ∠C is the smallest angle of triangle ABC and ∠E is the smallest angle of the other triangle, so C corresponds to E, and A corresponds to F.
ΔABC ∽ ΔFDE.`],
    ["9.7", `A triangle ABC that is not isosceles is similar to a triangle whose three vertices are M, N, P. Given that AB/NP = AC/PM = BC/MN, point out the corresponding vertices and write the similarity correctly.`,
      `AB and AC correspond to NP and PM, so A corresponds to P. Then B corresponds to N and C corresponds to M.
ΔABC ∽ ΔPNM.`],
    ["9.8", `In the figure, PQ and MN are both parallel to AB. List three pairs of different similar triangles.`,
      `ΔABC ∽ ΔPQC; ΔABC ∽ ΔMNC; ΔPQC ∽ ΔMNC.`],
    ["9.9", `Given a parallelogram ABCD, and E, F the midpoints of AB and AC. Prove that ΔAEF ∽ ΔCDA.`,
      `EF is a midline of triangle ABC, so EF ∥ BC and ΔAEF ∽ ΔABC.
Triangles ABC and CDA are equal (SSS), so ΔABC ∽ ΔCDA. Hence ΔAEF ∽ ΔCDA.`],
    ["9.10", `Triangle ABC is isosceles at vertex A and triangle MNP is isosceles at vertex M. Given that ∠ABC = ∠MNP and BC = 3NP, prove that ΔABC ∽ ΔMNP and find the ratio of similarity.`,
      `Take D on AB and E on AC such that DE ∥ BC and DE = NP. Then ΔABC ∽ ΔADE.
∠ADE = ∠ABC = ∠MNP, ∠AED = ∠ACB = ∠ABC = ∠MNP = ∠MPN and DE = NP, so triangles ADE and MNP are equal (ASA).
Hence ΔABC ∽ ΔMNP with the ratio BC/NP = 3.`],
    ["9.11", `Given a triangle ABC with AB = 6 cm, AC = 12 cm.
a) Take the points M, N on the sides AB, AC such that AM = 4 cm, AN = 8 cm. Prove that ΔAMN ∽ ΔABC and find the ratio of similarity.
b) Take the point P on the side AC such that AP = 3 cm. Prove that ΔAPB ∽ ΔABC.`,
      `a) AM/AB = 4/6 = 2/3 and AN/AC = 8/12 = 2/3, so MN ∥ BC and ΔAMN ∽ ΔABC with the ratio 2/3.
b) Take D on AB with AD = 3 cm and E on AC with AE = 6 cm. AD/AB = AE/AC = 1/2, so DE ∥ BC and ΔADE ∽ ΔABC.
Triangles APB and ADE are equal (SAS: AP = AD, angle A common, AB = AE). Hence ΔAPB ∽ ΔABC.`],
  ]);

  add("lesson-34", "Lesson 34: Three Cases of Similar Triangles", [
    ["9.12", `Are the two triangles with the side lengths below similar? Why?
(1) 3 cm, 4 cm, 6 cm and 6 cm, 8 cm, 12 cm.
(2) 4 cm, 6 cm, 7 cm and 8 cm, 12 cm, 15 cm.
(3) 3 cm, 4 cm, 4 cm and 3 cm, 3 cm, 4 cm.
(4) 5 cm, 5 cm, 5 cm and 2 cm, 2 cm, 2 cm.`,
      `(1) Yes: 3/6 = 4/8 = 6/12.
(2) No: 4/8 = 6/12 ≠ 7/15.
(3) No: 3/3 ≠ 4/3.
(4) Yes: all three ratios are 5/2.`],
    ["9.13", `Two triangles ABC and DEF have perimeters of 18 cm and 24 cm. Given that AB/DE = AC/DF = 3/4, prove that ΔABC ∽ ΔDEF.`,
      `BC/EF = (18 − AB − AC)/(24 − DE − DF). Since 18 = 3/4 · 24, AB = 3/4 DE and AC = 3/4 DF, we get BC = 3/4 EF.
So AB/DE = AC/DF = BC/EF, and ΔABC ∽ ΔDEF (SSS).`],
    ["9.14", `Two triangles ABC and MNP satisfy 2AB = 3AC = 4BC and MN = 12 cm, MP = 8 cm, NP = 6 cm. Prove that ΔABC ∽ ΔMNP.`,
      `Dividing 2AB = 3AC = 4BC by 24 gives AB/12 = AC/8 = BC/6, that is, AB/MN = AC/MP = BC/NP.
So ΔABC ∽ ΔMNP (SSS).`],
    ["9.15", `Given a triangle ABC and a point O inside the triangle. Take the points M, N, P on the rays OA, OB, OC such that OA = 4OM, OB = 4ON, OC = 4OP. Prove that ΔABC ∽ ΔMNP and find the ratio of similarity.`,
      `OM/OA = ON/OB = 1/4, so MN ∥ AB and MN/AB = 1/4. In the same way, NP/BC = MP/AC = 1/4.
So AB/MN = BC/NP = AC/MP = 4, and ΔABC ∽ ΔMNP (SSS) with the ratio 4.`],
    ["9.16", `Given a triangle ABC and the points M, N, P, the midpoints of the sides BC, CA, AB. Prove that ΔABC ∽ ΔMNP and find the ratio of similarity.`,
      `MN, NP, MP are midlines, so MN = AB/2, NP = BC/2, MP = AC/2.
AB/MN = BC/NP = AC/MP = 2, so ΔABC ∽ ΔMNP (SSS) with the ratio 2.`],
    ["9.17", `Given a quadrilateral ABCD with AB = 3 cm, AD = 4.5 cm, BD = 6 cm, BC = 9 cm, CD = 12 cm. Prove that ΔABD ∽ ΔBDC and that AB is parallel to CD.`,
      `AB/BD = 3/6 = 1/2, BD/DC = 6/12 = 1/2, AD/BC = 4.5/9 = 1/2, so ΔABD ∽ ΔBDC (SSS).
Hence ∠ABD = ∠BDC (alternate angles), so AB ∥ CD.`],
    ["9.18", `Triangle ABC has sides AB = 4 cm, BC = 5 cm, CA = 6 cm. Triangle MNP is similar to triangle ABC and its longest side is 12 cm. Find the lengths of the sides MN, MP, NP of triangle MNP.`,
      `With ΔMNP ∽ ΔABC, the longest side MP corresponds to AC, so the ratio is 12/6 = 2.
MN = 8 cm, MP = 12 cm, NP = 10 cm.`],
    ["9.19", `For any two triangles ABC and DEF with AB/EF = BC/DF and ∠ABC = ∠DFE, which statements below are true?
(1) ΔABC ∽ ΔDEF.
(2) ΔCAB ∽ ΔDEF.
(3) ΔABC ∽ ΔEFD.
(4) ΔBCA ∽ ΔEFD.
(5) ΔABC ∽ ΔFDE.
(6) ΔBAC ∽ ΔFED.`, `(2), (3) and (6): A corresponds to E, B to F and C to D.`],
    ["9.20", `For any two triangles ABC and MNP with ∠ABC = ∠NMP and ∠ACB = ∠MNP, which statements below are true?
(1) ΔABC ∽ ΔMNP.
(2) ΔBCA ∽ ΔMNP.
(3) ΔABC ∽ ΔNPM.
(4) ΔCAB ∽ ΔNPM.
(5) ΔABC ∽ ΔPMN.
(6) ΔBAC ∽ ΔMNP.`, `(2), (4) and (5): A corresponds to P, B to M and C to N.`],
    ["9.21", `The points M, N lie on the sides AB, AC of triangle ABC such that AM · AB = AN · AC.
a) Prove that ΔAMN ∽ ΔACB.
b) Let E, F be the midpoints of MN and BC. Prove that ∠EAB = ∠FAC.`,
      `a) AM/AC = AN/AB and angle A is common, so ΔAMN ∽ ΔACB (SAS).
b) From a), ∠AME = ∠ACF and AM/AC = MN/CB = ME/CF (E, F are midpoints), so ΔAME ∽ ΔACF (SAS). Hence ∠EAM = ∠FAC, that is, ∠EAB = ∠FAC.`],
    ["9.22", `Given a triangle ABC and two points P, Q on the rays opposite to the rays AB and AC such that ∠APQ = ∠ACB. Prove that:
a) AP · AB = AQ · AC;
b) ΔAPC ∽ ΔAQB.`,
      `a) ∠PAQ = ∠CAB (vertical angles) and ∠APQ = ∠ACB, so ΔAPQ ∽ ΔACB (AA). Then AP/AC = AQ/AB, that is, AP · AB = AQ · AC.
b) From a), AP/AQ = AC/AB, and ∠PAC = ∠QAB (vertical angles), so ΔAPC ∽ ΔAQB (SAS).`],
    ["9.23", `Given a triangle ABC and two points M, N on the sides AB, AC such that MN is parallel to BC. Let ME and BF be the bisectors of the angles M and B of the triangles AMN and ABC. Prove that:
a) ΔMEN ∽ ΔBFC;
b) AE/AF = MN/BC.`,
      `a) MN ∥ BC, so ∠MNE = ∠BCF and ∠AMN = ∠ABC. Then ∠EMN = (∠AMN)/2 = (∠ABC)/2 = ∠FBC. So ΔMEN ∽ ΔBFC (AA).
b) ∠AME = ∠ABF, so ME ∥ BF and AE/AF = AM/AB. MN ∥ BC gives AM/AB = MN/BC. Hence AE/AF = MN/BC.`],
    ["9.24", `Given a trapezoid ABCD (AB // CD) with AB = 3 cm, BD = 6 cm, CD = 12 cm. Prove that BC = 2AD.`,
      `∠ABD = ∠BDC (alternate angles) and AB/BD = 3/6 = 6/12 = BD/DC, so ΔABD ∽ ΔBDC (SAS).
Hence AD/BC = AB/BD = 1/2, that is, BC = 2AD.`],
    ["9.25", `Given a trapezoid ABCD (AB // CD). AD meets BC at E, and AC meets BD at F.
a) Prove that ΔEAB ∽ ΔEDC and ΔFAB ∽ ΔFCD.
b) Let M, N be the midpoints of AB and CD. Prove that the four points M, N, E, F are collinear.`,
      `a) AB ∥ CD, so the two pairs of triangles are similar.
b) ∠EAM = ∠EDN and EA/ED = AB/DC = AM/DN, so ΔEAM ∽ ΔEDN and ∠AEM = ∠DEN. So E, M, N are collinear.
∠FAM = ∠FCN and FA/FC = AB/CD = AM/CN, so ΔFAM ∽ ΔFCN and ∠AFM = ∠CFN. So M, F, N are collinear.
Hence M, N, E, F are collinear.`],
    ["9.26", `Given a triangle ABC with AB = 6 cm, AC = 12 cm. Take the point D on the side AC such that AD = 3 cm. Prove that ΔABD ∽ ΔACB and BC = 2BD.`,
      `AB/AC = 6/12 = 1/2, AD/AB = 3/6 = 1/2 and angle A is common, so ΔABD ∽ ΔACB (SAS).
Hence BD/CB = 1/2, that is, BC = 2BD.`],
    ["9.27", `Given the quadrilateral ABCD in the figure, with AB = 3 cm, AC = 6 cm, AD = 12 cm, and AC is the bisector of ∠BAD. Prove that CD = 2BC.`,
      `AB/AC = 3/6 = 1/2, AC/AD = 6/12 = 1/2 and ∠BAC = ∠CAD, so ΔABC ∽ ΔACD (SAS).
Hence BC/CD = 1/2, that is, CD = 2BC.`],
    ["9.28", `Given a triangle ABC and a point D on the side AC such that ∠ABD = ∠BCA. Prove that AB² = AD · AC.`,
      `Angle A is common and ∠ABD = ∠ACB, so ΔABD ∽ ΔACB (AA).
Then AB/AC = AD/AB, that is, AB² = AD · AC.`],
    ["9.29", `The points M, N lie on the sides AB, AC of triangle ABC such that ∠ABN = ∠ACM. Let O be the point where BN meets CM. Prove that:
a) AM · AB = AN · AC;
b) OM · OC = ON · OB.`,
      `a) Angle A is common and ∠ABN = ∠ACM, so ΔABN ∽ ΔACM (AA). Then AB/AC = AN/AM, that is, AM · AB = AN · AC.
b) ∠OBM = ∠OCN and ∠BOM = ∠CON, so ΔOBM ∽ ΔOCN (AA). Then OB/OC = OM/ON, that is, OM · OC = ON · OB.`],
    ["9.30", `Given a triangle ABC with AB = 12 cm, AC = 9 cm, BC = 7 cm. On the ray opposite to the ray CA, take the point D such that CD = CB. Prove that:
a) ΔABC ∽ ΔADB;
b) ∠ACB = 2∠ABC.`,
      `a) AD = 9 + 7 = 16 (cm). AB/AD = 12/16 = 3/4, AC/AB = 9/12 = 3/4 and angle A is common, so ΔABC ∽ ΔADB (SAS).
b) From a), ∠ABC = ∠ADB. Triangle CBD is isosceles at C, so ∠ACB = ∠CBD + ∠CDB = 2∠ADB = 2∠ABC.`],
  ]);

  add("lesson-35", "Lesson 35: Pythagoras' Theorem and Its Applications", [
    ["9.31", `Triangle ABC is right-angled at A. Which statements below are true?
(1) AB² + BC² = AC².
(2) AB + BC = AC.
(3) AB² + AC² = BC².
(4) AB + AC = BC.
(5) AC² + BC² = AB².
(6) AC + BC = AB.`, `(3) AB² + AC² = BC².`],
    ["9.32", `Which of the following sets of three lengths are the three sides of a right triangle?
(1) 2 cm, 2 cm, 4 cm.
(2) 2 cm, 2 cm, 2√2 cm.
(3) 3 cm, 6 cm, 45 cm.
(4) 3 cm, 6 cm, √45 cm.
(5) 6 cm, 8 cm, 10 cm.
(6) 4 cm, 9 cm, 13 cm.`,
      `(2), (4) and (5): 2² + 2² = (2√2)²; 3² + 6² = (√45)²; 6² + 8² = 10².`],
    ["9.33", `Find the lengths x, y, z, t in the figure below.`,
      `x = √(3² + 4²) = 5.
y = √(52 − 16) = 6.
z = √(5² + 2²) = √29.
t = √(41 − 25) = 4.`],
    ["9.34", `Triangle ABC is right and isosceles at vertex A, with the altitude AH. Given AB = 6 cm, find the length of the base BC and the altitude AH.`,
      `BC = √(6² + 6²) = 6√2 (cm). AH = BC/2 = 3√2 (cm).`],
    ["9.35", `Find the side length of a rhombus whose two diagonals are 10 cm and 24 cm long.`,
      `√(5² + 12²) = 13 (cm).`],
    ["9.36", `Triangle ABC is right-angled at A, with BC = 39 cm and AB/AC = 5/12. Find the lengths of the sides AB and AC.`,
      `Let AB = 5k and AC = 12k. Then BC = 13k = 39, so k = 3: AB = 15 cm and AC = 36 cm.`],
    ["9.37", `Triangle ABC is right-angled at A. AD is an altitude of the triangle, with BD = 4 cm and CD = 9 cm. Find the lengths of the sides AB, AC and the altitude AD of triangle ABC.`,
      `AB² = AD² + 16, AC² = AD² + 81 and AB² + AC² = 13² = 169. So 2AD² = 72 and AD = 6 cm.
AB = √52 = 2√13 (cm); AC = √117 = 3√13 (cm).`],
    ["9.38", `Find the length of the hypotenuse of a right triangle, given that the ratio of the lengths of the two legs is 5 : 12 and the perimeter of the triangle is 60 cm.`,
      `The sides are 5k, 12k and 13k, so 30k = 60 and k = 2. The hypotenuse is 26 cm.`],
    ["9.39", `Find the area of an isosceles triangle that has two sides with lengths 6 cm and 12 cm.`,
      `The sides are 12 cm, 12 cm and 6 cm (6 cm, 6 cm, 12 cm is not a triangle).
The height to the base is √(12² − 3²) = √135 = 3√15 (cm), so the area is 1/2 · 6 · 3√15 = 9√15 ≈ 34.9 (cm²).`],
    ["9.40", `Find the height and the area of an equilateral triangle with sides of 6 cm.`,
      `The height is √(6² − 3²) = √27 = 3√3 ≈ 5.2 (cm). The area is 1/2 · 6 · 3√3 = 9√3 ≈ 15.6 (cm²).`],
    ["9.41", `A 40-inch flat-screen TV (the diagonal of the screen is 40 inches) has a screen width of 88 cm (1 inch = 2.54 cm). Find the height of the TV screen (round to one decimal place).`,
      `The diagonal is 40 · 2.54 = 101.6 (cm). The height is √(101.6² − 88²) ≈ 50.8 (cm).`],
  ]);

  add("lesson-36", "Lesson 36: Cases of Similar Right Triangles", [
    ["9.42", `Which of the following conditions imply that two right triangles are similar?
(1) An acute angle of one triangle equals an acute angle of the other triangle.
(2) A leg of one triangle equals a leg of the other triangle.
(3) The two legs of one triangle are proportional to the two legs of the other triangle.
(4) An acute angle of one triangle is complementary to an acute angle of the other triangle.
(5) The hypotenuse of one triangle equals the hypotenuse of the other triangle.
(6) A leg and the hypotenuse of one triangle are proportional to a leg and the hypotenuse of the other triangle.`,
      `(1), (3), (4) and (6).`],
    ["9.43", `Triangle ABC is right and isosceles at A, and triangle MNP has MN = MP = 6 cm and NP = 6√2 cm. Prove that ΔABC ∽ ΔMNP.`,
      `MN² + MP² = 72 = NP², so triangle MNP is right and isosceles at M.
∠B = ∠N = 45°, so the two right triangles ABC and MNP are similar.`],
    ["9.44", `List three pairs of similar right triangles in the figure below and explain which case of similar right triangles each pair uses.`,
      `ΔABC ∽ ΔMPN (two legs in proportion: 2/3 = 4/6).
ΔABC ∽ ΔGHK (a leg and the hypotenuse in proportion: AB/GH = BC/HK = 2).
ΔMPN ∽ ΔGHK (two legs in proportion: 3/1 = 6/2).`],
    ["9.45", `Triangle ABC is right-angled at A, with the altitude AH. From H, draw the line HE perpendicular to AB (E on AB). Prove that:
a) ΔABC ∽ ΔHAC and CA² = CH · CB;
b) AH/BC = HE/AB.`,
      `a) The right triangles ABC and HAC have the common angle C, so ΔABC ∽ ΔHAC. Then CA/CH = CB/CA, that is, CA² = CH · CB.
b) ∠EAH = 90° − ∠B = ∠C, so the right triangles EHA and ABC are similar: ΔEHA ∽ ΔABC. Hence AH/BC = HE/AB.`],
    ["9.46", `Triangle ABC is right-angled at A, with the altitude AH. Given AB = 9 cm and AC = 12 cm, find the lengths of BC, AH, BH, CH.`,
      `BC = √(81 + 144) = 15 (cm).
AH = (9 · 12)/15 = 7.2 (cm).
BH = 9²/15 = 5.4 (cm); CH = 15 − 5.4 = 9.6 (cm).`],
    ["9.47", `An acute triangle ABC has the altitudes AD, BE, CF meeting at H. Prove that:
a) HA · HD = HB · HE = HC · HF;
b) ΔAFC ∽ ΔAEB and AF · AB = AE · AC;
c) ΔBDF ∽ ΔEDC and DA is the bisector of ∠EDF.`,
      `a) The right triangles HAE and HBD have ∠AHE = ∠BHD, so ΔHAE ∽ ΔHBD and HA · HD = HB · HE. In the same way, ΔHBF ∽ ΔHCE gives HB · HE = HC · HF.
b) The right triangles AFC and AEB have the common angle A, so ΔAFC ∽ ΔAEB. Then AF/AE = AC/AB, that is, AF · AB = AE · AC.
c) As in b), BD · BC = BF · BA, so BD/BA = BF/BC and ΔBDF ∽ ΔBAC. In the same way, ΔEDC ∽ ΔBAC. Hence ΔBDF ∽ ΔEDC and ∠BDF = ∠EDC. As AD ⊥ BC, ∠FDA = 90° − ∠BDF = 90° − ∠EDC = ∠ADE, so DA is the bisector of ∠EDF.`],
    ["9.48", `An acute triangle ABC has the altitudes AD, BE, CF. Prove that:
a) ΔBDF ∽ ΔBAC and ΔCDE ∽ ΔCAB;
b) BF · BA + CE · CA = BC².`,
      `a) The right triangles BDA and BFC have the common angle B, so BD/BF = BA/BC, that is, BD/BA = BF/BC. With the common angle B, ΔBDF ∽ ΔBAC (SAS). In the same way, ΔCDE ∽ ΔCAB.
b) From a), BF · BA = BD · BC and CE · CA = CD · CB. Adding: BF · BA + CE · CA = BC(BD + CD) = BC².`],
    ["9.49", `Triangle ABC is right-angled at A, with the altitude AH. Let M be a point on the side BC (M between C and H). The line through M perpendicular to BC meets AC at N and the ray opposite to the ray AB at P. Prove that:
a) ΔANP ∽ ΔHBA and ΔMCN ∽ ΔMPB;
b) MB/MC · NC/NA · PA/PB = 1.`,
      `a) ∠APN = ∠BPM = 90° − ∠B = ∠HAB, so the right triangles ANP and HBA are similar: ΔANP ∽ ΔHBA.
∠MCN = 90° − ∠B = ∠MPB, so the right triangles MCN and MPB are similar: ΔMCN ∽ ΔMPB.
b) From ΔMCN ∽ ΔMPB: NC/PB = MC/MP. The right triangles ANP and MBP have the common angle P, so PA/MP = NA/MB, that is, PA · MB = MP · NA.
Hence MB/MC · NC/NA · PA/PB = (MB · PA)/(MC · NA) · MC/MP = (MP · NA)/(NA · MP) = 1.`],
    ["9.50", `Given the quadrilateral ABCD in the figure, with ∠BAD = ∠BDC = 90°, AD = 8 cm, BD = 12 cm and BC = 18 cm. Prove that BC // AD.`,
      `AD/DB = 8/12 = 2/3 and DB/BC = 12/18 = 2/3, so the right triangles ADB and DBC are similar (a leg and the hypotenuse): ΔADB ∽ ΔDBC.
Hence ∠ADB = ∠DBC (alternate angles), so BC ∥ AD.`],
    ["9.51", `Triangle ABC is right-angled at A, with the altitude AH. Let M, N be the feet of the perpendiculars from H to AB and AC. Prove that:
a) AM · AB = AH² and AM · AB = AN · AC;
b) ΔAMN ∽ ΔACB.`,
      `a) The right triangles AMH and AHB have the common angle at A, so ΔAMH ∽ ΔAHB and AM/AH = AH/AB, that is, AM · AB = AH². In the same way, AN · AC = AH². Hence AM · AB = AN · AC.
b) From a), AM/AC = AN/AB, so the right triangles AMN and ACB are similar: ΔAMN ∽ ΔACB.`],
    ["9.52", `ABC and A′B′C′ are right triangles at vertices A and A′. Let M, M′ be the midpoints of AC and A′C′. Prove that:
a) BC² + 3BA² = 4BM² and B′C′² + 3B′A′² = 4B′M′²;
b) if BC/BM = (B′C′)/(B′M′), then ΔABC ∽ ΔA′B′C′.`,
      `a) BM² = BA² + AM² = BA² + (AC²)/4, so 4BM² = 4BA² + AC² = 3BA² + (BA² + AC²) = 3BA² + BC². The same works for triangle A′B′C′.
b) Let k = BC/BM = (B′C′)/(B′M′). From a), 3BA² = 4BM² − BC² = (4/(k²) − 1)BC², and 3B′A′² = (4/(k²) − 1)B′C′². So BA/BC = (B′A′)/(B′C′), and the right triangles are similar (a leg and the hypotenuse): ΔABC ∽ ΔA′B′C′.`],
    ["9.53", `Given a square ABCD and M, N the midpoints of AB and BC. Let O be the point where CM meets DN.
a) Prove that CM ⊥ DN.
b) Given AB = 6 cm, find the area of triangle ONC.`,
      `a) The right triangles BCM and CDN are equal (BC = CD, BM = CN), so ∠BCM = ∠CDN. Then ∠OCN + ∠ONC = ∠CDN + ∠CND = 90°, so CM ⊥ DN.
b) CN = 3 cm, DN² = 36 + 9 = 45, and the area of triangle CND is 1/2 · 3 · 6 = 9 (cm²).
ΔONC ∽ ΔCND with the ratio CN/DN, so the area of triangle ONC is 9 · 9/45 = 1.8 (cm²).`],
  ]);

  add("lesson-37", "Lesson 37: Similar Figures", [
    ["9.54", `Draw the figure that is homothetic (similar in perspective) to the segment AB with the centre A and the ratio of similarity 2.`,
      `The segment AB′, where B′ is on the ray AB and AB′ = 2AB.`, GRID],
    ["9.55", `Take a point O outside a segment AB. Draw the figure that is homothetic to the segment AB with the centre O and the ratio of similarity 3.`,
      `The segment A′B′, where A′ is on the ray OA with OA′ = 3OA and B′ is on the ray OB with OB′ = 3OB. Then A′B′ ∥ AB and A′B′ = 3AB.`, GRID],
    ["9.56", `Take a point O inside a triangle ABC. Draw the figure that is homothetic to the triangle ABC with the centre O and the ratio of similarity 3.`,
      `The triangle A′B′C′, where A′, B′, C′ are on the rays OA, OB, OC with OA′ = 3OA, OB′ = 3OB, OC′ = 3OC.`, GRID],
    ["9.57", `Which pairs of squares below are homothetic figures?`,
      `Pair 2 and pair 3. (In pair 1 the sides of the two squares are not parallel.)`],
    ["9.58", `Which pairs of figures below are similar figures?
(1) Two regular hexagons of different sizes.
(2) Two arrows of different shapes.
(3) Two right isosceles triangles of different sizes.
(4) An oval (ellipse) and a circle.`, `(1) and (3).`],
    ["9.59", `Which of the following sentences are true?
(1) Two isosceles triangles with a pair of equal angles are similar.
(2) Any two equilateral triangles are similar.
(3) Any two equilateral triangles are homothetic.
(4) Any two regular hexagons are homothetic.
(5) Any two squares are similar.
(6) Any two parallelograms are similar.`, `(2) and (5).`],
    ["9.60", `Which of the following sentences are true?
(1) Two equal figures are homothetic to each other.
(2) Two homothetic figures are similar to each other.
(3) Two equal figures are similar to each other.
(4) Two figures similar to the same figure are similar to each other.
(5) Two enlargements of the same figure are equal.
(6) Two reductions of the same figure are similar to each other.`, `(2), (3), (4) and (6).`],
  ]);

  add("chapter-9-review", "Chapter IX: Review", [
    ["1", `Which sentence below is false?
(A) Two triangles whose corresponding sides are in proportion have equal corresponding angles.
(B) Two triangles with two pairs of equal corresponding angles have corresponding sides in proportion.
(C) Two triangles with one pair of equal corresponding angles and two pairs of corresponding sides in proportion are similar.
(D) Two triangles that are similar to the same triangle with the same ratio of similarity are equal.`,
      `(C): the equal angles must be between the two pairs of sides in proportion.`],
    ["2", `Which set of three lengths below is not the three sides of a right triangle?
(A) √3 cm, √3 cm, √6 cm;
(B) 1 cm, 1 cm, 1/√2 cm;
(C) 3 cm, 6 cm, √45 cm;
(D) 6 cm, 8 cm, 10 cm.`, `(B) 1 cm, 1 cm, 1/√2 cm.`],
    ["9.61", `Given ΔABC ∽ ΔMNP with ∠A = 70°, ∠N = 50°. Find the remaining angles of the two triangles ABC and MNP.`,
      `∠M = ∠A = 70°, ∠B = ∠N = 50°, ∠C = ∠P = 60°.`],
    ["9.62", `Given ΔABC ∽ ΔMNP with AB = 4 cm, AC = 5 cm, BC = 6 cm. The perimeter of triangle MNP is 45 cm. Find the sides of triangle MNP and the ratio of similarity of triangle ABC to triangle MNP.`,
      `The perimeter of triangle ABC is 15 cm, so the ratio is 15/45 = 1/3.
MN = 12 cm, MP = 15 cm, NP = 18 cm.`],
    ["9.63", `Triangle ABC has AB = √45 cm and AC = 2BC. Find the lengths of the two sides AC and BC so that ABC is a right triangle.`,
      `BC is not the longest side, so there are two cases.
If AB is the hypotenuse: AC² + BC² = 5BC² = 45, so BC = 3 cm and AC = 6 cm.
If AC is the hypotenuse: 4BC² = BC² + 45, so BC = √15 cm and AC = 2√15 cm.`],
    ["9.64", `Given a triangle ABC with AB > AC. Take the point D on the side AB such that AD = AC. Through D, draw the line parallel to BC; it meets AC at E. Through E, draw the line parallel to CD; it meets AB at F. Prove that:
a) AD² = AF · AB;
b) ΔACF ∽ ΔABC.`,
      `a) DE ∥ BC gives AD/AB = AE/AC. EF ∥ CD gives AF/AD = AE/AC. So AD/AB = AF/AD, that is, AD² = AF · AB.
b) AC = AD, so AC² = AF · AB, that is, AC/AB = AF/AC. With the common angle A, ΔACF ∽ ΔABC (SAS).`],
    ["9.65", `Triangle ABC is right-angled at A (AC > AB), and AD is the bisector of angle A (D on BC). Through D, draw the line perpendicular to BC; it meets the side AC at E and the ray BA at F. Prove that:
a) ΔBDF ∽ ΔEDC;
b) DB = DE.`,
      `a) The triangles BDF and EDC are right at D, and ∠BFD = 90° − ∠B = ∠ECD, so ΔBDF ∽ ΔEDC.
b) The right triangles DEC and ABC have the common angle C, so ΔDEC ∽ ΔABC and DE/AB = DC/AC. AD is the bisector of angle A, so DB/AB = DC/AC. Hence DB = DE.`],
    ["9.66", `Triangle ABC is right-angled at A with the altitude AH.
a) Given AB = 6 cm and AC = 8 cm, find the lengths of AH, BH, CH.
b) Let M, N be the feet of the perpendiculars from H to AB and AC. Prove that ΔHMN ∽ ΔABC.`,
      `a) BC = 10 cm. AH = (6 · 8)/10 = 4.8 (cm); BH = 6²/10 = 3.6 (cm); CH = 10 − 3.6 = 6.4 (cm).
b) AMHN is a rectangle, so ∠MHN = 90° and ∠HMN = ∠HAN = 90° − ∠C = ∠B. Hence the right triangles HMN and ABC are similar: ΔHMN ∽ ΔABC.`],
    ["9.67", `Triangle ABC is right-angled at A with the altitude AH. Let M, N, P be the midpoints of HA, HB, HC. Prove that:
a) ΔMNP ∽ ΔABC and find the ratio of similarity;
b) ΔABN ∽ ΔCAM and ΔACP ∽ ΔBAM;
c) AN ⊥ CM and AP ⊥ BM.`,
      `a) MN, NP, MP are midlines of triangles HAB, HBC, HAC, so MN/AB = NP/BC = MP/AC = 1/2. Hence ΔMNP ∽ ΔABC with the ratio 1/2.
b) ΔHBA ∽ ΔHAC, so AB/CA = HB/HA = BN/AM, and ∠ABN = ∠CAM (both equal 90° − ∠C). So ΔABN ∽ ΔCAM (SAS). In the same way, AC/BA = HC/HA = CP/AM and ∠ACP = ∠BAM, so ΔACP ∽ ΔBAM.
c) From b), ∠BAN = ∠ACM, so ∠ACM + ∠CAN = ∠BAN + ∠CAN = 90° and AN ⊥ CM. In the same way, ∠CAP = ∠ABM gives AP ⊥ BM.`],
    ["9.68", `Triangle ABC is right-angled at A with the altitude AH. Let M, N be the midpoints of AH and AB. Prove that ΔCAM ∽ ΔCBN and ΔCHM ∽ ΔCAN.`,
      `ΔHAC ∽ ΔABC (right triangles with the common angle C), so CA/CB = HA/AB = CH/CA.
AM = HA/2 and BN = AB/2, so CA/CB = AM/BN. With ∠CAM = ∠CBN, ΔCAM ∽ ΔCBN (SAS).
HM = HA/2 and AN = AB/2, so CH/CA = HM/AN. With ∠CHM = ∠CAN = 90°, ΔCHM ∽ ΔCAN (SAS).`],
    ["9.69", `Copy the figure into your notebook and draw the quadrilateral A′B′C′D′ that is homothetic to the quadrilateral ABCD with the ratio of similarity 3/2 and the centre O.`,
      `Take A′, B′, C′, D′ on the rays OA, OB, OC, OD such that OA′ = 3/2 OA, OB′ = 3/2 OB, OC′ = 3/2 OC, OD′ = 3/2 OD.
Counting squares from O: A′ is 6 right and 6 up; B′ is 6 right; C′ is 9 right and 3 down; D′ is 13.5 right and 3 up.`, GRID],
  ]);

  // ── Chapter X ─────────────────────────────────────────────────────────────
  add("lesson-38", "Lesson 38: Regular Triangular Pyramids", [
    ["10.1", `Name the apex, the lateral edges, the lateral faces, the base, the height and a slant height of the regular triangular pyramid in the figure.`,
      `Apex: D. Lateral edges: DH, DK, DQ. Lateral faces: DHK, DKQ, DHQ. Base: HKQ.
Height: the segment from D perpendicular to the base, to the centre of triangle HKQ.
A slant height: the segment from D to the midpoint of HQ.`],
    ["10.2", `Given the regular triangular pyramid S.MNE with the lateral edge SM = 12 cm and the base edge MN = 6 cm. Find:
a) the lateral faces and the base of the pyramid;
b) the lengths of the other lateral edges and base edges.`,
      `a) Lateral faces: SMN, SNE, SME. Base: MNE.
b) SN = SE = 12 cm; NE = ME = 6 cm.`],
    ["10.3", `For the Mid-Autumn Festival, Khôi plans to make a lantern in the shape of a regular triangular pyramid. The base edge is 24 cm and the height of each lateral face (the slant height) is 30 cm. How many square metres of coloured paper does Khôi need to cover all the lateral faces of the lantern exactly (ignore the folds)?`,
      `Half the base perimeter is 3 · 24 : 2 = 36 (cm). The lateral area is 36 · 30 = 1 080 (cm²) = 0.108 (m²).`],
    ["10.4", `A decorative wooden block has the shape of a regular triangular pyramid. Its base area is 54 cm² and its height is 10 cm. What is the volume of the block?`,
      `1/3 · 54 · 10 = 180 (cm³).`],
    ["10.5", `A piece of cardboard in the shape of an equilateral triangle with sides of 12 cm is folded along the dashed lines (see the figure) to make a regular triangular pyramid. Find the lateral area of the pyramid.`,
      `Each face is an equilateral triangle with sides of 6 cm. Its height is √(6² − 3²) = √27 ≈ 5.2 (cm).
The lateral area is 3 · 1/2 · 6 · √27 = 27√3 ≈ 46.8 (cm²).`],
    ["10.6", `A toy has the shape of a regular triangular pyramid. All the edges of the pyramid are 6 cm long, and the height of each face (from the top to the base edge) is 5.2 cm. Find the area of paper needed to cover the four faces of this toy (ignore the joins).`,
      `4 · 1/2 · 6 · 5.2 = 62.4 (cm²).`],
    ["10.7", `Given the regular triangular pyramid S.MNP with base edge 6 cm and height 9 cm (see the figure). Find the volume of the pyramid S.MNP. Use √27 ≈ 5.2.`,
      `The height of the base triangle is √(6² − 3²) = √27 ≈ 5.2 (cm), so the base area is 1/2 · 6 · 5.2 = 15.6 (cm²).
The volume is 1/3 · 15.6 · 9 = 46.8 (cm³).`],
  ]);

  add("lesson-39", "Lesson 39: Regular Square Pyramids", [
    ["10.8", `Name the apex, the lateral edges, the lateral faces, the base, the height and a slant height of the regular square pyramid S.PQEF in the figure.`,
      `Apex: S. Lateral edges: SP, SQ, SE, SF. Lateral faces: SPQ, SQE, SEF, SFP. Base: the square PQEF.
Height: the segment from S to the point where PE and QF meet.
A slant height: the segment from S to the midpoint of QE.`],
    ["10.9", `Copy the table below into your notebook and fill in the empty cells.`,
      `Regular triangular pyramid: base – equilateral triangle; lateral face – isosceles triangle; 3 base edges; 3 lateral edges; 4 faces.
Regular square pyramid: base – square; lateral face – isosceles triangle; 4 base edges; 4 lateral edges; 5 faces.`],
    ["10.10", `Given the regular square pyramid S.HKIJ with lateral edge SI = 12 cm and base edge HK = 9 cm. Find:
a) the lateral faces and the base of the pyramid;
b) the lengths of the other lateral edges and base edges.`,
      `a) Lateral faces: SHK, SKI, SIJ, SJH. Base: the square HKIJ.
b) SH = SK = SJ = 12 cm; KI = IJ = JH = 9 cm.`],
    ["10.11", `Given the regular square pyramid D.ABCE with base edge 8 cm and slant height 5 cm (see the figure).
a) Find the lateral area of the pyramid.
b) Find the total surface area of the pyramid.`,
      `a) (4 · 8)/2 · 5 = 80 (cm²).
b) 80 + 8² = 144 (cm²).`],
    ["10.12", `After cutting and folding the piece of cardboard in the figure, we get a regular square pyramid. Find the total surface area of the pyramid.`,
      `The base edge is 10 cm and the slant height is 12 cm. The total surface area is (4 · 10)/2 · 12 + 10² = 340 (cm²).`],
    ["10.13", `Thu plans to make a lantern in the shape of a regular square pyramid with base edge 30 cm and height 40 cm. What is the volume of this lantern?`,
      `1/3 · 30² · 40 = 12 000 (cm³).`],
    ["10.14", `A regular square pyramid has a height of 15 cm and a base perimeter of 36 cm. What is the volume of this pyramid?`,
      `The base edge is 36 : 4 = 9 (cm). The volume is 1/3 · 9² · 15 = 405 (cm³).`],
    ["10.15", `Find the lateral area of the regular square pyramid S.ABCD in the figure, with lateral edge 5 cm and base edge 6 cm.`,
      `The slant height is √(5² − 3²) = 4 (cm). The lateral area is (4 · 6)/2 · 4 = 48 (cm²).`],
  ]);

  add("chapter-10-review", "Chapter X: Review", [
    ["1", `The lateral area of a regular triangular pyramid or a regular square pyramid equals:
(A) the product of half the base perimeter and the height of the pyramid;
(B) the product of half the base perimeter and the slant height;
(C) the product of the base perimeter and the slant height;
(D) the sum of the base perimeter and the slant height.`, `(B) the product of half the base perimeter and the slant height.`],
    ["2", `A regular triangular pyramid has height h and volume V. Its base area S is:
(A) S = h/V;
(B) S = V/h;
(C) S = 3V/h;
(D) S = 3h/V.`, `(C) S = 3V/h.`],
    ["3", `The total number of lateral edges and base edges of a regular square pyramid is:
(A) 4;
(B) 6;
(C) 8;
(D) 10.`, `(C) 8.`],
    ["4", `The base of a regular square pyramid is:
(A) an equilateral triangle;
(B) a parallelogram;
(C) an isosceles triangle;
(D) a square.`, `(D) a square.`],
    ["5", `A regular triangular pyramid has a base area of 6 cm² and a volume of 12 cm³. Its height is:
(A) 2 cm;
(B) 6 cm;
(C) 4 cm;
(D) 3 cm.`, `(B) 6 cm: 3 · 12 : 6.`],
    ["6", `A lantern has the shape of a regular square pyramid with base edge 20 cm and slant height 15 cm. The area of paper needed to cover its four lateral faces (ignore the joins) is:
(A) 300 cm²;
(B) 600 cm²;
(C) 1 200 cm²;
(D) 400 cm².`, `(B) 600 cm²: (4 · 20)/2 · 15.`],
    ["7", `The volume of the regular square pyramid S.MNPQ in the figure (base edge 9 cm, height 10 cm) is:
(A) 810 cm³;
(B) 270 cm³;
(C) 90 cm³;
(D) 30 cm³.`, `(B) 270 cm³: 1/3 · 9² · 10.`],
    ["8", `A piece of cardboard in the shape of an equilateral triangle with sides of 8 cm is folded along the dashed lines to make a regular triangular pyramid (see the figure). The lateral edge of this pyramid is:
(A) 8 cm;
(B) 4 cm;
(C) 12 cm;
(D) 2√3 cm.`, `(B) 4 cm.`],
    ["9", `A regular square pyramid has a volume of 100 cm³ and a height of 12 cm. The length of its base edge is:
(A) 10 cm;
(B) 5 cm;
(C) 25 cm;
(D) 15 cm.`, `(B) 5 cm: the base area is 3 · 100 : 12 = 25 (cm²).`],
    ["10", `A wooden block (see the figure) has a cube base with edges of 6 cm and a regular square pyramid on top. The total height of the block is 10 cm. The volume of the block is:
(A) 264 cm³;
(B) 360 cm³;
(C) 48 cm³;
(D) 312 cm³.`, `(A) 264 cm³: 6³ + 1/3 · 6² · (10 − 6) = 216 + 48.`],
    ["10.16", `Given the regular triangular pyramid S.ABC with base edge 6 cm and height 10 cm (see the figure). Find the volume of the pyramid. Use √27 ≈ 5.2.`,
      `The height of the base triangle is √27 ≈ 5.2 (cm), so the base area is 1/2 · 6 · 5.2 = 15.6 (cm²).
The volume is 1/3 · 15.6 · 10 = 52 (cm³).`],
    ["10.17", `Given the regular triangular pyramid A.BCD with base edge 10 cm and lateral edge 13 cm (see the figure). Find the lateral area of the pyramid.`,
      `The slant height is √(13² − 5²) = 12 (cm). The lateral area is (3 · 10)/2 · 12 = 180 (cm²).`],
    ["10.18", `The regular square pyramid S.ABCD has a volume of 200 cm³. Let M, N, P, Q be the midpoints of AB, BC, CD, DA (see the figure). Find the volume of the pyramid S.MNPQ.`,
      `The area of the square MNPQ is half the area of the square ABCD, and the two pyramids have the same height. So the volume of S.MNPQ is 200 : 2 = 100 (cm³).`],
    ["10.19", `A toy tent for children is made of a cube with edges of 1.5 m and a roof in the shape of a regular square pyramid with base edge 1.5 m and slant height 1 m (see the figure). Find the area of fabric needed to cover the roof and the four side walls of the tent (ignore the joins).`,
      `The four walls: 4 · 1.5² = 9 (m²). The roof: (4 · 1.5)/2 · 1 = 3 (m²). In total: 12 m².`],
    ["10.20", `A wooden toy is made of two regular square pyramids. The base edge of each pyramid is 8 cm and its slant height is 5 cm (see the figure). The outside of the toy is painted. What is the area to be painted, in square centimetres?`,
      `The lateral area of each pyramid is (4 · 8)/2 · 5 = 80 (cm²). The area to be painted is 2 · 80 = 160 (cm²).`],
  ]);
})();
