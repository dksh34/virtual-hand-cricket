const VALID_THROWS = Array.of(0, 1, 2, 3, 4, 5, 6, 7, 8, 9);

function getCpuThrow() {
  const index = Math.floor(Math.random() * VALID_THROWS.length);
  return VALID_THROWS.at(index);
}
