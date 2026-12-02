export default function readInput(
  year: string | number,
  day: string | number,
  example?: boolean,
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
