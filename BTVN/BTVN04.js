let booksId = [];
let booksName = [];
let bookStatus = [];

let n = parseInt(prompt("Có bao nhiêu cuốn sách cần kiểm tra tình trạng hôm nay?"));

for (let i = 0; i < n; i++) {
  let id = "";
  while (id === "") {
    id = prompt("Nhập mã sách thứ " + (i + 1) + ":");
  }

  let name = "";
  while (name === "") {
    name = prompt("Nhập tên sách thứ " + (i + 1) + ":");
  }

  let statusChoice;
  while (true) {
    statusChoice = parseInt(
      prompt(
        "Nhập tình trạng ban đầu (1-3):\n" +
        "1. Hỏng nhẹ\n" +
        "2. Hỏng nặng\n" +
        "3. Cần sửa gấp"
      )
    );
    if (statusChoice >= 1 && statusChoice <= 3) break;
  }

  let status = "";
  if (statusChoice === 1) status = "Hỏng nhẹ";
  if (statusChoice === 2) status = "Hỏng nặng";
  if (statusChoice === 3) status = "Cần sửa gấp";

  booksId.push(id);
  booksName.push(name);
  bookStatus.push(status);
}

console.log("\nDanh sách hiện tại (" + booksId.length + " cuốn):");
for (let i = 0; i < booksId.length; i++) {
  console.log(i + 1 + ". " + booksId[i] + " - " + booksName[i] + " - " + bookStatus[i]);
}

while (true) {
  let choice = parseInt(
    prompt(
      "Bạn muốn làm gì?\n" +
      "1. Sửa tình trạng sách\n" +
      "2. Loại bỏ (xóa) sách\n" +
      "0. Kết thúc và in báo cáo"
    )
  );

  if (choice === 0) break;

  if (choice === 1) {
    let idEdit = prompt("Nhập mã sách cần sửa:");
    let found = -1;

    for (let i = 0; i < booksId.length; i++) {
      if (booksId[i] === idEdit) {
        found = i;
        break;
      }
    }

    if (found === -1) {
      alert("Không tìm thấy mã sách!");
    } else {
      let newStatus;
      while (true) {
        newStatus = parseInt(
          prompt(
            "Chọn tình trạng mới (1-5):\n" +
            "1. Hỏng nhẹ\n" +
            "2. Hỏng nặng\n" +
            "3. Cần sửa gấp\n" +
            "4. Đã sửa xong\n" +
            "5. Loại bỏ"
          )
        );
        if (newStatus >= 1 && newStatus <= 5) break;
      }

      if (newStatus === 1) bookStatus[found] = "Hỏng nhẹ";
      if (newStatus === 2) bookStatus[found] = "Hỏng nặng";
      if (newStatus === 3) bookStatus[found] = "Cần sửa gấp";
      if (newStatus === 4) bookStatus[found] = "Đã sửa xong";
      if (newStatus === 5) bookStatus[found] = "Loại bỏ";

      console.log("\nDanh sách hiện tại (" + booksId.length + " cuốn):");
      for (let i = 0; i < booksId.length; i++) {
        console.log(i + 1 + ". " + booksId[i] + " - " + booksName[i] + " - " + bookStatus[i]);
      }
    }
  }

  if (choice === 2) {
    let idDelete = prompt("Nhập mã sách cần xóa:");
    let index = -1;

    for (let i = 0; i < booksId.length; i++) {
      if (booksId[i] === idDelete) {
        index = i;
        break;
      }
    }

    if (index === -1) {
      alert("Không tìm thấy mã sách!");
    } else {
      booksId.splice(index, 1);
      booksName.splice(index, 1);
      bookStatus.splice(index, 1);

      console.log("\nDanh sách hiện tại (" + booksId.length + " cuốn):");
      for (let i = 0; i < booksId.length; i++) {
        console.log(i + 1 + ". " + booksId[i] + " - " + booksName[i] + " - " + bookStatus[i]);
      }
    }
  }
}

let fixed = 0;
let remove = 0;

for (let i = 0; i < bookStatus.length; i++) {
  if (bookStatus[i] === "Đã sửa xong") fixed++;
  if (bookStatus[i] === "Loại bỏ") remove++;
}

console.log("\n=== BÁO CÁO CUỐI ===");
console.log("Tổng số sách còn lại: " + booksId.length);
console.log("Số sách đã sửa xong: " + fixed);
console.log("Số sách loại bỏ: " + remove);

if (booksId.length > 0) {
  console.log("Danh sách sách còn lại:");
  for (let i = 0; i < booksId.length; i++) {
    console.log(i + 1 + ". " + booksId[i] + " - " + booksName[i] + " - " + bookStatus[i]);
  }
} else {
  console.log("Không còn sách nào trong danh sách.");
}