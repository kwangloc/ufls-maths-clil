// Interface language (English / Vietnamese). Only the site's own interface text
// is translated; lesson content (terms, lesson and chapter titles, worksheets,
// teaching tips) stays as written in the data files.
//
// The choice is kept in localStorage under STORAGE_KEY, which the standalone
// worksheet page (public/worksheet-i18n.js) reads too. Changing it fires
// LANGUAGE_EVENT on window so that page can reload itself in the new language.
import { useSyncExternalStore } from "react";

export const STORAGE_KEY = "maths-clil-language";
export const LANGUAGE_EVENT = "maths-clil-language-change";

export const LANGUAGES = [
  { code: "en", short: "EN", name: "English" },
  { code: "vi", short: "VN", name: "Tiếng Việt" },
];

const MESSAGES = {
  en: {
    "language.title": "Language",
    "language.change": "Change language",

    "nav.main": "Main navigation",
    "nav.home": "Home",
    "nav.terms": "Maths term",
    "nav.flashcards": "Flashcard",
    "nav.worksheets": "Worksheet",
    "nav.tips": "Teaching tips",
    "nav.about": "About us",
    "nav.homeLink": "The Hunt home",
    "nav.grades": "{section} grades",

    "section.terms": "Maths terms",
    "section.flashcards": "Flashcards",
    "section.worksheets": "Worksheets",
    "section.tips": "Teaching tips",
    "section.about": "About us",
    "section.terms.inline": "maths terms",
    "section.flashcards.inline": "flashcards",
    "section.worksheets.inline": "worksheets",

    "grade": "Grade {grade}",
    "comingSoon": "Coming soon",
    "grade.comingSoonTitle": "Grade {grade} <em>coming soon.</em>",
    "grade.preparing": "We're preparing {resource} for this grade.",
    "grade.exploreSix": "Explore Grade 6",

    "volume": "Volume {number}",
    "chapter.label": "Chapter {roman}:",
    "chapter.short": "Chapter {roman}",
    "lesson": "Lesson {number}",
    "allLessons": "All lessons",
    "breadcrumb": "Breadcrumb",

    "path.label": "Learning path",
    "path.learn": "Learn the terms",
    "path.practise": "Practise with flashcards",
    "path.doWorksheet": "Practice with worksheet",
    "path.doWorksheets": "Practice with worksheets",
    "path.practiseChapter": "Practise {chapter} flashcards",
    "path.doLessonWorksheet": "Do the Lesson {number} worksheet",
    "path.doChapterWorksheets": "Do the {chapter} worksheets",
    "path.reviewChapterTerms": "Review the {chapter} terms",
    "path.chapterFlashcards": "{chapter} flashcards",
    "path.doChapterReview": "Do the {chapter} review",
    "path.startLesson": "Start Lesson {number}: learn the terms",
    "path.chapterReview": "{chapter} review",
    "path.doNamedWorksheet": "Do {name}",
    "path.whatsNext": "What's next",
    "path.previousNext": "Previous and next",
    "path.previous": "Previous",
    "path.next": "Next",

    "empty.title": "Nothing here yet",

    "guide.title": "User guide",
    "guide.text": "Watch this short video to see how to use the site.",
    "guide.unsupported": "Your browser cannot play this video.",
    "feedback.title": "Questions & Feedback",
    "feedback.submit": "Comment",
    "feedback.message": "Leave a message...",
    "feedback.name": "Your name",
    "feedback.email": "Your email (optional)",

    "home.welcome": "Welcome to The Hunt",
    "home.quote": "\"Hunt the terms, grasp Mathematics\"",
    "home.sub": "— assisting you with Mathematics teaching materials.",
    "home.logoAlt": "Home search logo",
    "home.info1":
      "The Hunt is a dedicated digital website designed specifically for educators teaching Secondary school Mathematics in English.",
    "home.info2":
      "Based on the Kết nối tri thức với cuộc sống curriculum, our platform provides you with practical, ready-to-use resources to make your bilingual lessons engaging and effective.",
    "home.start": "Where will we <em>start?</em>",
    "home.terms.text":
      "Discover key concepts in English, with examples and pronunciation.",
    "home.terms.cta": "Explore glossary",
    "home.flashcards.text":
      "Flip each card, test your memory, and make new words stick.",
    "home.flashcards.cta": "Start practising",
    "home.worksheets.text":
      "Find lesson materials and continue learning beyond the screen.",
    "home.worksheets.cta": "Browse resources",
    "home.tips.text":
      "Find practical ideas for engaging, language-rich maths lessons.",
    "home.tips.cta": "Explore teaching tips",
    "home.about.text": "Get to know about us",
    "home.about.cta": "Learn about us",

    "about.eyebrow": "ABOUT US",
    "about.title": "Learning maths <em>with language.</em>",
    "about.lead":
      "Our goal is to help teachers and learners build confidence through CLIL-based maths vocabulary.",
    "about.p1":
      "<strong>The Hunt</strong> is a dedicated digital website designed specifically for educators teaching Secondary school Mathematics in English.",
    "about.p2":
      "Based on the <strong>Kết nối tri thức với cuộc sống</strong> curriculum, our platform provides you with practical, ready-to-use resources to make your bilingual lessons engaging and effective.",
    "about.planetAlt": "A ringed purple planet",
    "about.teamTitle": "The Hunt <em>team</em>",
    "about.teamText":
      "We are a group of English education students from the University of Foreign Language Studies – University of Da Nang.",

    "terms.eyebrow": "YOUR MATHS GLOSSARY",
    "terms.title": "Maths terms, <em>made clear.</em>",
    "terms.description":
      "Build your mathematical vocabulary in English and Vietnamese.",
    "terms.openLesson": "Open lesson",
    "terms.noLessons": "No lessons available yet for this chapter.",
    "terms.search": "Search a term, translation or example...",
    "terms.clearSearch": "Clear search",
    "terms.lessonPicker": "Lesson",
    "terms.found": "<strong>{count}</strong> terms found",
    "terms.direction": "English ↔ Vietnamese",
    "terms.colEnglish": "ENGLISH TERM",
    "terms.colVietnamese": "VIETNAMESE",
    "terms.colExample": "EXAMPLE",
    "terms.colIpa": "IPA",
    "terms.hear": "Hear English pronunciation",
    "terms.noMatch": "No terms match your search. Try another keyword.",
    "terms.realLife": "Real-life Maths",
    "terms.previewNow": "PREVIEW NOW",
    "terms.previewLabel":
      "Preview the Real-life Maths PowerPoint presentation for Lesson {number}",
    "terms.previewSoon": "PREVIEW COMING SOON",
    "terms.previewSoonLabel":
      "Presentation preview for Lesson {number} coming soon",
    "terms.realLifeText":
      "Bring Math to our life! Explore our ready-to-use PowerPoint slideshow designed to teach Mathematics through daily, real-world scenarios.",
    "terms.realLifeItem1":
      "Feel free to download and customize according to your preference",
    "terms.realLifeItem2": "Assist you as a source of lesson plans",

    "flash.eyebrow": "ACTIVE RECALL",
    "flash.title": "Flip it. <em>Learn it.</em>",
    "flash.description":
      "Practise key maths vocabulary with your flashcard deck.",
    "flash.modeSelector": "Study mode selector",
    "flash.mode.flashcard": "Flashcard",
    "flash.mode.multipleChoice": "Multiple choice",
    "flash.mode.activeRecall": "Active recall",
    "flash.mode.fillTheGap": "Fill the gap",
    "flash.englishTerm": "ENGLISH TERM",
    "flash.vietnameseTerm": "VIETNAMESE TERM",
    "flash.vietnamese": "VIETNAMESE",
    "flash.recallHeader": "Fill in the English word",
    "flash.recallPlaceholder": "Type the English term",
    "flash.incorrect": "Incorrect — the correct answer is",
    "flash.correctAnswer": "Correct answer:",
    "flash.check": "Check",
    "flash.skip": "Skip",
    "flash.noCards": "No flashcards found. Try another search.",
    "flash.progress": "Flashcard progress",
    "flash.flip": "Flip flashcard",
    "flash.markReview": "Mark word for review",
    "flash.markReviewShort": "Mark for review",
    "flash.listen": "Listen to pronunciation",
    "flash.hintFront": "Flip the card to see Vietnamese and example",
    "flash.hintBack": "Flip the card to see the English term",
    "flash.previous": "Previous flashcard",
    "flash.next": "Next flashcard",
    "flash.search": "Find a flashcard...",
    "flash.reverse": "Reverse card direction",
    "flash.wordsToReview": "Words to review",
    "flash.noReview": "No words marked for review yet.",
    "flash.chooseMeaning": "CHOOSE THE CORRECT MEANING",
    "flash.noChapter": "No flashcards available yet for this chapter.",

    "gap.exercise": "Fill the gap exercise",
    "gap.none": "No fill the gap exercises available yet for this chapter.",
    "gap.position": "Lesson {number} · {index} of {total}",
    "gap.chooseLesson": "Choose lesson",
    "gap.wordBank": "Word bank",
    "gap.wordBankTitle": "WORD BANK",
    "gap.hint": "Drag a word into a blank, or select a word and tap a blank.",
    "gap.instructions":
      "Exercises: Fill in the blanks with the correct terms from the word bank.",
    "gap.blank": "Blank {number}",
    "gap.correctAnswers": "Correct answers",
    "gap.check": "Check answers",
    "gap.nextLesson": "Next lesson",

    "sheets.eyebrow": "PRACTISE & APPLY",
    "sheets.title": "Your learning <em>toolkit.</em>",
    "sheets.description":
      "Choose a chapter to explore interactive maths worksheets.",
    "sheets.chapterDescription":
      "Choose a lesson and complete its interactive worksheet on this site.",
    "sheets.introTitle": "Maths CLIL worksheets",
    "sheets.introText":
      "Complete each worksheet here. Your answers are saved in this browser. Use Print / Save as PDF inside the worksheet to open the original.",
    "sheets.total": "{count} resources",
    "sheets.cardReview": "{chapter} · Review",
    "sheets.cardLesson": "{chapter} · Lesson {number}",
    "sheets.start": "Start worksheet",
    "sheets.none": "No worksheets available yet for this chapter.",
    "sheets.mixedPractice": "Mixed practice {number}",
    "sheets.pdfChapterDescription":
      "Choose a worksheet to read it here, print it or download the PDF.",
    "sheets.pdfIntroText":
      "Each worksheet opens on this site as a PDF. Print it or download it to write your answers.",
    "sheets.open": "Open worksheet",
    "sheets.pdfDescription":
      "Read the worksheet below, then print it or download the PDF to write your answers.",
    "sheets.grade7OnlineChapterDescription":
      "Grade 7 worksheets can be completed online, checked, and then printed.",
    "sheets.grade7OnlineIntro":
      "Complete each worksheet online or try its topic-based practice set. Your work is saved in this browser; check suggested answers before opening the full original PDF to print.",
    "sheets.grade7OnlineDescription":
      "Complete the questions online and check the suggested answers before opening or downloading the original PDF.",
    "sheets.doOnlineWorksheet": "Do worksheet online",
    "sheets.openPdf": "Open in a new tab",
    "sheets.downloadPdf": "Download PDF",
    "sheets.pdfFrame": "Worksheet PDF: {title}",
    "sheets.pdfFallback": "If the worksheet does not show here, open it in a new tab.",
    "sheets.notFound": "Worksheet not found",

    "tips.eyebrow": "FOR TEACHERS",
    "tips.title": "Teach with <em>purpose.</em>",
    "tips.description":
      "Ideas and practical guidance for bringing language and maths together.",
    "tips.detailEyebrow": "TEACHING TIP",

    "talk.title": "Let’s talk <span>Math</span>!",
    "talk.subtitle": "How to operate your Math lessons.",
    "talk.core": "Let’s<br />talk",
    "talk.coreLabel": "Let’s talk: start with Read",
    "talk.moves": "Talk moves",
    "talk.breadcrumb": "Let’s talk: {move}",
    "talk.count": "Move {number} of {total}",
    "talk.soundsLike": "What it might sound like",
    "talk.listen": "Listen",
    "talk.listenTo": "Listen to {code}",
    "talk.listenExample": "Listen to the example for {code}",
    "talk.copy": "Copy",
    "talk.copied": "Copied",

    "explorer.lessons": "Lessons",
    "explorer.lessonsLabel": "Lessons in this chapter",
    "explorer.found": "<strong>{count}</strong> terms found in all lessons and grades",
    "explorer.noTerms": "No terms in this lesson yet.",
    "explorer.illustration": "Illustration of {term}",
    "explorer.illustrationSoon": "Illustration coming soon",
    "explorer.listen": "Listen",
    "explorer.choose": "Choose a term to see it here.",

    "termSearch.placeholder": "Search a maths word, e.g. “vertex”",
    "termSearch.label": "Search maths terms",
    "termSearch.none": "No terms match “{query}”.",
    "termSearch.listen": "Listen to {term}",
    "termSearch.where": "Grade {grade} · {lesson}",
    "explorer.otherGrade": "Grade {grade} · {lesson}",

    "footer.explore": "Explore",
    "footer.contact": "Contact",
  },

  vi: {
    "language.title": "Ngôn ngữ",
    "language.change": "Đổi ngôn ngữ",

    "nav.main": "Điều hướng chính",
    "nav.home": "Trang chủ",
    "nav.terms": "Thuật ngữ",
    "nav.flashcards": "Thẻ ghi nhớ",
    "nav.worksheets": "Bài tập",
    "nav.tips": "Mẹo giảng dạy",
    "nav.about": "Về chúng tôi",
    "nav.homeLink": "Trang chủ The Hunt",
    "nav.grades": "Các lớp của mục {section}",

    "section.terms": "Thuật ngữ Toán",
    "section.flashcards": "Thẻ ghi nhớ",
    "section.worksheets": "Bài tập",
    "section.tips": "Mẹo giảng dạy",
    "section.about": "Về chúng tôi",
    "section.terms.inline": "thuật ngữ Toán",
    "section.flashcards.inline": "thẻ ghi nhớ",
    "section.worksheets.inline": "bài tập",

    "grade": "Lớp {grade}",
    "comingSoon": "Sắp ra mắt",
    "grade.comingSoonTitle": "Lớp {grade} <em>sắp ra mắt.</em>",
    "grade.preparing": "Chúng tôi đang chuẩn bị {resource} cho lớp này.",
    "grade.exploreSix": "Khám phá Lớp 6",

    "volume": "Tập {number}",
    "chapter.label": "Chương {roman}:",
    "chapter.short": "Chương {roman}",
    "lesson": "Bài {number}",
    "allLessons": "Tất cả các bài",
    "breadcrumb": "Đường dẫn trang",

    "path.label": "Lộ trình học",
    "path.learn": "Học thuật ngữ",
    "path.practise": "Luyện tập với thẻ ghi nhớ",
    "path.doWorksheet": "Làm bài tập",
    "path.doWorksheets": "Làm các bài tập",
    "path.practiseChapter": "Luyện thẻ ghi nhớ {chapter}",
    "path.doLessonWorksheet": "Làm bài tập Bài {number}",
    "path.doChapterWorksheets": "Làm các bài tập {chapter}",
    "path.reviewChapterTerms": "Ôn lại thuật ngữ {chapter}",
    "path.chapterFlashcards": "Thẻ ghi nhớ {chapter}",
    "path.doChapterReview": "Làm bài ôn tập {chapter}",
    "path.startLesson": "Bắt đầu Bài {number}: học thuật ngữ",
    "path.chapterReview": "Ôn tập {chapter}",
    "path.doNamedWorksheet": "Làm {name}",
    "path.whatsNext": "Tiếp theo là gì",
    "path.previousNext": "Trước và sau",
    "path.previous": "Trước",
    "path.next": "Tiếp",

    "empty.title": "Chưa có nội dung",

    "guide.title": "Hướng dẫn sử dụng",
    "guide.text": "Xem video ngắn này để biết cách sử dụng trang web.",
    "guide.unsupported": "Trình duyệt của bạn không phát được video này.",
    "feedback.title": "Câu hỏi & Góp ý",
    "feedback.submit": "Gửi bình luận",
    "feedback.message": "Để lại lời nhắn...",
    "feedback.name": "Tên của bạn",
    "feedback.email": "Email của bạn (không bắt buộc)",

    "home.welcome": "Chào mừng đến với The Hunt",
    "home.quote": "\"Săn thuật ngữ, nắm vững Toán học\"",
    "home.sub": "— đồng hành cùng bạn với tài liệu giảng dạy môn Toán.",
    "home.logoAlt": "Biểu tượng tìm kiếm trang chủ",
    "home.info1":
      "The Hunt là nền tảng số dành riêng cho giáo viên dạy môn Toán cấp Trung học cơ sở bằng tiếng Anh.",
    "home.info2":
      "Dựa trên bộ sách Kết nối tri thức với cuộc sống, nền tảng của chúng tôi cung cấp các tài liệu thiết thực, sẵn sàng sử dụng để giúp những tiết học song ngữ của bạn hấp dẫn và hiệu quả.",
    "home.start": "Chúng ta sẽ <em>bắt đầu từ đâu?</em>",
    "home.terms.text":
      "Khám phá các khái niệm quan trọng bằng tiếng Anh, kèm ví dụ và cách phát âm.",
    "home.terms.cta": "Xem bảng thuật ngữ",
    "home.flashcards.text":
      "Lật từng thẻ, kiểm tra trí nhớ và ghi nhớ từ mới thật lâu.",
    "home.flashcards.cta": "Bắt đầu luyện tập",
    "home.worksheets.text":
      "Tìm tài liệu bài học và tiếp tục học tập ngoài màn hình.",
    "home.worksheets.cta": "Xem tài liệu",
    "home.tips.text":
      "Tìm ý tưởng thiết thực cho những tiết Toán hấp dẫn, giàu ngôn ngữ.",
    "home.tips.cta": "Xem mẹo giảng dạy",
    "home.about.text": "Tìm hiểu về chúng tôi",
    "home.about.cta": "Tìm hiểu thêm",

    "about.eyebrow": "VỀ CHÚNG TÔI",
    "about.title": "Học Toán <em>cùng ngôn ngữ.</em>",
    "about.lead":
      "Mục tiêu của chúng tôi là giúp giáo viên và học sinh tự tin hơn nhờ vốn từ vựng Toán học theo phương pháp CLIL.",
    "about.p1":
      "<strong>The Hunt</strong> là trang web học liệu số dành riêng cho giáo viên dạy Toán trung học cơ sở bằng tiếng Anh.",
    "about.p2":
      "Dựa trên chương trình <strong>Kết nối tri thức với cuộc sống</strong>, nền tảng của chúng tôi cung cấp tài liệu thiết thực, dùng được ngay, giúp tiết học song ngữ của bạn sinh động và hiệu quả.",
    "about.planetAlt": "Hành tinh tím có vành đai",
    "about.teamTitle": "Nhóm <em>The Hunt</em>",
    "about.teamText":
      "Chúng tôi là nhóm sinh viên ngành Sư phạm Tiếng Anh, Trường Đại học Ngoại ngữ – Đại học Đà Nẵng.",

    "terms.eyebrow": "BẢNG THUẬT NGỮ TOÁN HỌC",
    "terms.title": "Thuật ngữ Toán, <em>thật dễ hiểu.</em>",
    "terms.description":
      "Xây dựng vốn từ vựng Toán học bằng tiếng Anh và tiếng Việt.",
    "terms.openLesson": "Mở bài học",
    "terms.noLessons": "Chương này chưa có bài học nào.",
    "terms.search": "Tìm thuật ngữ, bản dịch hoặc ví dụ...",
    "terms.clearSearch": "Xoá tìm kiếm",
    "terms.lessonPicker": "Bài học",
    "terms.found": "Tìm thấy <strong>{count}</strong> thuật ngữ",
    "terms.direction": "Tiếng Anh ↔ Tiếng Việt",
    "terms.colEnglish": "THUẬT NGỮ TIẾNG ANH",
    "terms.colVietnamese": "TIẾNG VIỆT",
    "terms.colExample": "VÍ DỤ",
    "terms.colIpa": "PHIÊN ÂM",
    "terms.hear": "Nghe phát âm tiếng Anh",
    "terms.noMatch": "Không có thuật ngữ nào khớp. Hãy thử từ khoá khác.",
    "terms.realLife": "Toán học trong đời sống",
    "terms.previewNow": "XEM NGAY",
    "terms.previewLabel":
      "Xem trước bài trình chiếu PowerPoint Toán học trong đời sống của Bài {number}",
    "terms.previewSoon": "SẮP CÓ BẢN XEM TRƯỚC",
    "terms.previewSoonLabel": "Bản xem trước bài trình chiếu của Bài {number} sắp ra mắt",
    "terms.realLifeText":
      "Đưa Toán học vào cuộc sống! Khám phá bộ trình chiếu PowerPoint sẵn sàng sử dụng, được thiết kế để dạy Toán qua các tình huống thực tế hằng ngày.",
    "terms.realLifeItem1": "Thoải mái tải về và chỉnh sửa theo ý bạn",
    "terms.realLifeItem2": "Hỗ trợ bạn như một nguồn tham khảo cho giáo án",

    "flash.eyebrow": "GHI NHỚ CHỦ ĐỘNG",
    "flash.title": "Lật thẻ. <em>Nhớ ngay.</em>",
    "flash.description":
      "Luyện tập các từ vựng Toán quan trọng với bộ thẻ ghi nhớ của bạn.",
    "flash.modeSelector": "Chọn chế độ học",
    "flash.mode.flashcard": "Thẻ ghi nhớ",
    "flash.mode.multipleChoice": "Trắc nghiệm",
    "flash.mode.activeRecall": "Nhớ lại chủ động",
    "flash.mode.fillTheGap": "Điền vào chỗ trống",
    "flash.englishTerm": "THUẬT NGỮ TIẾNG ANH",
    "flash.vietnameseTerm": "THUẬT NGỮ TIẾNG VIỆT",
    "flash.vietnamese": "TIẾNG VIỆT",
    "flash.recallHeader": "Điền từ tiếng Anh",
    "flash.recallPlaceholder": "Nhập thuật ngữ tiếng Anh",
    "flash.incorrect": "Chưa đúng — đáp án đúng là",
    "flash.correctAnswer": "Đáp án đúng:",
    "flash.check": "Kiểm tra",
    "flash.skip": "Bỏ qua",
    "flash.noCards": "Không tìm thấy thẻ nào. Hãy thử tìm từ khác.",
    "flash.progress": "Tiến độ thẻ ghi nhớ",
    "flash.flip": "Lật thẻ",
    "flash.markReview": "Đánh dấu từ cần ôn",
    "flash.markReviewShort": "Đánh dấu để ôn",
    "flash.listen": "Nghe phát âm",
    "flash.hintFront": "Lật thẻ để xem nghĩa tiếng Việt và ví dụ",
    "flash.hintBack": "Lật thẻ để xem thuật ngữ tiếng Anh",
    "flash.previous": "Thẻ trước",
    "flash.next": "Thẻ tiếp theo",
    "flash.search": "Tìm thẻ ghi nhớ...",
    "flash.reverse": "Đảo chiều thẻ",
    "flash.wordsToReview": "Từ cần ôn",
    "flash.noReview": "Chưa có từ nào được đánh dấu để ôn.",
    "flash.chooseMeaning": "CHỌN NGHĨA ĐÚNG",
    "flash.noChapter": "Chương này chưa có thẻ ghi nhớ.",

    "gap.exercise": "Bài tập điền vào chỗ trống",
    "gap.none": "Chương này chưa có bài tập điền vào chỗ trống.",
    "gap.position": "Bài {number} · {index} / {total}",
    "gap.chooseLesson": "Chọn bài",
    "gap.wordBank": "Ngân hàng từ",
    "gap.wordBankTitle": "NGÂN HÀNG TỪ",
    "gap.hint": "Kéo một từ vào chỗ trống, hoặc chọn một từ rồi chạm vào chỗ trống.",
    "gap.instructions":
      "Bài tập: Điền vào chỗ trống các thuật ngữ đúng trong ngân hàng từ.",
    "gap.blank": "Chỗ trống {number}",
    "gap.correctAnswers": "Đáp án đúng",
    "gap.check": "Kiểm tra đáp án",
    "gap.nextLesson": "Bài tiếp theo",

    "sheets.eyebrow": "LUYỆN TẬP & VẬN DỤNG",
    "sheets.title": "Bộ công cụ <em>học tập.</em>",
    "sheets.description":
      "Chọn một chương để khám phá các bài tập Toán tương tác.",
    "sheets.chapterDescription":
      "Chọn một bài và hoàn thành bài tập tương tác ngay trên trang này.",
    "sheets.introTitle": "Bài tập Maths CLIL",
    "sheets.introText":
      "Hoàn thành từng bài tập ngay tại đây. Câu trả lời được lưu trong trình duyệt này. Dùng nút In / Lưu PDF trong bài tập để mở bản gốc.",
    "sheets.total": "{count} tài liệu",
    "sheets.cardReview": "{chapter} · Ôn tập",
    "sheets.cardLesson": "{chapter} · Bài {number}",
    "sheets.start": "Bắt đầu làm bài",
    "sheets.none": "Chương này chưa có bài tập.",
    "sheets.mixedPractice": "Luyện tập tổng hợp {number}",
    "sheets.pdfChapterDescription":
      "Chọn một bài tập để xem ngay tại đây, in ra hoặc tải bản PDF.",
    "sheets.pdfIntroText":
      "Mỗi bài tập mở trên trang này dưới dạng PDF. In ra hoặc tải về để ghi câu trả lời.",
    "sheets.open": "Mở bài tập",
    "sheets.pdfDescription":
      "Đọc bài tập bên dưới, sau đó in ra hoặc tải bản PDF để ghi câu trả lời.",
    "sheets.grade7OnlineChapterDescription":
      "Có thể làm bài tập Toán lớp 7 trực tuyến, kiểm tra đáp án rồi in ra.",
    "sheets.grade7OnlineIntro":
      "Làm bài tập trực tuyến hoặc thử phần luyện tập theo chủ đề. Bài làm được lưu trong trình duyệt này; hãy kiểm tra đáp án gợi ý trước khi mở bản PDF gốc đầy đủ để in.",
    "sheets.grade7OnlineDescription":
      "Làm bài trực tuyến và kiểm tra đáp án gợi ý trước khi mở hoặc tải bản PDF gốc.",
    "sheets.doOnlineWorksheet": "Làm bài trực tuyến",
    "sheets.openPdf": "Mở trong thẻ mới",
    "sheets.downloadPdf": "Tải PDF",
    "sheets.pdfFrame": "Bài tập PDF: {title}",
    "sheets.pdfFallback": "Nếu bài tập không hiện ở đây, hãy mở trong thẻ mới.",
    "sheets.notFound": "Không tìm thấy bài tập",

    "tips.eyebrow": "DÀNH CHO GIÁO VIÊN",
    "tips.title": "Dạy học <em>có mục tiêu.</em>",
    "tips.description":
      "Ý tưởng và hướng dẫn thiết thực để kết hợp ngôn ngữ với Toán học.",
    "tips.detailEyebrow": "MẸO GIẢNG DẠY",

    "talk.title": "Cùng nói <span>Toán</span>!",
    "talk.subtitle": "Cách tổ chức các hoạt động nói trong giờ Toán.",
    "talk.core": "Cùng<br />nói",
    "talk.coreLabel": "Cùng nói: bắt đầu với Read",
    "talk.moves": "Các hoạt động nói",
    "talk.breadcrumb": "Cùng nói: {move}",
    "talk.count": "Hoạt động {number}/{total}",
    "talk.soundsLike": "Có thể nói như sau",
    "talk.listen": "Nghe",
    "talk.listenTo": "Nghe {code}",
    "talk.listenExample": "Nghe ví dụ của {code}",
    "talk.copy": "Sao chép",
    "talk.copied": "Đã sao chép",

    "explorer.lessons": "Các bài học",
    "explorer.lessonsLabel": "Các bài học trong chương",
    "explorer.found": "Tìm thấy <strong>{count}</strong> thuật ngữ trong tất cả các bài và các lớp",
    "explorer.noTerms": "Bài này chưa có thuật ngữ nào.",
    "explorer.illustration": "Hình minh hoạ cho {term}",
    "explorer.illustrationSoon": "Hình minh hoạ sắp có",
    "explorer.listen": "Nghe",
    "explorer.choose": "Chọn một thuật ngữ để xem ở đây.",

    "termSearch.placeholder": "Tìm từ Toán học, ví dụ “vertex”",
    "termSearch.label": "Tìm thuật ngữ Toán",
    "termSearch.none": "Không có thuật ngữ nào khớp với “{query}”.",
    "termSearch.listen": "Nghe {term}",
    "termSearch.where": "Lớp {grade} · {lesson}",
    "explorer.otherGrade": "Lớp {grade} · {lesson}",

    "footer.explore": "Khám phá",
    "footer.contact": "Liên hệ",
  },
};

function isLanguage(code) {
  return LANGUAGES.some((language) => language.code === code);
}

function readStoredLanguage() {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    return isLanguage(stored) ? stored : "en";
  } catch {
    return "en";
  }
}

let currentLanguage =
  typeof window === "undefined" ? "en" : readStoredLanguage();
const listeners = new Set();

function applyLanguage(code) {
  currentLanguage = code;
  if (typeof document !== "undefined") document.documentElement.lang = code;
  listeners.forEach((listener) => listener());
}

if (typeof window !== "undefined") {
  document.documentElement.lang = currentLanguage;
  // Another tab changed the language.
  window.addEventListener("storage", (event) => {
    if (event.key === STORAGE_KEY) applyLanguage(readStoredLanguage());
  });
}

export function getLanguage() {
  return currentLanguage;
}

export function setLanguage(code) {
  if (!isLanguage(code) || code === currentLanguage) return;
  try {
    window.localStorage.setItem(STORAGE_KEY, code);
  } catch {
    // Storage blocked: the choice still applies until the page is reloaded.
  }
  applyLanguage(code);
  window.dispatchEvent(new CustomEvent(LANGUAGE_EVENT, { detail: code }));
}

function subscribe(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

/** The current language code; re-renders the component when it changes. */
export function useLanguage() {
  return useSyncExternalStore(subscribe, getLanguage, () => "en");
}

/**
 * Translates `key` in the current language, filling {name} placeholders from
 * `vars`. Falls back to English, then to the key itself.
 */
export function t(key, vars) {
  const text = MESSAGES[currentLanguage][key] ?? MESSAGES.en[key] ?? key;
  if (!vars) return text;
  return text.replace(/\{(\w+)\}/g, (match, name) =>
    name in vars ? String(vars[name]) : match,
  );
}

/** Hook form of t: subscribes the component to language changes. */
export function useT() {
  useLanguage();
  return t;
}

/** Props for rendering a message that contains <em>/<strong> markup. */
export function html(key, vars) {
  return { dangerouslySetInnerHTML: { __html: t(key, vars) } };
}
