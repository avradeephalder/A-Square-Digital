export const wrapIndex = (index, count) => ((index % count) + count) % count

// Place the selected logo in the centre and its nearest neighbours on each side.
export function slidePosition(index, current, count) {
  const half = Math.floor(count / 2)
  return wrapIndex(index - current + half, count) - half
}
