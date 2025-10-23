$(document).ready(function() {
  let kyNangList = [];

  // Thêm kỹ năng
  $("#themKyNang").click(function() {
    let ten = $("#tenKyNang").val().trim();
    let muc = $("#mucDo").val().trim();

    if (ten !== "" && muc !== "") {
      kyNangList.push({ten: ten, muc: muc});
      $("#dsKyNang").append(`<p>${ten} - ${muc}%</p>`);
      $("#tenKyNang").val("");
      $("#mucDo").val("");
    }
  });

  // Xử lý ảnh đại diện
  let anhSrc = "";
  $("#anhDaiDien").change(function(e) {
    let file = e.target.files[0];
    if (file) {
      let reader = new FileReader();
      reader.onload = function(event) {
        anhSrc = event.target.result;
      };
      reader.readAsDataURL(file);
    }
  });

  // Khi nhấn Đăng ký
  $("#dangKy").click(function() {
    $("#outTen").text($("#hoTen").val());
    $("#outDiaChi").text($("#diaChi").val());
    $("#outDienThoai").text($("#dienThoai").val());
    $("#outEmail").text($("#email").val());
    $("#outNghe").text($("#ngheNghiep").val());

    if (anhSrc) $("#anhHienThi").attr("src", anhSrc);

    $("#outKyNang").empty();
    kyNangList.forEach(k => {
      $("#outKyNang").append(`
        <div class="skill">
          <p>${k.ten}</p>
          <div class="progress">
            <div class="progress-bar" style="width:${k.muc}%;">${k.muc}%</div>
          </div>
        </div>
      `);
    });

    $(".container").hide();
    $("#cv").show();
  });
});
