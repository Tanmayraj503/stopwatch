document.addEventListener("DOMContentLoaded", () => {
  const brand = document.getElementById("brand");
  const part1 = document.querySelector(".part1");
  const part2 = document.querySelector(".part2");

  if (!brand || !part1 || !part2) return;

  // Kick off first reveal on next paint for smoother start
  requestAnimationFrame(() => {
    part1.classList.add("show");
  });

  // After part1 finishes its reveal, show part2
  const onPart1End = (event) => {
    if (event.propertyName !== "opacity") return;
    part1.removeEventListener("transitionend", onPart1End);
    part2.classList.add("show");
  };
  part1.addEventListener("transitionend", onPart1End);

  // After part2 finishes its reveal, move brand to the top-left corner
  const onPart2End = (event) => {
    if (event.propertyName !== "opacity") return;
    part2.removeEventListener("transitionend", onPart2End);
    brand.classList.add("to-corner");
  };
  part2.addEventListener("transitionend", onPart2End);
});