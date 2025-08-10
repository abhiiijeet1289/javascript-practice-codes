function showName() {
  // Access input field using DOM object
  let input = document.getElementById("nameInput").value;

  // Change text of the paragraph using DOM
  document.getElementById("output").innerText = "Hello, " + input + "! Welcome 😊";
}
