$(document).ready(function() {
      $("#muaVe").click(function() {
        let ngay = $("#ngayChieu").val();
        let phim = $("#phim").val();
        let suat = $("#suatChieu").val();
        let phong = $("#phongChieu").val();
        let ghe = $("#choNgoi").val();

        if (!ngay || !phim || !suat || !phong || !ghe) {
          alert("⚠️ Vui lòng nhập đầy đủ thông tin!");
          return;
        }

        let giaSuat = Number($("#suatChieu option:selected").attr("data-gia"));
        let heSo = Number($("#phongChieu option:selected").attr("data-heso"));
        let giaVe = giaSuat * heSo;
        let tong = giaVe * ghe.length;

        $("#outNgay").text(ngay);
        $("#outPhim").text(phim);
        $("#outSuat").text(suat);
        $("#outPhong").text(phong);

        let gheHtml = "<table><tr><th>Ghế</th><th class='right'>Giá vé</th></tr>";
        ghe.forEach(g => {
          gheHtml += `<tr><td>${g}</td><td class='right'>${giaVe.toLocaleString()} đ</td></tr>`;
        });
        gheHtml += "</table>";

        $("#outGhe").html(gheHtml);
        $("#tongTien").text(tong.toLocaleString());
        $("#thongTinVe").fadeIn();
      });
    });