let danhSach = [];
function hienMenu() {
    let chon;
    do {
        chon = prompt (
            "----- MENU -----\n" +
            "1. Thêm sinh viên mới\n" +
            "2. Hiển thị danh sách sinh viên\n" +
            "3. Xóa sinh viên theo ID\n" +
            "4. Thoát\n" +
            "Nhập lựa chọn của bạn (1-4):"
    );
    switch (chon) {
      case "1":
        themSinhVien();
        break;
      case "2":
        hienThiDanhSach();
        break;
      case "3":
        xoaSinhVienTheoID();
        break;
      case "4":
        alert("Thoát chương trình!");
        break;
      default:
        alert("Lựa chọn không hợp lệ!");
    }
  } while (chon !== "4");
}
function themSinhVien() {
  let ten = prompt("Nhập tên sinh viên:");
  let tuoi = prompt("Nhập tuổi sinh viên:");
  let id = prompt("Nhập mã số sinh viên (ID):");
  
  let tonTai = danhSach.some(sv => sv.id === id);
  if (tonTai) {
    alert("❌ ID đã tồn tại, vui lòng nhập lại!");
    return;
  }
    let sv = { ten, tuoi, id };
    danhSach.push(sv);
    alert("✅ Thêm sinh viên thành công!");
}  
    
function hienThiDanhSach() {
  if (danhSach.length === 0) {
    alert("Danh sách trống!");
    return;
  }

  let ketQua = "----- DANH SÁCH SINH VIÊN -----\n";
  danhSach.forEach((sv, index) => {
    ketQua += `${index + 1}. Tên: ${sv.ten}, Tuổi: ${sv.tuoi}, ID: ${sv.id}\n`;
  });
  alert(ketQua);
}

function xoaSinhVienTheoID() {
  let idCanXoa = prompt("Nhập ID sinh viên cần xóa:");
  let index = danhSach.findIndex(sv => sv.id === idCanXoa);

  if (index !== -1) {
    danhSach.splice(index, 1);
    alert("✅ Đã xóa sinh viên thành công!");
  } else {
    alert("❌ Không tìm thấy sinh viên với ID này!");
  }
}

hienMenu();