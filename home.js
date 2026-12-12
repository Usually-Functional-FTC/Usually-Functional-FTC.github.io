const results = [
  "Yes. Suspicious.",
  "Yes! Nobody touch anything.",
  "Mostly. One wheel has opinions.",
  "No. It was working a second ago.",
  "Yes, after turning it off and on.",
  "Check the battery. Always the battery."
];
let last = -1;
document.getElementById("test").addEventListener("click", () => {
  let i;
  do { i = Math.floor(Math.random() * results.length); } while (i === last);
  last = i;
  document.getElementById("status").textContent = results[i];
});
