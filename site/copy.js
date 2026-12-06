(function () {
  var buttons = document.querySelectorAll("button[data-copy]");
  if (!buttons.length || !navigator.clipboard) {
    return;
  }

  buttons.forEach(function (button) {
    button.hidden = false;
    button.addEventListener("click", function () {
      var text = button.getAttribute("data-copy") || "";
      var original = button.textContent;
      navigator.clipboard.writeText(text).then(
        function () {
          button.textContent = "Copied";
          window.setTimeout(function () {
            button.textContent = original;
          }, 1600);
        },
        function () {
          button.textContent = "Not copied";
          window.setTimeout(function () {
            button.textContent = original;
          }, 1600);
        }
      );
    });
  });
})();
