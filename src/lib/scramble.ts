// 三階隨機打亂（不連續轉同一面，也不出現 R L R 這種同軸夾擊）
const FACES = ['U', 'D', 'L', 'R', 'F', 'B'] as const;
const AXIS: Record<string, number> = { U: 0, D: 0, L: 1, R: 1, F: 2, B: 2 };
const SUFFIX = ['', "'", '2'];

const pick = <T>(arr: readonly T[]) => arr[Math.floor(Math.random() * arr.length)];

export function scramble333(length = 20): string {
  const faces: string[] = [];
  const moves: string[] = [];
  while (moves.length < length) {
    const f = pick(FACES);
    const n = faces.length;
    if (n >= 1 && faces[n - 1] === f) continue;
    if (n >= 2 && faces[n - 2] === f && AXIS[faces[n - 1]] === AXIS[f]) continue;
    faces.push(f);
    moves.push(f + pick(SUFFIX));
  }
  return moves.join(' ');
}
