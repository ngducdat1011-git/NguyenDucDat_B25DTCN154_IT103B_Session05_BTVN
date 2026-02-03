let books = ["Nha Gia Kim", "Dac Nhan Tam", "Tuan Lam Viec 4 Gio"];
let choice;

do {
    choice = +prompt(
`--- THƯ VIỆN KHOA HỌC ---
1. Xem danh sách
2. Nhập sách mới
3. Mượn sách (Xóa)
4. Sửa tên sách
5. Sắp xếp kệ
0. Thoát

Bạn chọn:`
    );

    switch (choice) {
        case 1:
            console.log(`=> Danh sách hiện tại (${books.length} cuốn):`);
            for (let i = 0; i < books.length; i++) {
                console.log(`${i + 1}. ${books[i]}`);
            }
            break;

        case 2:
            let newBook = prompt("Nhập tên sách mới:");
            books.push(newBook);
            console.log("=> Đã thêm thành công!");
            break;

        case 3:
            let borrowBook = prompt("Nhập tên sách muốn mượn:");
            let indexBorrow = books.indexOf(borrowBook);

            if (indexBorrow === -1) {
                console.log(`=> Lỗi: Không tìm thấy sách ${borrowBook}!`);
            } else {
                books.splice(indexBorrow, 1);
                console.log(`=> Đã cho mượn cuốn '${borrowBook}'.`);
            }
            break;

        case 4:
            let oldBook = prompt("Nhập tên sách cần sửa:");
            let indexUpdate = books.indexOf(oldBook);

            if (indexUpdate === -1) {
                console.log("=> Không tìm thấy sách cần sửa!");
            } else {
                let newName = prompt("Nhập tên sách mới:");
                books[indexUpdate] = newName;
                console.log("=> Cập nhật sách thành công!");
            }
            break;

        case 5:
            books.sort();
            console.log("=> Danh sách sau khi sắp xếp:");
            for (let i = 0; i < books.length; i++) {
                console.log(`${i + 1}. ${books[i]}`);
            }
            break;

        case 0:
            console.log("=> Thoát chương trình!");
            break;

        default:
            console.log("=> Lựa chọn không hợp lệ!");
    }

} while (choice !== 0);
