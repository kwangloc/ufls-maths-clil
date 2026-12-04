// Grade 8 interactive worksheets, Chapters I-V. The wording follows the PDFs in
// src/pages/worksheet/grade-8/. Each row: [number, prompt, answer, drawing?].
// A prompt given as [before, after] puts "after" below the question's picture.
// "a/b" is shown as a stacked fraction (worksheet-fractions.js): put brackets
// around longer parts, and a space after it ("2/7 x³").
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

  // ── Chapter I ─────────────────────────────────────────────────────────────
  add("lesson-1", "Lesson 1: Monomials", [
    ["1.1", `Given the following expressions:
−xy3y;   (1 + √3)x²y;   x + 2;   (1 − √3)xyx;   2.5xy²;   y/x;   (−x)1.5y².
a) Which of the given expressions are monomials?
b) Find the monomials that are already in simplified form, and simplify the other monomials.
c) Put the (simplified) monomials into groups so that similar monomials are in the same group and two monomials that are not similar are in different groups. Find the sum of the monomials in each group.`,
      `a) All of them except x + 2 and y/x.
b) Already simplified: (1 + √3)x²y and 2.5xy². The others: −xy3y = −3xy²; (1 − √3)xyx = (1 − √3)x²y; (−x)1.5y² = −1.5xy².
c) Group 1: (1 + √3)x²y and (1 − √3)x²y, with the sum 2x²y. Group 2: −3xy², 2.5xy² and −1.5xy², with the sum −2xy².`],
    ["1.2", `Simplify each monomial below, then find its coefficient and its degree:
2xy²x³√3;   −2.5xz(−4)yz;   x(2 + π)xy;   (yx²)/4 yz².`,
      `2xy²x³√3 = 2√3 x⁴y²: coefficient 2√3, degree 6.
−2.5xz(−4)yz = 10xyz²: coefficient 10, degree 4.
x(2 + π)xy = (2 + π)x²y: coefficient 2 + π, degree 3.
(yx²)/4 yz² = 1/4 x²y²z²: coefficient 1/4, degree 6.`],
    ["1.3", `Simplify each monomial, then find its value at the given values of the variables:
a) M = 1/2 x²y(−6)y when x = √3, y = √2;
b) N = xy√3 x² when x = −2, y = √3.`,
      `a) M = −3x²y² = −3 · 3 · 2 = −18.
b) N = √3 x³y = √3 · (−8) · √3 = −24.`],
    ["1.4", `Given the monomial M = −2/7 x³yz².
a) Find the monomial that is similar to M and has the coefficient 1 + √2.
b) Find the monomial in the three variables x, y, z that has the same degree as M and has the coefficient 1 − √2, knowing that the exponents of y and z are 2 and 1.`,
      `a) (1 + √2)x³yz².
b) M has degree 6, so the exponent of x is 6 − 2 − 1 = 3: (1 − √2)x³y²z.`],
    ["1.5", `a) Find the monomial A, given that A − x²yz = 5x²yz.
b) Find the monomial B, given that 3xy²z − B = 5xy²z.`,
      `a) A = 5x²yz + x²yz = 6x²yz.
b) B = 3xy²z − 5xy²z = −2xy²z.`],
    ["1.6", `Find the value of the sum of the four monomials below when x = −4, y = 7:
9x³y²;   −5/8 x³y²;   −10x³y²;   13/8 x³y².`,
      `The sum is (9 − 5/8 − 10 + 13/8)x³y² = 0 · x³y² = 0, so its value is 0.`],
  ]);

  add("lesson-2", "Lesson 2: Polynomials", [
    ["1.7", `Which of the following expressions are polynomials?
2x²y − 1/√3 xy² + 0.3xy − 2;   xy + y/x;   π;   1/(x + y²);   −1.5 + x.`,
      `2x²y − 1/√3 xy² + 0.3xy − 2;   π;   −1.5 + x.`],
    ["1.8", `Given the polynomial M = x³ − 3xy + 2xyz − 5xy² + 4x²y − 5xyz + 6xy² − 2xy.
a) Simplify the polynomial M.
b) Find the terms of degree 3 in the simplified form of M.`,
      `a) M = x³ + 4x²y + xy² − 3xyz − 5xy.
b) x³; 4x²y; xy²; −3xyz.`],
    ["1.9", `Write a simplified polynomial P in the two variables x and y that satisfies these conditions: P has 4 terms; all the terms of P have the coefficient 1 and the degree 3.`,
      `P = x³ + x²y + xy² + y³.`],
    ["1.10", `Write a simplified polynomial Q in the three variables x, y, z that satisfies these conditions: Q has 6 terms; all the terms of Q have the coefficient 1 and the degree 2.`,
      `Q = x² + y² + z² + xy + yz + xz.`],
    ["1.11", `Given the polynomial N = 2.5x³y² − 4xyz + 3x²y − 2.5x³y² + xy²z + 3.5xyz.
a) Find the degree of N.
b) Find the value of N at x = 3; y = −1; z = 2.`,
      `N = xy²z + 3x²y − 0.5xyz.
a) The degree of N is 4.
b) N = 6 − 27 + 3 = −18.`],
    ["1.12", `Find the degree of each polynomial below:
a) 4x⁴ − 2x³y + 3xy³ − 2x³y + 3y⁴ − 5x²y² − 3xy³;
b) 0.5yz³ − √2 y²z³ + 0.5y⁴ + √2 y²z³ + 0.5z³y − 4.`,
      `a) 4x⁴ − 4x³y − 5x²y² + 3y⁴: degree 4.
b) yz³ + 0.5y⁴ − 4: degree 4.`],
  ]);

  add("lesson-3", "Lesson 3: Addition and Subtraction of Polynomials", [
    ["1.13", `Find the sum P + Q and the difference P − Q of the two polynomials:
P = 3x²y² − 2xy³ + 4x³y − xy + 3x − 2;
Q = −3x²y² − 5xy³ − x³y + xy + y + 2.`,
      `P + Q = 3x³y − 7xy³ + 3x + y.
P − Q = 6x²y² + 5x³y + 3xy³ − 2xy + 3x − y − 4.`],
    ["1.14", `Given two polynomials:
M = 4x²y² − 0.6xy² + 3y² − 2;
N = −4x²y² − 0.4xy² + 3.
Compare the degree of the polynomial M with the degree of the polynomial M + N.`,
      `M + N = −xy² + 3y² + 1 has degree 3, and M has degree 4. The degree of M is greater than the degree of M + N.`],
    ["1.15", `Find the polynomial U such that
U − 2x²y + 3xy² − 4y³ = 3xy² − xy + 2.`,
      `U = 2x²y + 4y³ − xy + 2.`],
    ["1.16", `Find the polynomial V such that
V + 5y³ − 3xy² + x²y − 7 = 5y³ − 2.`,
      `V = 3xy² − x²y + 5.`],
    ["1.17", `Given three polynomials:
M = 2x³ − 4x²y + 3x − 2y;   N = 3xy − 2x + y;   P = 2x³ + x²y + x + 2.
Find M + N − P and M − N − P.`,
      `M + N − P = −5x²y + 3xy − y − 2.
M − N − P = −5x²y − 3xy + 4x − 3y − 2.`],
  ]);

  add("lesson-4", "Lesson 4: Multiplication of Polynomials", [
    ["1.18", `Carry out the multiplications:
a) 0.5x²y(6x² − 4xy + y²);
b) (6x³ − 3x²y + 9xy²)(−2/3 xy²).`,
      `a) 3x⁴y − 2x³y² + 0.5x²y³.
b) −4x⁴y² + 2x³y³ − 6x²y⁴.`],
    ["1.19", `Simplify, then find the value of each expression:
a) A = x(x − y + 1) + y(x + y − 1) at x = 4; y = 4;
b) B = x(x − y²) + y(x² − y) − (x + y)(x − y) at x = 3; y = −0.5.`,
      `a) A = x² + y² + x − y = 16 + 16 + 4 − 4 = 32.
b) B = x²y − xy² = −4.5 − 0.75 = −5.25.`],
    ["1.20", `Carry out the operations:
a) (x − 3y)(x²z + 3xyz + 9y²z);
b) (x² − 1/2 xy + 1/4 y²)(x + 1/2 y).`,
      `a) x³z − 27y³z.
b) x³ + 1/8 y³.`],
    ["1.21", `Find the product of the two polynomials:
a) 3x⁴ − x³y + 5xy³ + 2y⁴ and x⁴ + 2x³y − y⁴;
b) x³y + 0.6x²y² − xy³ and 5x² − 2.5xy + 5y².`,
      `a) 3x⁸ + 5x⁷y − 2x⁶y² + 5x⁵y³ + 9x⁴y⁴ + 5x³y⁵ − 5xy⁷ − 2y⁸.
b) 5x⁵y + 0.5x⁴y² − 1.5x³y³ + 5.5x²y⁴ − 5xy⁵.`],
    ["1.22", `Prove that the value of the following expression does not depend on the values of the variables:
P = 2x⁴ − (x − y)(x + y)(2x² + 2y²) − 2y⁴.`,
      `(x − y)(x + y)(2x² + 2y²) = 2(x² − y²)(x² + y²) = 2x⁴ − 2y⁴.
So P = 2x⁴ − (2x⁴ − 2y⁴) − 2y⁴ = 0 for all values of x and y.`],
    ["1.23", `Simplify the expressions:
a) (x − y)(y + z)(z + x) + (x + y)(y − z)(z + x) + (x + y)(y + z)(z − x);
b) (3x + y)(3y + z)(3z + x) − (3x − y)(3y − z)(3z − x).`,
      `a) x²y − xy² + y²z − yz² + xz² − x²z.
b) 18x²y + 18y²z + 18xz² + 2xyz.`],
  ]);

  add("lesson-5", "Lesson 5: Division of a Polynomial by a Monomial", [
    ["1.24", `a) Find the monomial M, given that 3.6x⁴y³z² : M = 1.2x²yz.
b) Given that (−3/4 x²yz) · N = x⁵y³z². Find the monomial N.`,
      `a) M = 3.6x⁴y³z² : 1.2x²yz = 3x²y²z.
b) N = x⁵y³z² : (−3/4 x²yz) = −4/3 x³y²z.`],
    ["1.25", `Carry out the divisions:
a) (3.5x³y² − x²y³ + 2.5xy⁴) : 5xy²;
b) (4x⁵y³ + 6x⁴y⁴ − 2x³y⁵) : 2x²y².`,
      `a) 0.7x² − 0.2xy + 0.5y².
b) 2x³y + 3x²y² − xy³.`],
    ["1.26", `Simplify the expressions:
a) (6x³y² − 4x²y³) : 2x²y² − (3x²y − 9xy²) : 3xy;
b) 4x²yz³ : z² − 2x²y³z : xy² − 2xyz(x + y).`,
      `a) (3x − 2y) − (x − 3y) = 2x + y.
b) 4x²yz − 2xyz − 2x²yz − 2xy²z = 2x²yz − 2xy²z − 2xyz.`],
  ]);

  add("chapter-1-review", "Chapter I: Review", [
    ["1", `When we simplify the monomial 2xy⁴(−3/2 x²y³z), we get the monomial
(A) 3x³y⁷z;
(B) −3x³y⁷z;
(C) −3x²y⁷z;
(D) −3/4 x³y⁷z.`, `(B) −3x³y⁷z.`],
    ["2", `Among the monomials M = 2xyz²; N = −0.4x²z; P = −xz²; Q = 1.5x²yz, the monomial that is similar to the monomial x²z is
(A) M;
(B) N;
(C) P;
(D) Q.`, `(B) N.`],
    ["3", `The degree of the polynomial 4x⁶ + 3x⁵y³ − 2x⁴y³ − 3x⁵y³ + 2.5x⁴y³ − 4y⁶ is
(A) 5;
(B) 6;
(C) 7;
(D) 8.`, `(C) 7. The simplified form is 4x⁶ + 0.5x⁴y³ − 4y⁶.`],
    ["4", `When we add the two monomials (2 + √3)x³y² and (2 − √3)x³y², we get the monomial
(A) x³y²;
(B) 4x³y²;
(C) 2√3 x³y²;
(D) −√3 x³y².`, `(B) 4x³y².`],
    ["5", `The result of adding the two monomials 3x²yz and −0.5xy²z is
(A) a monomial;
(B) not defined;
(C) a polynomial;
(D) a number.`, `(C) a polynomial. The two monomials are not similar.`],
    ["6", `Two polynomials A and B both have degree 4. Let C be the sum of A and B. Then:
(A) C is a polynomial of degree 4;
(B) C is a polynomial of degree greater than 4;
(C) C is a polynomial of degree less than 4;
(D) C is a polynomial of degree not greater than 4.`, `(D) C is a polynomial of degree not greater than 4.`],
    ["7", `The product of a polynomial of degree 4 and a polynomial of degree 3 is a polynomial of
(A) degree 7;
(B) degree 12;
(C) degree less than 7;
(D) degree greater than 12.`, `(A) degree 7.`],
    ["8", `When we simplify the products A = (x²y − xy²)(x² + xy + y²) and B = (x + y)(x³y − x²y² + xy³), we get:
(A) A = x⁴y + xy⁴ and B = x⁴y − xy⁴;
(B) A = xy⁴ − x⁴y and B = x⁴y + xy⁴;
(C) A = x⁴y − xy⁴ and B = x⁴y + xy⁴;
(D) A = x⁴y + xy⁴ and B = xy⁴ − x⁴y.`, `(C) A = x⁴y − xy⁴ and B = x⁴y + xy⁴.`],
    ["9", `When we divide the monomial 3.5x⁴y³z³ by the monomial −7x³y³z, the result is
(A) −0.5xz²;
(B) 0.5xz;
(C) −0.5x²z;
(D) −0.5xz.`, `(A) −0.5xz².`],
    ["10", `The result of dividing 6x³y² − 12x²y³ + 18x²y² by −6x²y² is
(A) −xy + 2y − 3;
(B) −x + 2y − 3xy;
(C) −x + 2y − 3;
(D) −x + 2xy − 3.`, `(C) −x + 2y − 3.`],
    ["1.27", `A right prism has a triangular base with sides 6x, 8x and 10x (it is a right triangle). The height of the prism is y (x > 0, y > 0). Find the polynomial in the two variables x and y that gives the total surface area (the lateral area plus the areas of the two bases) of the prism. Find the degree of this polynomial.`,
      `Lateral area: (6x + 8x + 10x)y = 24xy. Two bases: 2 · 1/2 · 6x · 8x = 48x².
The total surface area is 48x² + 24xy, a polynomial of degree 2.`],
    ["1.28", `Given two polynomials:
P = 3x³yz² − 2x²y − x³yz² + 3x²y − 3xy + y + 4;
Q = −x³yz² − 3x²y + 5 + 3x³yz² + 2xy − y − 1.
a) Simplify P and Q, and find the degree of each polynomial.
b) Find the degree of each of the polynomials P + Q and P − Q.`,
      `a) P = 2x³yz² + x²y − 3xy + y + 4 and Q = 2x³yz² − 3x²y + 2xy − y + 4. Both have degree 6.
b) P + Q = 4x³yz² − 2x²y − xy + 8 has degree 6. P − Q = 4x²y − 5xy + 2y has degree 3.`],
    ["1.29", `Given the polynomial P = 4x²y − 3xy² + xy − x + y − 3.
a) Find the polynomial Q, given that P + Q = (x + y)(3xy + y² − 1).
b) Find the polynomial R, given that P − R = −xy(x + y).`,
      `a) Q = −x²y + 7xy² + y³ − xy − 2y + 3.
b) R = 5x²y − 2xy² + xy − x + y − 3.`],
    ["1.30", `Carry out the multiplications:
a) 3/4 x²y(4x²y − 8xy² + 3y³);
b) (x² − 3xy)(x³ + 2x²y − 4xy² − y³).`,
      `a) 3x⁴y² − 6x³y³ + 9/4 x²y⁴.
b) x⁵ − x⁴y − 10x³y² + 11x²y³ + 3xy⁴.`],
    ["1.31", `Simplify, then find the value of the expression below when x = 2; y = 3:
A = (4xy − 3y²)(2x² + 3xy) − 8xy(x + y)(x − y).`,
      `A = 6x²y² − xy³ = 216 − 54 = 162.`],
    ["1.32", `Carry out the divisions:
a) (6x⁴y² − 9x³y³ − 3x²y⁴) : (−3x²y²);
b) (6x⁴y³ + 1/3 x³y⁴ − 3/4 x²y⁵ − xy⁶) : 2/3 xy².`,
      `a) −2x² + 3xy + y².
b) 9x³y + 1/2 x²y² − 9/8 xy³ − 3/2 y⁴.`],
    ["1.33", `Simplify the expressions:
a) A = (4x² − 6xy + 9y² + 2)(2x + 3y) − (2x⁵y + 27/4 x²y⁴ − 3x³y) : 1/4 x²y;
b) B = (6x³y² − 4x²y³) : 2x²y² + (6x⁴y + 3xy²) : 3xy − x(2x² − 0.5).`,
      `a) A = (8x³ + 27y³ + 4x + 6y) − (8x³ + 27y³ − 12x) = 16x + 6y.
b) B = (3x − 2y) + (2x³ + y) − (2x³ − 0.5x) = 3.5x − y.`],
    ["1.34", `By setting y = x² − 2, find the quotient of the division
[8x³(x² − 2) − 4x²(x² − 2)² + 6x(x² − 2)] : 2x(x² − 2).`,
      `(8x³y − 4x²y² + 6xy) : 2xy = 4x² − 2xy + 3.
With y = x² − 2, the quotient is 4x² − 2x(x² − 2) + 3 = −2x³ + 4x² + 4x + 3.`],
  ]);

  // ── Chapter II ────────────────────────────────────────────────────────────
  add("lesson-6", "Lesson 6: Difference of Two Squares. Square of a Sum. Square of a Difference", [
    ["2.1", `Which of the following equalities are identities?
a) a² − 4b² = (a − 2b)(a + 2b);
b) 2x(3x − 1) = 6x² + 2x;
c) 3(x − 2) = 6x + 1;
d) (3y + 2)(y + 1) = 3y² + 5y + 2.`, `a) and d).`],
    ["2.2", `Expand:
a) (2x + 3)²;
b) (3y + 2x)²;
c) (3x − 2)²;
d) (4y − x)².`,
      `a) 4x² + 12x + 9.
b) 9y² + 12xy + 4x².
c) 9x² − 12x + 4.
d) 16y² − 8xy + x².`],
    ["2.3", `Write the following expressions as products:
a) 9x² + 6x + 1;
b) 25x² − 10xy + y²;
c) 49x²y² − 9z².`,
      `a) (3x + 1)².
b) (5x − y)².
c) (7xy − 3z)(7xy + 3z).`],
    ["2.4", `Calculate quickly:
a) 996 · 1 004;
b) 1 003².`,
      `a) (1 000 − 4)(1 000 + 4) = 1 000 000 − 16 = 999 984.
b) (1 000 + 3)² = 1 000 000 + 6 000 + 9 = 1 006 009.`],
    ["2.5", `Simplify the expressions:
a) 2(x + 2y)(x − 2y) + (x + 2y)² + (x − 2y)²;
b) (x + y − z)² − (x + y)² + 2(x + y)z.`,
      `a) [(x + 2y) + (x − 2y)]² = (2x)² = 4x².
b) (x + y)² − 2(x + y)z + z² − (x + y)² + 2(x + y)z = z².`],
    ["2.6", `a) A natural number a leaves the remainder 3 when divided by 4. Prove that a² leaves the remainder 1 when divided by 4.
b) A natural number a leaves the remainder 3 when divided by 7. Prove that a² leaves the remainder 2 when divided by 7.`,
      `a) a = 4k + 3 (k ∈ ℕ), so a² = 16k² + 24k + 9 = 4(4k² + 6k + 2) + 1, which leaves the remainder 1.
b) a = 7k + 3 (k ∈ ℕ), so a² = 49k² + 42k + 9 = 7(7k² + 6k + 1) + 2, which leaves the remainder 2.`],
    ["2.7", `Given two numbers a, b > 0 such that a > b, a² + b² = 13 and ab = 6. Find the value of:
a) a + b;
b) a − b.`,
      `a) (a + b)² = 13 + 12 = 25 and a + b > 0, so a + b = 5.
b) (a − b)² = 13 − 12 = 1 and a > b, so a − b = 1.`],
  ]);

  add("lesson-7", "Lesson 7: Cube of a Sum. Cube of a Difference", [
    ["2.8", `Write each expression below as the cube of a sum or the cube of a difference:
a) x³ + 9x² + 27x + 27;
b) 27a³ − 27a²b + 9ab² − b³.`, `a) (x + 3)³.
b) (3a − b)³.`],
    ["2.9", `Find the value of each expression below:
a) 8x³ + 12x² + 6x + 1 at x = 24.5;
b) x³ − 12x² + 48x − 64 at x = 104.`,
      `a) (2x + 1)³ = 50³ = 125 000.
b) (x − 4)³ = 100³ = 1 000 000.`],
    ["2.10", `Simplify:
a) (x + 2)³ − (x − 2)³ − 12(x − 1)(x + 1);
b) (2x − y)³ + (2x + y)³ + (y − 2x)³ − 6xy(2x + y).`,
      `a) 12x² + 16 − 12x² + 12 = 28.
b) (2x − y)³ + (y − 2x)³ = 0, so the result is (2x + y)³ − 6xy(2x + y) = 8x³ + y³.`],
    ["2.11", `A natural number a leaves the remainder 7 when divided by 8. Prove that a³ leaves the remainder 7 when divided by 8.`,
      `a + 1 is divisible by 8, so a = 8k − 1 with k ∈ ℕ, k ≥ 1.
a³ = (8k − 1)³ = 512k³ − 192k² + 24k − 1 = 8(64k³ − 24k² + 3k − 1) + 7, so a³ leaves the remainder 7.`],
    ["2.12", `From a cube with edge x + 4 (cm), we cut off a cube with edge x − 2 (cm) (Figure 2.3). Find the volume of the remaining part and write the result as a polynomial.`,
      `(x + 4)³ − (x − 2)³ = (x³ + 12x² + 48x + 64) − (x³ − 6x² + 12x − 8) = 18x² + 36x + 72 (cm³).`],
  ]);

  add("lesson-8", "Lesson 8: Sum and Difference of Two Cubes", [
    ["2.13", `Expand the following expressions into polynomials:
a) (3x + 1)(9x² − 3x + 1);
b) (3x − 2)(9x² + 6x + 4).`, `a) 27x³ + 1.
b) 27x³ − 8.`],
    ["2.14", `Replace each "?" with a suitable expression.
a) x³ + 64 = (x + 4)(x² − ? + 16);
b) 27x³ − 8y³ = (? − 2y)(? + 6xy + 4y²).`,
      `a) 4x: x³ + 64 = (x + 4)(x² − 4x + 16).
b) 3x and 9x²: 27x³ − 8y³ = (3x − 2y)(9x² + 6xy + 4y²).`],
    ["2.15", `a) Given a + b = 5 and ab = 6. Find a³ + b³.
b) Given a − b = 3 and ab = 4. Find a³ − b³.`,
      `a) a³ + b³ = (a + b)³ − 3ab(a + b) = 125 − 90 = 35.
b) a³ − b³ = (a − b)³ + 3ab(a − b) = 27 + 36 = 63.`],
    ["2.16", `Prove that the value of each expression below does not depend on the value of the variable x:
a) (3x + 2)(9x² − 6x + 4) − (3x − 2)(9x² + 6x + 4);
b) (3x − 1)(9x² + 3x + 1) − 27(x + 1)(x² − x + 1).`,
      `a) (27x³ + 8) − (27x³ − 8) = 16 for every x.
b) (27x³ − 1) − 27(x³ + 1) = −28 for every x.`],
  ]);

  add("lesson-9", "Lesson 9: Factorising Polynomials", [
    ["2.17", `Factorise the following polynomials:
a) x² − y² + 6x − 6y;
b) 9x² + 6xy + y² − 3x − y;
c) x³ + y³ + 2x + 2y;
d) x³ − 3x²y + 3xy² − y³ + 2x² − 2y².`,
      `a) (x − y)(x + y + 6).
b) (3x + y)(3x + y − 1).
c) (x + y)(x² − xy + y² + 2).
d) (x − y)³ + 2(x − y)(x + y) = (x − y)(x² − 2xy + y² + 2x + 2y).`],
    ["2.18", `Factorise the following polynomials:
a) x² + 5x + 4;
b) x² − 8x + 7.`, `a) (x + 1)(x + 4).
b) (x − 1)(x − 7).`],
  ]);

  add("chapter-2-review", "Chapter II: Review", [
    ["1", `Which of the following equalities is an identity?
(A) a(a + 2) = a + 2;
(B) a² − 4 = a;
(C) (a + b)(a − b) = a² + b²;
(D) (a + 2)(a + 3) = a² + 5a + 6.`, `(D) (a + 2)(a + 3) = a² + 5a + 6.`],
    ["2", `The polynomial x³ − 27 is factorised as the product of the two polynomials
(A) x − 3 and x² − 3x − 9;
(B) x − 3 and x² + 3x − 9;
(C) x − 3 and x² + 3x + 9;
(D) x − 3 and x² − 3x + 9.`, `(C) x − 3 and x² + 3x + 9.`],
    ["3", `The expression x² + 3x + 9/4 written as the square of a sum is
(A) (x + (−3/2))²;
(B) (x + 3/2)²;
(C) (3x + 1/2)²;
(D) (3/2 x + 1)².`, `(B) (x + 3/2)².`],
    ["4", `Which of the following statements is true?
(A) (A − B)(A² − AB + B²) = A³ − B³;
(B) (A + B)(A² + AB + B²) = A³ + B³;
(C) (A + B)(A² − AB + B²) = A³ − B³;
(D) (A + B)(A² − AB + B²) = A³ + B³.`, `(D) (A + B)(A² − AB + B²) = A³ + B³.`],
    ["5", `Simplifying the expression (x + 2)(x − 2) − (x + 3)(x − 3), we get
(A) 5;
(B) 4;
(C) −5;
(D) 13.`, `(A) 5: (x² − 4) − (x² − 9) = 5.`],
    ["2.19", `Calculate quickly the value of each expression:
a) x² + 10x + 25 at x = −1 005;
b) x³ + 6x² + 12x + 8 at x = 98.`,
      `a) (x + 5)² = (−1 000)² = 1 000 000.
b) (x + 2)³ = 100³ = 1 000 000.`],
    ["2.20", `Prove that the value of each expression below does not depend on the value of the variable x:
a) (x + 2)³ − (x − 2)³ − 12x²;
b) (3x − 2)² + (3x + 2)² − 2(3x − 2)(3x + 2);
c) (x − 2)(x² + 2x + 4) − (x + 3)(x² − 3x + 9).`,
      `a) 12x² + 16 − 12x² = 16 for every x.
b) [(3x − 2) − (3x + 2)]² = (−4)² = 16 for every x.
c) (x³ − 8) − (x³ + 27) = −35 for every x.`],
    ["2.21", `Without calculating, compare the number A with the number B in each case:
a) A = 2 025 · 2 027 and B = 2 026²;
b) A = 2 024 · 2 028 and B = 2 026².`,
      `a) A = (2 026 − 1)(2 026 + 1) = 2 026² − 1, so A < B.
b) A = (2 026 − 2)(2 026 + 2) = 2 026² − 4, so A < B.`],
    ["2.22", `Factorise the following polynomials:
a) x³ + y³ + 3x + 3y;
b) x² + 6xy + 9y² − 25z².`,
      `a) (x + y)(x² − xy + y² + 3).
b) (x + 3y − 5z)(x + 3y + 5z).`],
    ["2.23", `Factorise the following polynomials:
a) x² − 5x + 6;
b) x² + 6x + 5.`, `a) (x − 2)(x − 3).
b) (x + 1)(x + 5).`],
    ["2.24", `From a circular piece of cardboard (Figure 2.4) with radius R (cm), a circle with radius r (cm), r < R, is cut out from the middle.
a) Write a formula for the area of the remaining part of the cardboard.
b) Find the area of the remaining part, given that the sum of the two radii is 12 cm and the difference of the two radii is 4 cm.`,
      `a) S = πR² − πr² = π(R − r)(R + r) (cm²).
b) S = π · 4 · 12 = 48π ≈ 150.8 (cm²).`],
  ]);

  // ── Chapter III ───────────────────────────────────────────────────────────
  add("lesson-10", "Lesson 10: Quadrilaterals", [
    ["3.1", `Prove that the four angles of a quadrilateral cannot all be acute angles, and cannot all be obtuse angles.`,
      `The sum of the four angles is 360°.
If all four angles were acute, their sum would be less than 4 · 90° = 360°, which is impossible.
If all four angles were obtuse, their sum would be greater than 4 · 90° = 360°, which is also impossible.`],
    ["3.2", `Prove that in a quadrilateral, the length of each side is less than the sum of the lengths of the other three sides.`,
      `Take the side AB of a quadrilateral ABCD and draw the diagonal AC.
In triangle ABC: AB < AC + CB. In triangle ACD: AC < AD + DC.
So AB < AD + DC + CB. The same works for each of the other sides.`],
    ["3.3", `Prove that the sum of the lengths of the two diagonals of a quadrilateral is:
a) less than the perimeter of the quadrilateral;
b) greater than the sum of any two opposite sides of the quadrilateral, and hence greater than half of its perimeter.`,
      `Let P be the perimeter of the quadrilateral ABCD, and let AC and BD meet at O.
a) AC < AB + BC, AC < CD + DA, BD < AB + AD, BD < BC + CD. Adding the four inequalities: 2(AC + BD) < 2P, so AC + BD < P.
b) OA + OB > AB and OC + OD > CD, so AC + BD > AB + CD. In the same way, AC + BD > BC + AD. Adding the two: 2(AC + BD) > P, so AC + BD > P/2.`],
    ["3.4", `Find the point M inside the quadrilateral ABCD such that the sum of the distances from M to the four vertices A, B, C, D is the smallest.`,
      `MA + MC ≥ AC and MB + MD ≥ BD, so MA + MB + MC + MD ≥ AC + BD.
The two sides are equal when M lies on both AC and BD. So M is the point where the two diagonals AC and BD meet.`],
    ["3.5", `The quadrilateral ABCD has AB = BC, CD = DA, ∠B = 110° and ∠D = 130°. Find ∠A and ∠C.`,
      `Triangles ABD and CBD are equal (SSS), so ∠A = ∠C.
∠A = ∠C = (360° − 110° − 130°) : 2 = 60°.`],
    ["3.6", `a) The angle that is adjacent supplementary to the angle at a vertex of a quadrilateral is called an exterior angle at that vertex. (There are two exterior angles at each vertex; they are vertical angles, so we usually just say "the exterior angle at that vertex".) Find the sum of the four exterior angles at the four vertices of a quadrilateral.
b) Define the exterior angle at a vertex of a triangle in the same way. What is the sum of the exterior angles of a triangle?`,
      `a) 4 · 180° − 360° = 360°.
b) 3 · 180° − 180° = 360°.`],
  ]);

  add("lesson-11", "Lesson 11: Isosceles Trapezoids", [
    ["3.7", `Find the angles of the trapezoid ABCD (AB and CD are the two bases), given that ∠A = 3∠D and ∠B = ∠C + 50°.`,
      `AB ∥ CD, so ∠A + ∠D = 180° and ∠B + ∠C = 180°.
4∠D = 180°, so ∠D = 45° and ∠A = 135°.
2∠C + 50° = 180°, so ∠C = 65° and ∠B = 115°.`],
    ["3.8", `Prove that a trapezoid has at most two obtuse angles.`,
      `The two angles next to the same leg are supplementary, so at most one of them is obtuse.
A trapezoid has two legs, so it has at most two obtuse angles.`],
    ["3.9", `Given a triangle ABC that is right and isosceles at vertex A. Outside this triangle, attach a triangle BCD that is right and isosceles at vertex B. Prove that the quadrilateral ABDC is a right trapezoid (a trapezoid with one leg perpendicular to the two bases).`,
      `∠ACB = 45° and ∠BCD = 45°, so ∠ACD = 45° + 45° = 90°, that is, CD ⊥ AC.
Also AB ⊥ AC, so AB ∥ CD. Therefore ABDC is a trapezoid whose leg AC is perpendicular to the two bases: a right trapezoid.`],
    ["3.10", `Given an isosceles trapezoid ABCD whose two legs AD and BC (extended) meet at S. Let O be the point where the two diagonals AC and BD meet. Prove that the line SO passes through the midpoint of AB and through the midpoint of CD.`,
      `∠SDC = ∠SCD, so SC = SD; ∠SAB = ∠SBA, so SA = SB.
Triangles ACD and BDC are equal (SAS: AD = BC, ∠ADC = ∠BCD, CD common), so ∠ACD = ∠BDC and OC = OD. Since AC = BD, also OA = OB.
So S and O are both on the perpendicular bisector of AB and on the perpendicular bisector of CD. The line SO is that bisector, so it passes through the midpoints of AB and CD.`],
    ["3.11", `Given an isosceles trapezoid ABCD with the two bases AB and CD. The diagonal AC is perpendicular to the leg AD, and the ray CA is the bisector of ∠C. Find the perimeter of this trapezoid, given that AD = 3 cm.`,
      `∠ACD = ∠C/2 = ∠D/2, and ∠D + ∠ACD = 90°, so ∠D = ∠C = 60° and ∠ACD = 30°.
BC = AD = 3 cm. ∠BAC = ∠ACD = ∠ACB, so AB = BC = 3 cm.
The right triangle ACD has ∠D = 60°, so CD = 2AD = 6 cm.
The perimeter is 3 + 3 + 6 + 3 = 15 (cm).`],
  ]);

  add("lesson-12", "Lesson 12: Parallelograms", [
    ["3.12", `Consider two parallelograms MNBA and MNCB.
a) Prove that A, B, C are three collinear points.
b) Prove that B is the midpoint of AC.
c) What condition must triangle MAB satisfy so that MNCA is an isosceles trapezoid?
d) Take the point D such that MNDC is a parallelogram. What condition must triangle MAB satisfy so that MNDA is an isosceles trapezoid?`,
      `a) AB ∥ MN and BC ∥ MN. Through B there is only one line parallel to MN, so A, B, C are collinear.
b) AB = MN = BC, and B lies between A and C, so B is the midpoint of AC.
c) MNCA has the legs MA and NC, and NC = MB. It is an isosceles trapezoid when ∠MAB = ∠NCB = ∠MBA, that is, when triangle MAB is isosceles at M.
d) MNDA has the legs MA and ND, and ND ∥ MC. It is an isosceles trapezoid when ∠MAC = ∠NDC = ∠MCA, that is, when MA = MC. As B is the midpoint of AC, this means MB ⊥ AC: triangle MAB is right at B.`],
    ["3.13", `Prove that the sum of the two legs of a trapezoid is greater than the difference of its two bases.`,
      `Let ABCD be a trapezoid with AB ∥ CD and AB < CD. Draw BE ∥ AD with E on CD.
ABED is a parallelogram, so BE = AD and DE = AB, and EC = CD − AB.
In triangle BEC: BE + BC > EC, that is, AD + BC > CD − AB.`],
    ["3.14", `Given a parallelogram ABCD with an obtuse angle A. Outside the parallelogram, draw the equilateral triangles ABE and DAF. Prove that triangle CEF is equilateral. (Hint: Prove that the triangles AEF, DCF and BEC are equal.)`,
      `Let ∠BAD = α, so ∠ABC = ∠ADC = 180° − α.
∠EAF = 360° − 60° − 60° − α = 240° − α; ∠CDF = ∠EBC = 180° − α + 60° = 240° − α.
AE = DC = BE (all equal to AB) and AF = DF = BC (all equal to AD).
So triangles AEF, DCF and BEC are equal (SAS). Hence EF = CF = EC, and triangle CEF is equilateral.`],
    ["3.15", `Prove that if the two angles next to each side of a quadrilateral are always supplementary, then the quadrilateral is a parallelogram.`,
      `In the quadrilateral ABCD, ∠A + ∠D = 180° gives AB ∥ CD, and ∠A + ∠B = 180° gives AD ∥ BC.
Both pairs of opposite sides are parallel, so ABCD is a parallelogram.`],
    ["3.16", `Given a trapezoid ABCD with the bases AB and CD. Let K be the midpoint of BC. Take the points A′ and D′ such that K is the midpoint of AA′ and of DD′. What kind of quadrilateral is AD′A′D? Why?`,
      `It is a parallelogram, because its two diagonals AA′ and DD′ meet at K, the midpoint of each diagonal.`],
    ["3.17", `Given two different points A and B inside an angle xOy (not a straight angle). Find a point D on the ray Ox and a point E on the ray Oy such that ADBE is a parallelogram.`,
      `Let I be the midpoint of AB. Take the point O′ such that I is the midpoint of OO′.
Through O′, draw the line parallel to Oy; it meets Ox at D. The line DI meets Oy at E.
Triangles IO′D and IOE are equal (ASA), so ID = IE. The diagonals AB and DE have the same midpoint I, so ADBE is a parallelogram.`, GRID],
    ["3.18", `Given a parallelogram ABCD. Take the points E on AB and F on CD such that AE = CF; take the points G on BC and H on AD such that BG = DH. Prove that EGFH is a parallelogram and that the lines AC, BD, EF, GH meet at one point.`,
      `AE ∥ CF and AE = CF, so AECF is a parallelogram; EF passes through the midpoint O of AC, and O is the midpoint of EF.
BG ∥ DH and BG = DH, so BGDH is a parallelogram; GH passes through the midpoint of BD, which is also O, and O is the midpoint of GH.
So EF and GH have the same midpoint O: EGFH is a parallelogram, and AC, BD, EF, GH all pass through O.`],
    ["3.19", `Given a triangle ABC that is not right at A. Outside the triangle, draw two triangles ABD and ACE that are right and isosceles at vertex A, then draw the parallelogram AEID.
a) Prove that the triangles ABC and DAI are equal.
b) Prove that the line AI is perpendicular to BC.
c) Prove that the line BE is perpendicular to the line CD.
d) Let K be the midpoint of BD. Prove that KC = KI and KC ⊥ KI. (Hint: Prove that the triangles AKI and BKC are equal.)`,
      `a) ∠ADI = 180° − ∠DAE = ∠BAC (because ∠DAE + ∠BAC = 360° − 90° − 90° = 180°). Also AB = DA and AC = AE = DI. So triangles ABC and DAI are equal (SAS).
b) Let the line AI meet BC at H. From a), ∠DAI = ∠ABC. ∠DAI + ∠BAH = 180° − 90° = 90°, so ∠ABH + ∠BAH = 90° and AH ⊥ BC.
c) Triangles ABE and ADC are equal (SAS: AB = AD, ∠BAE = ∠DAC, AE = AC), so ∠ABE = ∠ADC. As AB ⊥ AD, turning triangle ADC by 90° about A gives triangle ABE, so BE ⊥ CD.
d) Triangle ABD is right and isosceles at A, so KA = KB, KA ⊥ KB and ∠KAD = ∠KBA = 45°. Then ∠KAI = 45° + ∠DAI = 45° + ∠ABC = ∠KBC, and AI = BC. So triangles AKI and BKC are equal (SAS): KI = KC and ∠AKI = ∠BKC. Hence ∠CKI = ∠BKA = 90°, that is, KC ⊥ KI.`],
  ]);

  add("lesson-13", "Lesson 13: Rectangles", [
    ["3.20", `Given a triangle ABC that is isosceles at A, with the altitude AH. Let M and N be the midpoints of AB and AC. Let D and E be the points such that M is the midpoint of HD and N is the midpoint of HE.
a) Prove that AHBD, AHCE and BCED are rectangles.
b) Why is the point where BE and CD meet the midpoint of AH?
c) Explain why DH = HE and BE = CD.`,
      `a) The diagonals of AHBD have the same midpoint M and ∠AHB = 90°, so AHBD is a rectangle. In the same way, AHCE is a rectangle.
So DB ∥ AH ∥ EC and DB = AH = EC: BCED is a parallelogram. It has ∠DBC = 90°, so it is a rectangle.
b) H is the midpoint of BC, so AE = HC = BH and AE ∥ BH: ABHE is a parallelogram, and BE passes through the midpoint of AH. In the same way, ACHD is a parallelogram, and CD passes through the midpoint of AH. So BE and CD meet at the midpoint of AH.
c) DH = AB and HE = AC (diagonals of rectangles), and AB = AC, so DH = HE. BE and CD are the diagonals of the rectangle BCED, so BE = CD.`],
    ["3.21", `The two medians BM and CN of a triangle ABC that is isosceles at A meet at G. Let H and K be the points such that M is the midpoint of GH and N is the midpoint of GK. Prove that the quadrilateral BCHK is a rectangle.`,
      `G is the centroid, so GB = 2GM = GH and GC = 2GN = GK. The diagonals BH and CK have the same midpoint G, so BCHK is a parallelogram.
Triangle ABC is isosceles at A, so BM = CN. Then BH = 4/3 BM = 4/3 CN = CK. A parallelogram with equal diagonals is a rectangle.`],
    ["3.22", `1. Use the property that the sum of the angles of a triangle is 180° to prove that:
a) in a right triangle, the median to the hypotenuse is equal to half of the hypotenuse;
b) if triangle ABC has a median AM equal to half of BC, then it is right-angled at A.
2. Use the property that the two diagonals of a rectangle are equal to prove a) and b) in part 1.`,
      `1a) Let triangle ABC be right at A. Take M on BC such that ∠MAB = ∠B, so MA = MB. Then ∠MAC = 90° − ∠B = ∠C, so MA = MC. Hence M is the midpoint of BC and AM = BC/2.
1b) MA = MB = MC, so ∠MAB = ∠B and ∠MAC = ∠C. Then ∠A = ∠B + ∠C and ∠A + ∠B + ∠C = 180°, so ∠A = 90°.
2) Let M be the midpoint of BC, and take D such that M is the midpoint of AD. Then ABDC is a parallelogram.
a) If ∠A = 90°, ABDC is a rectangle, so AD = BC and AM = AD/2 = BC/2.
b) If AM = BC/2, then AD = BC, so ABDC is a rectangle and ∠A = 90°.`],
  ]);

  add("lesson-14", "Lesson 14: Rhombuses and Squares", [
    ["3.23", `Prove that a parallelogram whose two altitudes from one vertex are equal is a rhombus.`,
      `Let ABCD be a parallelogram with AH ⊥ BC, AK ⊥ CD and AH = AK.
Its area is BC · AH = CD · AK, so BC = CD. A parallelogram with two equal adjacent sides is a rhombus.`],
    ["3.24", `Let O be the point where the two diagonals of the parallelogram ABCD meet. For each of the triangles OAB, OBC, OCD, ODA, consider the point where its three angle bisectors meet. Why are these four points the four vertices of a rhombus?`,
      `Let P, Q, R, S be the four points, in this order.
OP and OR are the bisectors of two vertical angles, so P, O, R are collinear; in the same way, Q, O, S are collinear. OP and OQ are the bisectors of two adjacent supplementary angles, so PR ⊥ QS.
Triangles OAB and OCD are equal (SAS), so the distances from O to P and to R are equal: OP = OR. In the same way, OQ = OS.
So PQRS is a parallelogram with perpendicular diagonals: a rhombus.`],
    ["3.25", `Given a square ABCD. For a point M between C and D, draw the bisector of ∠DAM; it meets CD at N. The line through N perpendicular to AM meets BC at P. Find the size of ∠NAP.`,
      `Let NP meet AM at H. Right triangles ADN and AHN are equal (AN common, ∠DAN = ∠HAN), so AH = AD = AB.
Right triangles AHP and ABP are equal (AP common, AH = AB), so ∠HAP = ∠BAP.
Hence ∠NAP = ∠NAH + ∠HAP = (∠DAB)/2 = 45°.`],
    ["3.26", `Given a square ABCD with centre O and side 4 cm. Two rays Ox and Oy form a right angle. Find the area of the part of the square that lies inside the angle xOy.`,
      `Suppose Ox meets AB at M and Oy meets BC at N. Then ∠AOM = ∠BON (both equal 90° − ∠MOB), OA = OB and ∠OAM = ∠OBN = 45°, so triangles OAM and OBN are equal.
The required area is the area of OMB plus the area of OBN, which is the area of triangle OAB = 1/4 · 4² = 4 (cm²).`],
    ["3.27", `Consider a triangle ABC that is right and isosceles at A. On the side BC, take the two points D and E such that BD = DE = EC. Take the points F on AC and G on AB such that FE and GD are perpendicular to BC. Prove that the quadrilateral DEFG is a square.`,
      `∠B = ∠C = 45°, so triangles BDG and CEF are right and isosceles: GD = BD and FE = EC.
Since BD = DE = EC, GD = DE = FE. Also GD ∥ FE (both ⊥ BC), so DEFG is a parallelogram. It has a right angle at D and GD = DE, so it is a square.`],
  ]);

  add("chapter-3-review", "Chapter III: Review", [
    ["1", `Which of the following statements is true?
(A) A quadrilateral whose opposite angles are equal is a rhombus.
(B) A quadrilateral whose two diagonals are perpendicular is a rhombus.
(C) A trapezoid whose diagonals are equal is a rhombus.
(D) A parallelogram whose diagonals are perpendicular is a rhombus.`, `(D) A parallelogram whose diagonals are perpendicular is a rhombus.`],
    ["2", `Which of the following statements is true?
(A) In a rhombus, the two diagonals are equal.
(B) In a rhombus, the two diagonals are perpendicular.
(C) In a trapezoid, the two diagonals are equal.
(D) In a trapezoid, the two diagonals are parallel.`, `(B) In a rhombus, the two diagonals are perpendicular.`],
    ["3", `Find the false statement.
(A) A rectangle with two equal adjacent sides is a square.
(B) A rectangle whose two diagonals are perpendicular is a square.
(C) A rectangle with one diagonal that bisects one of its angles is a square.
(D) A rectangle with four right angles is a square.`, `(D) A rectangle with four right angles is a square. (Every rectangle has four right angles, so this is false.)`],
    ["4", `Consider the following statements:
a) A quadrilateral in which the two angles next to any side are supplementary is a parallelogram.
b) A quadrilateral in which the two angles next to any side are equal is a rectangle.
c) A quadrilateral with a pair of opposite sides such that the two angles next to each of these sides are equal is an isosceles trapezoid.
The number of false statements is
(A) 0;
(B) 1;
(C) 2;
(D) 3.`, `(A) 0: all three statements are true.`],
    ["3.28", `Given a triangle ABC. For each point M between B and C, take the point N on the side AB and the point P on the side AC such that MN ∥ AC and MP ∥ AB.
a) What kind of quadrilateral is ANMP?
b) Where must M be so that ANMP is a rhombus?
c) What condition must triangle ABC satisfy so that ANMP is a rectangle?
d) When triangle ABC satisfies the condition in part c, find the position of M so that NP is the shortest.
e) What condition must triangle ABC satisfy, and where must M be on BC, so that ANMP is a square?`,
      `a) A parallelogram (MN ∥ AP and MP ∥ AN).
b) M is the point where the bisector of angle A meets BC.
c) Triangle ABC is right at A.
d) NP = AM, so NP is the shortest when AM ⊥ BC, that is, when M is the foot of the altitude from A.
e) Triangle ABC is right at A, and M is the point where the bisector of angle A meets BC.`],
    ["3.29", `Let H be the point where the three altitudes AI, BJ, CK of an acute triangle ABC meet. Use the formula for the area of a triangle to prove that
HI/AI + HJ/BJ + HK/CK = 1.
How does this formula change when the angle A of triangle ABC is obtuse?`,
      `Let S be the area of triangle ABC. Triangles HBC and ABC have the same base BC, so HI/AI is the area of HBC divided by S. In the same way, HJ/BJ and HK/CK are the areas of HCA and HAB divided by S.
H is inside the triangle, so the three areas add up to S and HI/AI + HJ/BJ + HK/CK = 1.
When angle A is obtuse, A is inside triangle HBC, so the area of HBC is S plus the areas of HCA and HAB. The formula becomes HI/AI − HJ/BJ − HK/CK = 1.`],
    ["3.30", `The ideas of triangle and quadrilateral can be extended to the idea of an n-gon (n is a natural number greater than 2). An n-gon is a figure made of n segments (the sides) A₀A₁, A₁A₂, ..., Aₙ₋₁A₀ (the points A₀, A₁, ..., Aₙ₋₁ are the vertices), in which no three vertices lie on one line and the figure lies on one side of each line containing a side. Two vertices are adjacent if they are the two ends of a side. A segment joining two vertices that are not adjacent is called a diagonal.
a) Prove that from each vertex of an n-gon there are n − 3 diagonals. Deduce that an n-gon has (n(n − 3))/2 diagonals.
b) Draw all the diagonals of a hexagon (n = 6). How many diagonals are there?`,
      `a) Each vertex can be joined to all the other vertices except itself and its 2 adjacent vertices, so there are n − 3 diagonals from it. The n vertices give n(n − 3) diagonals, but each one is counted twice, so there are (n(n − 3))/2 diagonals.
b) (6 · 3)/2 = 9 diagonals.`, GRID],
    ["3.31", `Two adjacent sides of an n-gon are two sides with a common vertex; they make an angle called the angle at that vertex. Every n-gon has n angles.
a) Draw the n − 3 diagonals from the vertex A₀. Into how many triangles is the n-gon divided? Deduce that the sum of the angles of an n-gon is (n − 2) · 180°.
b) An angle adjacent supplementary to an angle of an n-gon is called an exterior angle at that vertex. At each vertex, take one exterior angle. What is the sum of these n exterior angles?`,
      `a) The n-gon is divided into n − 2 triangles. The sum of the angles of each triangle is 180°, so the sum of the angles of the n-gon is (n − 2) · 180°.
b) n · 180° − (n − 2) · 180° = 360°.`],
    ["3.32", `An n-gon is regular if all its sides are equal and all its angles are equal.
a) Find the size of each angle of a regular n-gon. Use it to find each angle of a regular octagon (n = 8).
b) What is a regular quadrilateral?`,
      `a) Each angle is (n − 2) · 180° : n. For a regular octagon: 6 · 180° : 8 = 135°.
b) A square (four equal sides and four angles of 90°).`],
  ]);

  // ── Chapter IV ────────────────────────────────────────────────────────────
  add("lesson-15", "Lesson 15: Thales' Theorem in a Triangle", [
    ["4.1", `Write the ratio of each pair of segments with the following lengths:
a) HK = 4 cm and MN = 10 cm;
b) AB = 45 cm and PQ = 9 dm;
c) EF = 1.2 m and GH = 40 cm.`,
      `a) HK/MN = 4/10 = 2/5.
b) PQ = 90 cm, so AB/PQ = 45/90 = 1/2.
c) EF = 120 cm, so EF/GH = 120/40 = 3.`],
    ["4.2", `Find the length x in each figure below (Figure 5.4).`,
      `a) PQ ∥ BC, so AP/PB = AQ/QC: 6/4 = 4.5/x, so x = 3.
b) EF ∥ MN and FP = 24 − 16 = 8, so ME/EP = NF/FP: 12/x = 16/8, so x = 6.`],
    ["4.3", `Find the length x in each figure below (Figure 5.5).`,
      `a) ∠AMN = ∠ABC, so MN ∥ BC. x is the length of AC, so AM/AB = AN/AC: 3/5 = 2.4/x, so x = 4.
b) DE and AC are both perpendicular to AB, so DE ∥ AC: 8/4 = (3x)/6, so x = 4.`],
    ["4.4", `Look at Figure 5.6. Prove that AB ∥ KI.`,
      `HA/AK = 6/4 = 3/2 and HB/BI = 7.5/5 = 3/2.
So HA/AK = HB/BI, and AB ∥ KI by the converse of Thales' theorem.`],
    ["4.5", `Given a trapezoid ABCD (AB ∥ DC). A line parallel to the two bases cuts the segments AD, AC, BC at M, I, N respectively. Prove that:
a) AM/MD = BN/NC;
b) AM/AD + CN/CB = 1.`,
      `a) In triangle ADC, MI ∥ DC, so AM/MD = AI/IC. In triangle ABC, IN ∥ AB, so AI/IC = BN/NC. Hence AM/MD = BN/NC.
b) In the same way, AM/AD = AI/AC = BN/BC. So AM/AD + CN/CB = (BN + CN)/(BC) = 1.`],
    ["4.6", `Given a parallelogram ABCD with M, N the midpoints of AB and CD. Let P, Q be the points where AN and CM meet the diagonal BD. Prove that DP = PQ = QB.`,
      `AM ∥ CN and AM = CN, so AMCN is a parallelogram and AN ∥ CM.
In triangle DQC, N is the midpoint of DC and NP ∥ CQ, so P is the midpoint of DQ: DP = PQ.
In triangle BAP, M is the midpoint of AB and MQ ∥ AP, so Q is the midpoint of BP: PQ = QB.
Hence DP = PQ = QB.`],
  ]);

  add("lesson-16", "Lesson 16: The Midline of a Triangle", [
    ["4.7", `Find the lengths x and y in the figures below (Figure 5.9).`,
      `a) MN is a midline of triangle ABC, so x = MN = BC/2 = 12/2 = 6.
b) HI ∥ MN and I is the midpoint of PN, so H is the midpoint of PM: y = 6.5.`],
    ["4.8", `Given a triangle DEF. Let H, K, I be the midpoints of DE, DF and EF. Prove that the quadrilateral HKIE is a parallelogram.`,
      `HK is a midline of triangle DEF, so HK ∥ EF and HK = EF/2 = EI.
So HK ∥ EI and HK = EI, and HKIE is a parallelogram.`],
    ["4.9", `Given a triangle ABC whose medians BD and CE meet at G. Let I and K be the midpoints of GB and GC. Prove that EI = DK.`,
      `In triangle ABG, E and I are the midpoints of AB and GB, so EI = AG/2.
In triangle ACG, D and K are the midpoints of AC and GC, so DK = AG/2.
Hence EI = DK.`],
    ["4.10", `Given a rectangle ABCD. Let D′, E, F, G be the midpoints of the sides AB, BC, CD, DA. What kind of quadrilateral is D′EFG? Why?`,
      `D′E and GF are midlines of triangles ABC and ADC, so D′E = GF = AC/2. EF and D′G are midlines of triangles BCD and ABD, so EF = D′G = BD/2.
In a rectangle AC = BD, so the four sides of D′EFG are equal: it is a rhombus.`],
  ]);

  add("lesson-17", "Lesson 17: The Property of the Angle Bisector of a Triangle", [
    ["4.11", `Find the length x in Figure 5.12 (MK is the bisector of ∠EMF).`,
      `KE/KF = ME/MF: 4/x = 6/9, so x = 6.`],
    ["4.12", `Given a triangle ABC with the median AI. The bisectors of ∠AIB and ∠AIC meet AB and AC at M and N. Prove that MN ∥ BC.`,
      `IM is the bisector of ∠AIB, so MA/MB = IA/IB. IN is the bisector of ∠AIC, so NA/NC = IA/IC.
IB = IC, so MA/MB = NA/NC, and MN ∥ BC by the converse of Thales' theorem.`],
    ["4.13", `In triangle ABC, AD, BE, CF are the bisectors of the angles A, B, C (D ∈ BC, E ∈ AC, F ∈ AB). Prove that AE/EC · CD/DB · BF/FA = 1.`,
      `AE/EC = AB/BC, CD/DB = AC/AB, BF/FA = BC/AC.
So the product is AB/BC · AC/AB · BC/AC = 1.`],
    ["4.14", `Given a triangle ABC with the bisector AD (D ∈ BC). Draw DE ∥ AB (E ∈ AC). Prove that AB · EC = AC · EA.`,
      `AD is the bisector of angle A, so BD/DC = AB/AC. DE ∥ AB, so BD/DC = EA/EC.
Hence AB/AC = EA/EC, that is, AB · EC = AC · EA.`],
  ]);

  add("chapter-4-review", "Chapter IV: Review", [
    ["1", `Triangle ABC has BC = 15 cm. E and F are the midpoints of AB and AC. The length of EF is
(A) 15 cm;
(B) 30 cm;
(C) 7.5 cm;
(D) 4 cm.`, `(C) 7.5 cm: EF = BC/2.`],
    ["2", `The length x in Figure 5.13 is
(A) 16;
(B) 40;
(C) 10;
(D) 24.`, `(A) 16: ∠ADE = ∠ABC, so DE ∥ BC and 10/15 = x/24.`],
    ["3", `Triangle ABC is isosceles at B. Its two medians AM and BN meet at G. Let I and K be the midpoints of GB and GC. Which statement is true?
(A) MN = 1/2 AC;
(B) BC = 1/2 IK;
(C) MN > IK;
(D) MN = IK.`, `(D) MN = IK: MN = AB/2, IK = BC/2 and AB = BC.`],
    ["4", `Given a trapezoid ABCD (AB ∥ DC), O is the point where AC and BD meet. Consider the statements:
(1) OA/OC = OB/OD;
(2) OA · OD = OB · OC;
(3) AO/AC = BO/BD.
The number of true statements is
(A) 0;
(B) 1;
(C) 2;
(D) 3.`, `(D) 3: all three statements follow from AB ∥ DC.`],
    ["5", `Look at Figure 5.14, where DE ∥ AC. The length x is
(A) 6;
(B) 7;
(C) 4.5;
(D) 5.4.`, `(C) 4.5: 6/4 = x/3.`],
    ["6", `Given a triangle ABC whose medians BD and CE meet at G. Let I and K be the midpoints of GB and GC. Given AG = 6 cm, the lengths EI and DK are
(A) EI = DK = 3 cm;
(B) EI = 3 cm; DK = 2 cm;
(C) EI = DK = 2 cm;
(D) EI = 1 cm; DK = 2 cm.`, `(A) EI = DK = 3 cm: both are equal to AG/2.`],
    ["7", `Look at Figure 5.15, where ED ⊥ AB and AC ⊥ AB. The value of x is
(A) 2.5;
(B) 2;
(C) 3;
(D) 4.`, `(D) 4: DE ∥ AC, so BE/BC = BD/BA, that is, (3x)/18 = 8/12.`],
    ["8", `In triangle ABC, the bisector of the interior angle A meets BC at D. Given AB = 6, AC = x, BD = 9, BC = 27. The length x is
(A) 4;
(B) 6;
(C) 12;
(D) 14.`, `(C) 12: DC = 27 − 9 = 18, and 6/x = 9/18.`],
    ["9", `Triangle ABC has AD as the bisector of ∠BAC. Given AB = 4 cm, BD = 5 cm, CD = 7.5 cm. The length of AC is
(A) 4 cm;
(B) 5 cm;
(C) 6 cm;
(D) 7.5 cm.`, `(C) 6 cm: AC = AB · CD : BD = 4 · 7.5 : 5.`],
    ["10", `Triangle ABC is equilateral with side 4 cm; M and N are the midpoints of AB and AC. The perimeter of the quadrilateral MNCB is
(A) 12 cm;
(B) 10 cm;
(C) 8 cm;
(D) 9 cm.`, `(B) 10 cm: 2 + 2 + 4 + 2.`],
    ["11", `Triangle ABC has AB = 9 cm, AC = 12 cm, BC = 15 cm. Let H, I, K be the midpoints of AB, BC, AC. The perimeter of the quadrilateral AHIK is
(A) 10.5 cm;
(B) 21 cm;
(C) 36 cm;
(D) 18 cm.`, `(B) 21 cm: 4.5 + 6 + 4.5 + 6.`],
    ["12", `Given the rhombus ABCD with M the midpoint of AD; the diagonal AC meets BM at E (Figure 5.16). The ratio EM/EB is
(A) 1/3;
(B) 2;
(C) 1/2;
(D) 2/3.`, `(C) 1/2: AE is the bisector of ∠MAB, so EM/EB = AM/AB = 1/2.`],
    ["4.15", `Given a triangle ABC and a point I inside it. Take a point D on IA. Through D, draw the line parallel to AB; it meets IB at E. Through E, draw the line parallel to BC; it meets IC at F. Prove that DF ∥ AC.`,
      `DE ∥ AB gives ID/IA = IE/IB. EF ∥ BC gives IE/IB = IF/IC.
So ID/IA = IF/IC, and DF ∥ AC by the converse of Thales' theorem.`],
    ["4.16", `Given a triangle ABC with the medians BD and CE. Let M and N be the midpoints of BE and CD. Let I and K be the points where MN meets BD and CE. Prove that MI = IK = KN.`,
      `ED is a midline of triangle ABC, so ED ∥ BC and ED = BC/2. M and N are the midpoints of the legs of the trapezoid BEDC, so MN ∥ ED ∥ BC.
In triangle BED, MI ∥ ED and M is the midpoint of BE, so MI = ED/2 = BC/4. In the same way, KN = ED/2 = BC/4.
In triangle BEC, MK = BC/2, so IK = MK − MI = BC/4. Hence MI = IK = KN.`],
    ["4.17", `Given a triangle ABC that is isosceles at A, with the angle bisectors BD and CE (D ∈ AC, E ∈ AB). Prove that DE ∥ BC.`,
      `DA/DC = AB/BC and EA/EB = AC/BC. AB = AC, so DA/DC = EA/EB, and DE ∥ BC by the converse of Thales' theorem.`],
    ["4.18", `Given a parallelogram ABCD, a point E on the side AB (E different from A and B) and a point F on the side AD (F different from A and D). The line through D parallel to EF meets AC at I. The line through B parallel to EF meets AC at K.
a) Prove that AI = CK.
b) Let N be the point where EF meets AC. Prove that AB/AE + AD/AF = AC/AN.`,
      `a) Let O be the point where AC and BD meet. DI ∥ BK and OB = OD, so triangles ODI and OBK are equal (ASA) and OI = OK. As OA = OC, AI = CK.
b) EN ∥ BK gives AB/AE = AK/AN. FN ∥ DI gives AD/AF = AI/AN.
So AB/AE + AD/AF = (AK + AI)/(AN) = (AK + CK)/(AN) = AC/AN.`],
    ["4.19", `Given an acute angle xOy. Take a point N on Ox and a point M on Oy. Let I be a point on the segment MN. Through I, draw the line parallel to Ox; it meets Oy at A (A different from M and O). Draw the line through I parallel to Oy; it meets Ox at B.
Prove that MA/MO + NB/NO = 1.`,
      `In triangle MON, IA ∥ ON gives MA/MO = MI/MN, and IB ∥ OM gives NB/NO = NI/NM.
So MA/MO + NB/NO = (MI + NI)/(MN) = 1.`],
    ["4.20", `Given a parallelogram ABCD; AC meets BD at O. The bisector of ∠A meets BD at M, and the bisector of ∠D meets AC at N. Prove that MN ∥ AD.`,
      `In triangle ABD, MD/MB = AD/AB. In triangle ADC, NA/NC = AD/DC. As AB = DC, MD/MB = NA/NC, so MD/BD = NA/AC.
BD = 2OD and AC = 2OA, so MD/OD = NA/OA. Hence MN ∥ AD by Thales' theorem in triangle OAD.`],
  ]);

  // ── Chapter V ─────────────────────────────────────────────────────────────
  add("lesson-18", "Lesson 18: Collecting and Classifying Data", [
    ["5.1", `You want to collect data about the mass, the radius, the distance from the Sun and the number of moons of the planets in the Solar System.
a) Which method should you use to collect the data?
b) What type is each kind of data collected?`,
      `a) Collect the data indirectly, from books, the Internet, etc.
b) The mass, the radius and the distance from the Sun are continuous data. The number of moons is discrete data.`],
    ["5.2", `Minh wants to find out about the reading habits of his classmates.
a) Help Minh write 3 questions to collect the data.
b) What type of data does each question give?`,
      `Example:
(1) How many books did you read last month? This gives discrete data.
(2) How many hours a day do you spend reading? This gives continuous data.
(3) What kind of book do you like best? This gives non-numerical data that cannot be ordered.`],
    ["5.3", `A researcher wants to find out how well a new kind of food helps catfish gain weight. They weighed and recorded the masses of 150 fish after 1 month of eating this food.
a) Are the collected data discrete or continuous?
b) Did the researcher collect the data directly or indirectly?`,
      `a) Continuous data (masses).
b) Directly.`],
    ["5.4", `Match each item on the left with the correct type on the right, and write the results in your notebook.`,
      `a – B; b – D; c – A; d – C.`],
    ["5.5", `You want to survey the opinions of Grade 8 students about a school trip, by asking 40 students to rate it from "Very satisfied" to "Very disappointed".
a) Which students will you ask? Will the data you collect be representative?
b) What type of data will you collect?`,
      `a) Example: choose 40 students at random from all the Grade 8 classes. Every student then has the same chance of being chosen, so the data are representative. (If you ask only your friends or only one class, they are not.)
b) Non-numerical data that can be ordered.`],
  ]);

  add("lesson-19", "Lesson 19: Representing Data with Tables and Charts", [
    ["5.6", `The pictograph below shows the numbers of matches of a school football tournament that An, Bình and Nam watched.
a) Make a statistical table showing the numbers of matches An, Bình and Nam watched.
b) Draw a bar chart to show these data.`,
      `a) An: 6 matches; Bình: 9 matches; Nam: 4 matches.
b) Bar chart with three bars: An 6, Bình 9, Nam 4.`, GRID],
    ["5.7", [`The chart in Figure 5.1 shows the percentages of readers of a news website who supported each design for the new bridge in River City. 8 000 readers took part in the vote.`, `a) Make a statistical table showing the number of votes for each choice.
b) Draw a bar chart to show the data in this table.`],
      `a) Design 1: 8 000 · 8% = 640; design 2: 8 000 · 12% = 960; design 3: 8 000 · 45% = 3 600; no design: 8 000 · 35% = 2 800.
b) Bar chart with four bars: 640, 960, 3 600 and 2 800 votes.`, GRID],
    ["5.8", [`The table below shows the percentages of children who go to school at the right age at each school level in Region A and Region B (in %).`, `Draw a double bar chart to show the data in the table.`],
      `Double bar chart with three pairs of bars (Region A, Region B): primary 99 and 98; lower secondary 97.5 and 88.6; upper secondary 90.4 and 65.2. Use two colours and a legend.`, GRID],
    ["5.9", `Look at the line graph in Figure 5.2.
a) Make a statistical table for the data in the graph.
b) Draw a bar chart to show these data.`,
      `a) Rate of underweight children under 5 (%): 2017: 15.2; 2018: 14.6; 2019: 14.1; 2020: 13.5; 2021: 12.8; 2022: 12.3; 2023: 11.9.
b) Bar chart with seven bars, one for each year, with the heights above.`, GRID],
    ["5.10", [`The numbers of wins of three football clubs, the Red Lions, the Blue Eagles and the White Tigers, in two seasons are as follows:`, `a) To compare the numbers of wins of each club in the 2 seasons, which chart should we use? Draw that chart.
b) To compare the numbers of wins of the three clubs in each season, which chart should we use? Draw that chart.`],
      `a) A double bar chart with a pair of bars for each club (2022 – 2023, 2023 – 2024): Red Lions 16 and 21; Blue Eagles 19 and 18; White Tigers 17 and 22.
b) A grouped bar chart with a group of three bars for each season (Red Lions, Blue Eagles, White Tigers): 2022 – 2023: 16, 19, 17; 2023 – 2024: 21, 18, 22.`, GRID],
    ["5.11", `To learn about how fast the population of his country has grown, Tuấn collected the population of the country in each year from 1950 until now. Which chart should Tuấn use to show the data? Why?`,
      `A line graph, because there are many years and a line graph shows clearly how the population changes over time.`],
    ["5.12", [`The results of an English test for Grade 8 at a lower secondary school are as follows:`, `a) Draw a bar chart to show the table above.
b) To show the percentage of students at each English level out of the total, which chart should we use?`],
      `a) Bar chart with four bars: Beginner 45, Elementary 75, Intermediate 60, Upper Intermediate 20.
b) A pie chart.`, GRID],
    ["5.13", [`The table below shows the numbers of national parks in five provinces.`, `a) Should we use a pictograph to show the table above? Why?
b) Which chart should we use? Draw that chart.`],
      `a) No. The numbers 28, 26, 23, 21, 21 have no common divisor greater than 1, so each symbol would have to stand for 1 park and we would have to draw too many symbols.
b) A bar chart with five bars: A 28, B 26, C 23, D 21, E 21.`, GRID],
  ]);

  add("lesson-20", "Lesson 20: Analysing Statistical Data Based on Charts", [
    ["5.14", `Bình drew the chart in Figure 5.5 to show the percentages of students in his class who join the English, French and Chinese clubs of the school. Is there anything unreasonable about this chart?`,
      `Yes. The percentages add up to 65% + 58% + 52% = 175%, which is more than 100%, because one student can join several clubs. A pie chart cannot be used here; Bình should draw a bar chart.`],
    ["5.15", [`Look at the two charts in Figure 5.6 and Figure 5.7.`, `a) Do the two charts show the same data? If so, make a statistical table for the data.
b) Can we use the steepness of the two lines to judge how fast the revenue grew in the last 6 months? Why?`],
      `a) Yes. Revenue (billion dong): Jul 4; Aug 5; Sep 7; Oct 7; Nov 10; Dec 12.
b) No. The two vertical axes use different scales (and the one in Figure 5.7 does not start at 0), so the same data give lines with different steepness.`],
    ["5.16", `A person uses a step-counting app on their phone. After some time, they check the app and see the chart in Figure 5.8.
a) Read and explain the data in the chart.
b) Fill in the "?" in the app's message to this person: "You walk ? steps fewer than the average of users of your age."`,
      `a) On average, this user walks 3 820 steps per day, users of the same age walk 5 640 steps per day, and all users walk 4 710 steps per day. So this user walks less than both averages.
b) 5 640 − 3 820 = 1 820: "You walk 1 820 steps fewer than the average of users of your age."`],
    ["5.17", [`Look at the chart in Figure 5.9 (from a health leaflet).
a) Comment on the trend of the average sleeping time per day by age.`, `b) An is a Grade 8 student (14 years old). Every day An spends 9 hours studying at school and at home and 2 hours eating. An sleeps the time shown for his age. Find the percentage of the day An spends on studying, eating, sleeping and other activities.`],
      `a) The older people are, the less they sleep on average: from 15.5 hours (0–3 months) down to 7.5 hours (65 years and over).
b) An sleeps 9 hours, so 24 − 9 − 2 − 9 = 4 hours are left for other activities.
Studying: 9/24 = 37.5%; eating: 2/24 ≈ 8.3%; sleeping: 9/24 = 37.5%; other activities: 4/24 ≈ 16.7%.`],
    ["5.18", `Look at the chart in Figure 5.10.
a) Make a statistical table for the data in the chart.
b) Comment on the trend of the revenue before 2021. Why might the revenue have dropped sharply in 2021?
c) In 2022, the revenue of each type is shown in Figure 5.11. Find the revenue of each type in 2022.`,
      `a) Revenue (million USD): 2017: 48.2; 2018: 51.5; 2019: 53.8; 2020: 55.0; 2021: 18.6; 2022: 31.4; 2023: 46.9.
b) Before 2021 the revenue increased every year. It may have dropped in 2021 because cinemas had to close during the COVID-19 pandemic.
c) 2D films: 31.4 · 40% = 12.56 (million USD); 3D films: 31.4 · 15% = 4.71 (million USD); food and drinks: 31.4 · 45% = 14.13 (million USD).`],
    ["5.19", `The chart in Figure 5.12 shows the numbers of goals scored by the top scorers of League A and League B in some recent seasons.
a) Compare the numbers of goals of the top scorers of the two leagues from the 2016/17 season to the 2022/23 season.
b) What is the largest number of goals a top scorer scored in one season during this time?`,
      `a) In every season, the top scorer of League B scored more goals than the top scorer of League A.
b) 38 goals (League B, 2016/17 season).`],
  ]);

  add("chapter-5-review", "Chapter V: Review", [
    ["1", `Automatic rain gauges are placed all over the country to help with disaster prevention. The data from the stations are shown on a website with this information: Location, Rainfall (in mm) and Level of rain (No rain, Light rain, Moderate rain, Heavy rain). Choose the best answer for each question below.
The data were collected by:
(A) direct collection by observation;
(B) direct collection by experiment;
(C) direct collection by a questionnaire;
(D) indirect collection.`, `(A) direct collection by observation.`],
    ["2", `The data about the rainfall are
(A) non-numerical data that cannot be ordered;
(B) non-numerical data that can be ordered;
(C) discrete data;
(D) continuous data.`, `(D) continuous data.`],
    ["3", `The data about the level of rain are
(A) non-numerical data that cannot be ordered;
(B) non-numerical data that can be ordered;
(C) discrete data;
(D) continuous data.`, `(B) non-numerical data that can be ordered.`],
    ["4", `To show the numbers of days with no rain, light rain, moderate rain and heavy rain in a month, which chart should we use?
(A) A line graph;
(B) A pie chart;
(C) A bar chart;
(D) A double bar chart.`, `(C) A bar chart.`],
    ["5", `To show the percentages of days with no rain, light rain, moderate rain and heavy rain in a month, which chart should we use?
(A) A line graph;
(B) A pie chart;
(C) A bar chart;
(D) A double bar chart.`, `(B) A pie chart.`],
    ["6", `To show the differences in rainfall in one day in 5 big cities, which chart should we use?
(A) A line graph;
(B) A pie chart;
(C) A bar chart;
(D) A double bar chart.`, `(C) A bar chart.`],
    ["7", `To show how the rainfall in one city changes during a month, which chart should we use?
(A) A line graph;
(B) A pie chart;
(C) A bar chart;
(D) A double bar chart.`, `(A) A line graph.`],
    ["8", `To compare the rainfall in two cities in each month of 2023, which chart should we use?
(A) A line graph;
(B) A pie chart;
(C) A double bar chart;
(D) A pictograph.`, `(C) A double bar chart.`],
    ["5.20", `Just before the semi-finals of a school football tournament, the school newsletter asked the students: "Which team do you think will win the tournament?" with 4 choices:
A. Team Alpha
B. Team Beta
C. Team Gamma
D. Team Delta
The newsletter received 2 000 answers: 820 chose A, 410 chose B, 170 chose C and 600 chose D.
a) How were the data collected?
b) Choose a chart to show the collected data. Draw that chart.
c) To show the percentage of votes for each team, which chart should we use?`,
      `a) Directly, by a questionnaire.
b) A bar chart with four bars: Team Alpha 820, Team Beta 410, Team Gamma 170, Team Delta 600.
c) A pie chart (Alpha 41%, Beta 20.5%, Gamma 8.5%, Delta 30%).`, GRID],
    ["5.21", [`The charts in Figure 5.3 and Figure 5.13 show the world rankings of Team X and Team Y in 10 years, from 2014 to 2023.`, `a) Do the two charts show the same data?
b) Are the world rankings of Team X discrete or continuous data?
c) Compare how the axes are drawn in the two charts. What is the advantage of the chart in Figure 5.13 for seeing the trend of the rankings?`],
      `a) Yes.
b) Discrete data.
c) In the first chart, the numbers on the vertical axis increase upwards. In Figure 5.13, the vertical axis is reversed: the numbers increase downwards and the years are at the top. A smaller number is a better ranking, so in Figure 5.13 a line going up means the team is improving, which makes the trend easier to see.`],
    ["5.22", [`Look at the chart in Figure 5.14.`, `a) Make a statistical table for the data in the chart.
b) Describe the trend of the CO₂ emissions of Country Z during this time. How many times greater were the emissions in 2019 than in 1990?
c) The sources of CO₂ emissions of Country Z in 2019 are shown in Figure 5.15. Find the amount of CO₂ from each source.`],
      `a) CO₂ emissions (thousand tonnes): 1990: 18 000; 1995: 30 500; 2000: 49 800; 2005: 90 200; 2010: 148 600; 2015: 216 300; 2019: 324 000.
b) The emissions kept increasing, faster and faster. 324 000 : 18 000 = 18, so the emissions in 2019 were 18 times those in 1990.
c) In thousand tonnes: electricity and heat 324 000 · 45% = 145 800; manufacturing and building 324 000 · 24% = 77 760; industry 324 000 · 15% = 48 600; transport 324 000 · 12% = 38 880; other 324 000 · 4% = 12 960.`],
    ["5.23", `The chart in Figure 5.16 shows the government health spending of Country P and Country Q from 1960 to 2020 (as a percentage of GDP).
a) Are the data about health spending discrete or continuous?
b) Describe the trend of health spending of P and Q. In 2019 the spending of P and Q was 7.9% and 13.9%. Give a possible reason why the spending in 2020 rose sharply compared with 2019.
c) Make a statistical table for the data in the chart.
d) The GDP of Country Q in 2020 was 20 000 billion USD. Find the amount Q spent on health care in 2020.`,
      `a) Continuous data.
b) The health spending of both countries tended to increase. It may have risen sharply in 2020 because of the COVID-19 pandemic.
c) Country P (%): 1960: 3; 1970: 3.5; 1980: 4.6; 1990: 4.4; 2000: 5.6; 2010: 8.1; 2020: 10.
Country Q (%): 1960: 1.2; 1970: 2.4; 1980: 3.5; 1990: 4.6; 2000: 5.5; 2010: 7.9; 2020: 16.
d) 20 000 · 16% = 3 200 (billion USD).`],
    ["5.24", [`The sex ratio at birth is the number of baby boys born per 100 baby girls in a certain period, usually 1 year. The numbers of baby boys per 100 baby girls (written X) born in Country M from 2002 to 2021 are given in the table below:`, `a) Choose a chart to show the table above. Draw that chart.
b) At the normal biological level, this ratio is usually between 104 and 106 boys per 100 girls. Comment on the sex ratio at birth in Country M compared with the normal biological level.
c) The chart in Figure 5.17 shows the sex ratio at birth by region of Country M in 2020. Which regions have a sex ratio higher than the national level (the value of X in 2020)? Which region has a ratio at the normal biological level?`],
      `a) A line graph, because the data change over 20 years.
b) The ratio was higher than the normal level in every year. It rose from 107.4 in 2002 to 112.4 in 2012 and 2013, then fell slowly to 111.3 in 2021.
c) In 2020, X = 111.6. Region 1 (112.5) and Region 2 (113.4) are higher than the national level. Region 4 (105.8) is at the normal biological level.`, GRID],
    ["5.25", [`The table below shows the amounts of plastic waste exported by five countries in one year.`, `Choose a chart to show this table. Draw that chart.`],
      `A bar chart with five bars: A 185 400, B 172 900, C 61 200, D 203 700, E 298 500 (tonnes).`, GRID],
  ]);
})();
