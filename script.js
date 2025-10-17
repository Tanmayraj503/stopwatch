// Landing animation logic for "tanmay raj"
const brand = document.getElementById('brand');
const part1 = document.getElementById('part1'); // "tanm"
const part2 = document.getElementById('part2'); // "ay raj"

function revealStaggerThenMove() {
  // Ensure initial state
  part1.classList.remove('revealed', 'slow', 'fast');
  part2.classList.remove('revealed', 'slow', 'fast');
  brand.classList.remove('to-corner');

  // Reveal first segment in 0.3s
  requestAnimationFrame(() => {
    part1.classList.add('revealed', 'slow'); // 300ms

    // Reveal second segment after first completes (0.1s)
    setTimeout(() => {
      part2.classList.add('revealed', 'fast'); // 100ms

      // After both visible, move brand to top-left smoothly
      // Give a tiny delay to ensure opacity transitions finish
      setTimeout(() => {
        brand.classList.add('to-corner');
      }, 120);
    }, 300);
  });
}

// Kick off on DOM ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', revealStaggerThenMove);
} else {
  revealStaggerThenMove();
}