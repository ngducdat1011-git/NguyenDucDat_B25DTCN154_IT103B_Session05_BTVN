let array = [];

let returnLateBooks = +prompt("Hôm nay có bao nhiêu cuốn sách bị trả muộn?");

if (returnLateBooks <= 0 || isNaN(returnLateBooks)) {
    alert("Giá trị không hợp lệ");
} else {
    for (let i = 0; i < returnLateBooks; i++) {
        let bookName = prompt("Nhập tên cuốn sách thứ " + (i + 1));
        array.push(bookName);
    }

    console.log("Tổng số sách trả muộn:", array.length);

    console.log("Danh sách sách trả muộn:");
    for (let i = 0; i < array.length; i++) {
        console.log((i + 1) + ". " + array[i]);
    }

    let count = 0;
    for (let i = 0; i < array.length; i++) {
        if (array[i].length > 20) {
            count++;
        }
    }
    console.log("Số lượng sách có tên dài hơn 20 ký tự:", count);
}