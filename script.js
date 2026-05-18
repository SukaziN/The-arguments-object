let triggerButton = document.getElementById("trigger");
function useArgument() {
  arguments[0] = "first";
  arguments[1] = "second";
  arguments[2] = "third";
  let lastOne;
  for (let i = 0; i < arguments.length; i++) {
    console.log(arguments);
    lastOne = arguments[2];
    console.log(lastOne);
  }
}
triggerButton.addEventListener("click", useArgument);
