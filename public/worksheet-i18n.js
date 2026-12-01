// Interface language for the standalone worksheet page and its drawing tools
// (worksheet.html, drawing-pad.js, drawing-check.js). The React app keeps its
// own messages in src/i18n.js; both read the same localStorage key.
//
// Messages are keyed by their English text, so untranslated text simply shows
// in English. Worksheet content (titles, questions, suggested answers) is never
// passed through here.
//
// The page builds its interface once, so when the header's language menu
// changes the language, the page reloads. Answers and drawings are saved to
// localStorage on every change, so nothing is lost.
(function () {
  const STORAGE_KEY = "maths-clil-language";
  const LANGUAGE_EVENT = "maths-clil-language-change";

  const VI = {
    // Page
    "Home": "Trang chủ",
    "Worksheets": "Bài tập",
    "Worksheet": "Bài tập",
    "Breadcrumb": "Đường dẫn trang",
    "Chapter {roman}": "Chương {roman}",
    "Interactive worksheet": "Bài tập tương tác",
    "Worksheet not found": "Không tìm thấy bài tập",
    "Choose a worksheet from the worksheets page.": "Hãy chọn một bài tập trên trang Bài tập.",
    "PRACTISE & APPLY": "LUYỆN TẬP & VẬN DỤNG",
    "Write or draw your answers below. Your work is saved in this browser. Print opens the original worksheet PDF.":
      "Viết hoặc vẽ câu trả lời bên dưới. Bài làm được lưu trong trình duyệt này. Nút In sẽ mở bản PDF gốc của bài tập.",
    "These online exercises are selected practice for this topic. Print opens the complete original worksheet PDF.":
      "Các bài tập trực tuyến này là phần luyện tập chọn lọc theo chủ đề. Nút In sẽ mở bản PDF gốc đầy đủ của bài tập.",
    "Worksheet progress": "Tiến độ làm bài",
    "{completed} of {total} questions completed": "Đã hoàn thành {completed}/{total} câu",
    "Print / Save as PDF": "In / Lưu PDF",
    "Check answers": "Kiểm tra đáp án",
    "Hide answers": "Ẩn đáp án",
    "Clear my answers": "Xoá câu trả lời",
    "The printable PDF is unavailable for this worksheet.": "Bài tập này chưa có bản PDF để in.",
    "Open the PDF manually.": "Mở PDF thủ công.",
    "Your browser blocked the new tab. ": "Trình duyệt đã chặn thẻ mới. ",
    "The original worksheet PDF opened in a new tab. Use its Print button to print or save as PDF.":
      "Bản PDF gốc đã mở trong thẻ mới. Dùng nút In của nó để in hoặc lưu thành PDF.",
    "Saved work could not be loaded or stored in this browser.":
      "Không thể tải hoặc lưu bài làm trong trình duyệt này.",
    "Progress saved on this device.": "Đã lưu tiến độ trên thiết bị này.",
    "Your browser could not save this worksheet. Keep this page open to avoid losing your answers.":
      "Trình duyệt không lưu được bài tập này. Hãy giữ trang này mở để không mất câu trả lời.",
    "Suggested answer": "Đáp án gợi ý",
    "Self-check": "Tự kiểm tra",
    "No suggested answer is provided for this exercise. Compare your work with the original worksheet or your teacher's answer key.":
      "Bài này chưa có đáp án gợi ý. Hãy so sánh bài làm với bài tập gốc hoặc đáp án của giáo viên.",
    "Try this question first": "Hãy thử làm câu này trước",
    "Write or draw your answer above, then select “Check answers” to reveal the suggested answer.":
      "Viết hoặc vẽ câu trả lời ở trên, rồi chọn “Kiểm tra đáp án” để xem đáp án gợi ý.",
    "Suggested answers are shown for questions you have answered. Compare your work and mark each question complete when you are ready.":
      "Đáp án gợi ý được hiện cho các câu bạn đã trả lời. Hãy so sánh bài làm và đánh dấu hoàn thành từng câu khi sẵn sàng.",
    "Suggested answers hidden.": "Đã ẩn đáp án gợi ý.",
    "Figure for question {number}": "Hình cho câu {number}",
    "Write your answer here...": "Viết câu trả lời của bạn ở đây...",
    "Answer to question {number}": "Câu trả lời cho câu {number}",
    "Answer type for question {number}": "Cách trả lời câu {number}",
    "Write": "Viết",
    "Draw": "Vẽ",
    "The drawing tools could not be loaded. Refresh the page to try again.":
      "Không tải được công cụ vẽ. Hãy tải lại trang để thử lại.",
    "Drawing area for question {number}": "Vùng vẽ cho câu {number}",
    "question {number}": "câu {number}",
    "Check my drawing": "Kiểm tra hình vẽ",
    "This drawing cannot be checked automatically. Ask your teacher.":
      "Hình vẽ này không thể chấm tự động. Hãy hỏi giáo viên của bạn.",
    "Mark this question complete": "Đánh dấu đã hoàn thành câu này",
    "Clear all saved answers for this worksheet?": "Xoá tất cả câu trả lời đã lưu của bài tập này?",

    // Maths symbol toolbar
    "Maths symbols for question {number}": "Ký hiệu toán cho câu {number}",
    "Insert {name}": "Chèn {name}",
    "All symbols": "Tất cả ký hiệu",
    "Operations": "Phép tính",
    "Compare": "So sánh",
    "Numbers": "Số",
    "Sets": "Tập hợp",
    "Geometry": "Hình học",
    "plus": "cộng",
    "minus": "trừ",
    "times": "nhân",
    "divided by": "chia",
    "dot (multiply)": "dấu chấm (nhân)",
    "equals": "bằng",
    "not equal to": "khác",
    "approximately equal to": "xấp xỉ bằng",
    "less than": "nhỏ hơn",
    "greater than": "lớn hơn",
    "less than or equal to": "nhỏ hơn hoặc bằng",
    "greater than or equal to": "lớn hơn hoặc bằng",
    "squared": "bình phương",
    "cubed": "lập phương",
    "brackets": "dấu ngoặc tròn",
    "square brackets": "dấu ngoặc vuông",
    "curly brackets": "dấu ngoặc nhọn",
    "fraction bar": "dấu gạch phân số",
    "percent": "phần trăm",
    "square root": "căn bậc hai",
    "pi": "số pi",
    "is divisible by": "chia hết cho",
    "is an element of (belongs to)": "là phần tử của (thuộc)",
    "is not an element of (does not belong to)": "không là phần tử của (không thuộc)",
    "is a subset of": "là tập con của",
    "is not a subset of": "không là tập con của",
    "is a superset of": "chứa tập",
    "is a subset of or equal to": "là tập con hoặc bằng",
    "is a superset of or equal to": "chứa hoặc bằng",
    "union": "hợp",
    "intersection": "giao",
    "empty set": "tập rỗng",
    "natural numbers": "tập số tự nhiên",
    "non-zero natural numbers": "tập số tự nhiên khác 0",
    "integers": "tập số nguyên",
    "degrees": "độ",
    "angle": "góc",
    "triangle": "tam giác",
    "is perpendicular to": "vuông góc với",
    "is parallel to": "song song với",
    "and so on": "và cứ thế tiếp tục",

    // Drawing pad
    "Select": "Chọn",
    "Hand": "Kéo bảng",
    "Line": "Đoạn thẳng",
    "Circle": "Đường tròn",
    "Point": "Điểm",
    "Pen": "Bút",
    "Text": "Chữ",
    "Eraser": "Tẩy",
    "Click something you drew to select it. Drag it to move it, drag a round handle to change it, or type exact values below. Delete removes it.":
      "Nhấn vào hình bạn đã vẽ để chọn. Kéo để di chuyển, kéo nút tròn để thay đổi, hoặc nhập số đo chính xác bên dưới. Phím Delete để xoá.",
    "Drag to move around the board. You can also hold Space and drag. Ctrl + mouse wheel zooms.":
      "Kéo để di chuyển bảng vẽ. Bạn cũng có thể giữ phím Space rồi kéo. Ctrl + con lăn chuột để phóng to/thu nhỏ.",
    "Drag to draw a line and watch its length and angle. The end sticks to points, half centimetres and 15° angles. Alt: no snapping.":
      "Kéo để vẽ đoạn thẳng và theo dõi độ dài, góc của nó. Đầu mút sẽ bắt vào các điểm, từng nửa xăng-ti-mét và góc 15°. Giữ Alt: không bắt dính.",
    "Compass: drag from the centre to set the radius (snaps to 0.5 cm or to a point). Hold Alt to turn snapping off.":
      "Compa: kéo từ tâm để đặt bán kính (bắt theo 0,5 cm hoặc vào một điểm). Giữ Alt để tắt bắt dính.",
    "Click to place a labelled point. Click an existing point to rename it.":
      "Nhấn để đặt một điểm có tên. Nhấn vào điểm có sẵn để đổi tên.",
    "Drag to draw freehand.": "Kéo để vẽ tự do.",
    "Click where you want to add text, type, then press Enter.":
      "Nhấn vào chỗ muốn thêm chữ, gõ chữ rồi nhấn Enter.",
    "Click or drag over your drawing to remove it. The given figure cannot be erased.":
      "Nhấn hoặc kéo qua hình vẽ để xoá. Không thể xoá hình có sẵn của đề bài.",
    "Black": "Đen",
    "Blue": "Xanh dương",
    "Red": "Đỏ",
    "Green": "Xanh lá",
    "Drawing area": "Vùng vẽ",
    "Drawing tools": "Công cụ vẽ",
    "Colour": "Màu",
    "Undo": "Hoàn tác",
    "Undo (Ctrl+Z)": "Hoàn tác (Ctrl+Z)",
    "Redo": "Làm lại",
    "Redo (Ctrl+Y)": "Làm lại (Ctrl+Y)",
    "Clear": "Xoá hết",
    "Clear your drawing": "Xoá toàn bộ hình vẽ",
    "Download PNG": "Tải PNG",
    "Save this drawing as an image (PNG)": "Lưu hình vẽ này thành ảnh (PNG)",
    "Zoom out": "Thu nhỏ",
    "Zoom out (−, or Ctrl + mouse wheel)": "Thu nhỏ (−, hoặc Ctrl + con lăn chuột)",
    "Zoom in": "Phóng to",
    "Zoom in (+, or Ctrl + mouse wheel)": "Phóng to (+, hoặc Ctrl + con lăn chuột)",
    "Reset zoom": "Đặt lại thu phóng",
    "Back to 100% and the start of the page (0)": "Về 100% và đầu trang (0)",
    "Full screen": "Toàn màn hình",
    "Full screen (F)": "Toàn màn hình (F)",
    "Exit full screen": "Thoát toàn màn hình",
    "Exit full screen (F or Esc)": "Thoát toàn màn hình (F hoặc Esc)",
    "Full screen is not available in this browser.": "Trình duyệt này không hỗ trợ toàn màn hình.",
    "Length": "Độ dài",
    "Angle": "Góc",
    "Radius": "Bán kính",
    "Name": "Tên",
    "Freehand line": "Nét vẽ tự do",
    "The first end stays in place.": "Đầu mút thứ nhất giữ nguyên vị trí.",
    "Drag it to move it.": "Kéo để di chuyển.",
    "Delete": "Xoá",
    "This drawing is full. Erase something or clear it to keep drawing.":
      "Hình vẽ đã đầy. Hãy tẩy bớt hoặc xoá hết để vẽ tiếp.",
    "Clear your drawing?": "Xoá toàn bộ hình vẽ?",
    "Point name": "Tên điểm",
    "Text to add": "Chữ cần thêm",
    "Length {length}, angle {angle}°": "Độ dài {length}, góc {angle}°",
    "Radius {radius}": "Bán kính {radius}",

    // Drawing check
    "The sides measure {sides} cm, but they should be {expected} cm.":
      "Các cạnh dài {sides} cm, nhưng phải là {expected} cm.",
    "The angles are {angles}°, but every angle should be 90°.":
      "Các góc là {angles}°, nhưng mọi góc phải bằng 90°.",
    "None of the angles is {angle}° (they are {angles}°).":
      "Không có góc nào bằng {angle}° (các góc là {angles}°).",
    "The diagonals measure {diagonals} cm, but one of them should be {diagonal} cm.":
      "Các đường chéo dài {diagonals} cm, nhưng một trong số đó phải là {diagonal} cm.",
    "Draw both diagonals of the shape.": "Hãy vẽ cả hai đường chéo của hình.",
    "The height should be {height} cm, but your shape's heights are {heights} cm.":
      "Chiều cao phải là {height} cm, nhưng các chiều cao của hình bạn vẽ là {heights} cm.",
    "Tip: name the vertices {labels} with the Point tool.":
      "Gợi ý: đặt tên các đỉnh {labels} bằng công cụ Điểm.",
    "No closed triangle found yet. Draw every side with the Line tool and make the ends meet.":
      "Chưa thấy tam giác khép kín nào. Hãy vẽ từng cạnh bằng công cụ Đoạn thẳng và nối các đầu mút với nhau.",
    "No closed four-sided shape found yet. Draw every side with the Line tool and make the ends meet.":
      "Chưa thấy tứ giác khép kín nào. Hãy vẽ từng cạnh bằng công cụ Đoạn thẳng và nối các đầu mút với nhau.",
    "Tip: while you drag a line, its length and angle are shown next to it — stop when they match. The Circle tool works like a compass.":
      "Gợi ý: khi kéo một đoạn thẳng, độ dài và góc hiện ngay bên cạnh — dừng lại khi chúng khớp. Công cụ Đường tròn hoạt động như một chiếc compa.",
    "1 line is still missing from the symmetric shape.": "Hình đối xứng còn thiếu 1 đoạn thẳng.",
    "{count} lines are still missing from the symmetric shape.": "Hình đối xứng còn thiếu {count} đoạn thẳng.",
    "1 line does not belong to the symmetric shape (shown in red).":
      "1 đoạn thẳng không thuộc hình đối xứng (tô màu đỏ).",
    "{count} lines do not belong to the symmetric shape (shown in red).":
      "{count} đoạn thẳng không thuộc hình đối xứng (tô màu đỏ).",
    "1 axis of symmetry is still missing.": "Còn thiếu 1 trục đối xứng.",
    "{count} axes of symmetry are still missing.": "Còn thiếu {count} trục đối xứng.",
    "1 line is not an axis of symmetry (shown in red).": "1 đoạn thẳng không phải trục đối xứng (tô màu đỏ).",
    "{count} lines are not axes of symmetry (shown in red).":
      "{count} đoạn thẳng không phải trục đối xứng (tô màu đỏ).",
    "Use the Point tool to mark the numbers on the line.":
      "Dùng công cụ Điểm để đánh dấu các số trên trục số.",
    "Still to mark: {values}.": "Còn cần đánh dấu: {values}.",
    "1 point is in the wrong place (shown in red).": "1 điểm đặt sai vị trí (tô màu đỏ).",
    "{count} points are in the wrong place (shown in red).": "{count} điểm đặt sai vị trí (tô màu đỏ).",
    "Draw your answer first.": "Hãy vẽ câu trả lời trước.",
    "Correct! Your drawing meets every condition.": "Chính xác! Hình vẽ của bạn thoả mãn mọi điều kiện.",
  };

  const MESSAGES = { vi: VI };

  function readLanguage() {
    try {
      return localStorage.getItem(STORAGE_KEY) === "vi" ? "vi" : "en";
    } catch {
      return "en";
    }
  }

  const language = readLanguage();
  document.documentElement.lang = language;

  function t(text, vars) {
    const translated = MESSAGES[language]?.[text] ?? text;
    if (!vars) return translated;
    return translated.replace(/\{(\w+)\}/g, (match, name) =>
      Object.prototype.hasOwnProperty.call(vars, name) ? String(vars[name]) : match,
    );
  }

  // Fired by the header's language menu on this page (detail = new code).
  window.addEventListener(LANGUAGE_EVENT, (event) => {
    if (event.detail !== language) window.location.reload();
  });
  // Changed in another tab.
  window.addEventListener("storage", (event) => {
    if (event.key === STORAGE_KEY && readLanguage() !== language) window.location.reload();
  });

  window.MathsI18n = { language, t };
})();
