let booksId = [];
let booksName = [];
let booksCategory = [];
let inventoryQuantity = [];

let n = parseInt(prompt("Có bao nhiêu loại sách cần nhập thông tin hôm nay?"));

for (let i = 0; i < n; i++) {
  let id;
  let isDuplicate;
  do {
    isDuplicate = false;
    id = prompt("Nhập mã sách thứ " + (i + 1) + ":");

    if (id === "") continue;

    for (let j = 0; j < booksId.length; j++) {
      if (booksId[j] === id) {
        isDuplicate = true;
        alert("Mã sách đã tồn tại, vui lòng nhập mã khác!");
        break;
      }
    }
  } while (id === "" || isDuplicate);

  let name;
  do {
    name = prompt("Nhập tên sách thứ " + (i + 1) + ":");
  } while (name === "");

  let category = prompt(
    "Nhập các thể loại của sách thứ " +
      (i + 1) +
      " (các thể loại cách nhau bởi dấu phẩy):",
  );

  let quantity;
  do {
    quantity = parseInt(
      prompt("Nhập số lượng tồn kho của sách thứ " + (i + 1) + ":"),
    );
  } while (isNaN(quantity) || quantity < 0);

  booksId.push(id);
  booksName.push(name);
  booksCategory.push(category);
  inventoryQuantity.push(quantity);
}

let countLapTrinh = 0;
for (let i = 0; i < booksCategory.length; i++) {
  if (booksCategory[i].toLowerCase().includes("lập trình")) {
    countLapTrinh++;
  }
}
console.log("Tổng số sách thuộc thể loại 'Lập trình': " + countLapTrinh);

console.log("\nDanh sách mã sách thuộc cả hai thể loại 'JavaScript' và 'Web':");
for (let i = 0; i < booksCategory.length; i++) {
  let cat = booksCategory[i].toLowerCase();
  if (cat.includes("javascript") && cat.includes("web")) {
    console.log(booksId[i]);
  }
}

let minIndex = 0;
for (let i = 1; i < inventoryQuantity.length; i++) {
  if (inventoryQuantity[i] < inventoryQuantity[minIndex]) {
    minIndex = i;
  }
}

console.log("\nLoại sách có số lượng tồn kho thấp nhất:");
console.log(
  "Mã sách: " +
    booksId[minIndex] +
    ", Tên sách: " +
    booksName[minIndex] +
    ", Tồn kho: " +
    inventoryQuantity[minIndex],
);