 $(document).ready(function() {

      $("#addBtn").click(function() {
        let text = $("#newItem").val().trim();
        if (text === "") {
          alert("Vui lòng nhập công việc!");
          return;
        }
        $("#todoList").append(`<li>${text} <button class='remove'>X</button></li>`);
        $("#newItem").val("");
      });

      $("#newItem").keypress(function(e) {
        if (e.which === 13) $("#addBtn").click();
      });

      $(document).on("click", "#todoList li", function(e) {
        if (!$(e.target).hasClass("remove")) {
          $(this).toggleClass("completed");
        }
      });

      $(document).on("click", ".remove", function() {
        $(this).parent().fadeOut(300, function() {
          $(this).remove();
        });
      });

    });