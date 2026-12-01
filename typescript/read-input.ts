export default function readInput(
  year: number,
  day: number,
  example?: 'example',
): string {
  const decoder = new TextDecoder('utf-8');
  return decoder
    .decode(
      Deno.readFileSync(
        `./${year}/input/day-${day}-${example ? 'example' : 'input'}.txt`,
      ),
    )
    .trim();
}
