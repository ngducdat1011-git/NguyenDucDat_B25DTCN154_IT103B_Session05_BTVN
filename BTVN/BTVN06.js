let readerId = [];
let readerName = [];
let borrowedBooks = [];
let overdueDays = [];

let n = parseInt(prompt("Hôm nay có bao nhiêu bạn đọc bị ghi nhận quá hạn?"));

for (let i = 0; i < n; i++) {
  let id;
  let isDuplicate;
  do {
    isDuplicate = false;
    id = prompt("Nhập mã thẻ bạn đọc thứ " + (i + 1) + ":");

    if (id === "") continue;

    for (let j = 0; j < readerId.length; j++) {
      if (readerId[j] === id) {
        isDuplicate = true;
        alert("Mã thẻ đã tồn tại, vui lòng nhập mã khác!");
        break;
      }
    }
  } while (id === "" || isDuplicate);

  let name;
  do {
    name = prompt("Nhập tên bạn đọc thứ " + (i + 1) + ":");
  } while (name === "");

  let books = prompt("Nhập các mã sách đang mượn (cách nhau bởi dấu phẩy):");

  let days;
  do {
    days = parseInt(prompt("Nhập số ngày quá hạn:"));
  } while (isNaN(days) || days < 0);

  readerId.push(id);
  readerName.push(name);
  borrowedBooks.push(books);
  overdueDays.push(days);
}

let countOver10 = 0;
for (let i = 0; i < overdueDays.length; i++) {
  if (overdueDays[i] >= 10) {
    countOver10++;
  }
}
console.log("Tổng số bạn đọc quá hạn ≥ 10 ngày: " + countOver10 + " người");

console.log("\nCác bạn đọc đang mượn cả sách JS* và PYT*:");
for (let i = 0; i < borrowedBooks.length; i++) {
  let books = borrowedBooks[i].toUpperCase();
  if (books.includes("JS") && books.includes("PYT")) {
    console.log(readerId[i]);
  }
}

let maxIndex = 0;
for (let i = 1; i < overdueDays.length; i++) {
  if (overdueDays[i] > overdueDays[maxIndex]) {
    maxIndex = i;
  }
}
console.log(
  "\nBạn đọc có số ngày quá hạn cao nhất: " +
    readerName[maxIndex] +
    " (" +
    overdueDays[maxIndex] +
    " ngày)",
);

let countOver7 = 0;
for (let i = 0; i < overdueDays.length; i++) {
  if (overdueDays[i] >= 7) {
    countOver7++;
  }
}

if (countOver7 === 0) {
  console.log("\nTình hình trả sách hôm nay khá tốt!");
} else if (countOver7 >= 1 && countOver7 <= 4) {
  console.log("\nCần gửi nhắc nhở cho một số bạn đọc!");
} else {
  console.log("\nTình trạng quá hạn nghiêm trọng! Cần liên hệ ngay!");
}