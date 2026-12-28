const commands = [
  ["Chrome kholo", "Opening Chrome…"],
  ["Open Downloads", "Opening Downloads…"],
  ["Agla tab", "Switching tabs…"],
  ["Zoom in", "Zooming in…"],
  ["Neeche scroll karo", "Scrolling down…"]
];
const bar = document.querySelector(".bar");
const wave = document.querySelector("#wave");
const phrase = document.querySelector("#phrase");
const play = document.querySelector("#play");
let index = 0;
let timers = [];
[4,8,16,10,22,31,17,9,16,25,15,9,22,13,7,11,6,4].forEach((height,i) => {
  const line = document.createElement("i");
  line.style.height = height + "px";
  line.style.animationDelay = (-.081 * i) + "s";
  wave.append(line);
});
function stopDemo() {
  timers.forEach(clearTimeout);
  timers = [];
  bar.classList.remove("active");
  play.title = "Play command preview";
  play.setAttribute("aria-label", play.title);
  phrase.textContent = commands[index][0];
}
play.addEventListener("click", () => {
  if (timers.length) return stopDemo();
  play.title = "Stop preview";
  play.setAttribute("aria-label", play.title);
  bar.classList.add("active");
  phrase.textContent = "Listening…";
  timers.push(setTimeout(() => phrase.textContent = commands[index][0], 850));
  timers.push(setTimeout(() => phrase.textContent = commands[index][1], 2050));
  timers.push(setTimeout(stopDemo, 3450));
});
document.querySelector("#next").addEventListener("click", () => {
  index = (index + 1) % commands.length;
  stopDemo();
});
document.addEventListener("keydown", e => { if (e.key === "Escape") stopDemo(); });
