// Talk moves for the "Let's talk Math!" section of Teaching tips, from
// "25 khung câu chung cho cả chương trình": 5 moves x 5 sentence frames.
//
// For each frame: the teacher's question (`frame`), its Vietnamese (`vi`) and
// the teacher's line of the first example (Chapter I). Students' answers are
// left out on purpose. Text in [square brackets] is replaced to suit the
// lesson and is highlighted on the page.
const talkMoves = [
  {
    id: "read",
    label: "Read",
    vi: "Đọc đề",
    color: "var(--topic-number)",
    frames: [
      {
        code: "R1",
        title: "Read symbols",
        frame: "Read this aloud: [expression].",
        vi: "Đọc to [biểu thức].",
        example: "Read this aloud: 2³ = 8.",
      },
      {
        code: "R2",
        title: "Find the given",
        frame: "What are we given? What do we need to find?",
        vi: "Đề cho gì? Cần tìm gì?",
        example: "Find x if x + 4 = 9. What are we given? What do we need to find?",
      },
      {
        code: "R3",
        title: "Spot the maths word",
        frame: "Which word in the question is a maths word? What does it mean here?",
        vi: "Từ nào là từ toán học? Ở đây nó nghĩa là gì?",
        example: "“Find the product of 3 and 4.” Which word is a maths word?",
      },
      {
        code: "R4",
        title: "Read a diagram",
        frame: "Look at the [diagram / number line / table]. What does it show?",
        vi: "Nhìn [hình / tia số / bảng]. Nó cho thấy gì?",
        example: "Look at the number line with 3 and 5. What does it show?",
      },
      {
        code: "R5",
        title: "Say it in your own words",
        frame: "Can you say the question in your own words?",
        vi: "Em nói lại đề bằng lời của mình được không?",
        example: "“Calculate 20 − 2 × 3².” Can you say it in your own words?",
      },
    ],
  },
  {
    id: "describe",
    label: "Describe",
    vi: "Mô tả",
    color: "#f472b6",
    frames: [
      {
        code: "D1",
        title: "Tell the steps",
        frame: "Describe how you [action].",
        vi: "Mô tả cách [làm gì].",
        example: "Describe how you divide 13 by 4.",
      },
      {
        code: "D2",
        title: "Show it",
        frame: "How can you show [idea] [on a number line / in a diagram]?",
        vi: "Biểu diễn [ý] [trên tia số / bằng hình] thế nào?",
        example: "How can you show 9 − 4 on a number line?",
      },
      {
        code: "D3",
        title: "Choose a method",
        frame: "Which method will you use? Why?",
        vi: "Em sẽ dùng cách nào? Vì sao?",
        example: "Calculate 25 × 7 × 4. Which method will you use? Why?",
      },
      {
        code: "D4",
        title: "Spot a pattern",
        frame: "What do you notice about [these numbers / shapes]?",
        vi: "Em thấy gì về [các số / hình] này?",
        example: "What do you notice about 2¹, 2², 2³, 2⁴ = 2, 4, 8, 16?",
      },
      {
        code: "D5",
        title: "Compare",
        frame: "How are [A] and [B] the same? How are they different?",
        vi: "[A] và [B] giống và khác nhau thế nào?",
        example: "How are 2 + 3 × 4 and (2 + 3) × 4 the same? How are they different?",
      },
    ],
  },
  {
    id: "explain",
    label: "Explain",
    vi: "Giải thích",
    color: "#34d399",
    frames: [
      {
        code: "E1",
        title: "Give a reason",
        frame: "[Question]? Explain your answer.",
        vi: "[Câu hỏi]? Giải thích.",
        example: "Does 5 belong to A = {1; 2; 3}? Explain your answer.",
      },
      {
        code: "E2",
        title: "Define",
        frame: "What is [a term]?",
        vi: "[Thuật ngữ] là gì?",
        example: "What is the empty set?",
      },
      {
        code: "E3",
        title: "Explain a step",
        frame: "Why did you [step]?",
        vi: "Vì sao em [làm bước này]?",
        example: "In 2 + 3 × 4, why did you calculate 3 × 4 first?",
      },
      {
        code: "E4",
        title: "Check the answer",
        frame: "How can you check your answer?",
        vi: "Em kiểm tra đáp án thế nào?",
        example: "You found x = 5 for x + 4 = 9. How can you check your answer?",
      },
      {
        code: "E5",
        title: "Example and non-example",
        frame: "Can you give an example of [concept]? And a non-example?",
        vi: "Cho một ví dụ đúng và một ví dụ sai về [khái niệm].",
        example: "Give an example of an element of A = {1; 2; 3}, and a non-example.",
      },
    ],
  },
  {
    id: "argue",
    label: "Argue",
    vi: "Tranh luận",
    color: "#a78bfa",
    frames: [
      {
        code: "A1",
        title: "Disagree",
        frame: "[Name] says [claim]. Do you agree?",
        vi: "[Tên] nói […]. Em có đồng ý không?",
        example: "Nam says 2³ = 6. Do you agree?",
      },
      {
        code: "A2",
        title: "Partly agree",
        frame: "[Name] says [claim]. Is [he / she] right?",
        vi: "Bạn ấy đúng không?",
        example: "Minh says x ≤ 7 means x is less than 7. Is he right?",
      },
      {
        code: "A3",
        title: "Counterexample",
        frame: "Is [statement] always true?",
        vi: "[Mệnh đề] có luôn đúng không?",
        example: "Is a − b = b − a always true?",
      },
      {
        code: "A4",
        title: "Who is right?",
        frame: "[Name 1] got [answer 1] and [Name 2] got [answer 2]. Who is right? Why?",
        vi: "Ai đúng? Vì sao?",
        example: "An got 14 and Bình got 20 for 2 + 3 × 4. Who is right? Why?",
      },
      {
        code: "A5",
        title: "Add to an idea",
        frame: "[Name] says [answer]. Do you want to add something?",
        vi: "Em muốn bổ sung gì cho ý của [Tên]?",
        example: "Hoa says the empty set has no elements. Do you want to add something?",
      },
    ],
  },
  {
    id: "prove",
    label: "Prove",
    vi: "Chứng minh",
    color: "var(--topic-data)",
    frames: [
      {
        code: "P1",
        title: "Reason step by step",
        frame: "Show that [statement].",
        vi: "Chứng tỏ [mệnh đề].",
        example: "Show that 345 = 300 + 40 + 5.",
      },
      {
        code: "P2",
        title: "Use a property",
        frame: "Prove that [statement]. Use [property or rule].",
        vi: "Chứng minh […] bằng [tính chất].",
        example: "Prove that 12 × 101 = 1212. Use the distributive property.",
      },
      {
        code: "P3",
        title: "Work out both sides",
        frame: "Show that [left side] = [right side].",
        vi: "Chứng tỏ [vế trái] = [vế phải].",
        example: "Show that (12 + 5) + 8 = 12 + (5 + 8).",
      },
      {
        code: "P4",
        title: "Prove it is not true",
        frame: "Prove that [statement] is not true.",
        vi: "Chứng minh [mệnh đề] sai.",
        example: "Prove that “there is a natural number x with x + 3 = 2” is not true.",
      },
      {
        code: "P5",
        title: "Draw a conclusion",
        frame: "[Fact 1] and [fact 2]. What can we conclude?",
        vi: "Ta rút ra được điều gì?",
        example: "3 < 5 and 5 < 8. What can we conclude?",
      },
    ],
  },
];

export default talkMoves;
