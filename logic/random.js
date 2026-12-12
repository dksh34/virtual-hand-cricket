const VALID_THROWS =

function getCpuThrow() {
  const index = Math.floor(Math.random() * VALID_THROWS.length);
  return VALID_THROWS[index];
}
