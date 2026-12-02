use std::{fs, time::Instant};

mod year2026;

fn main() {
    let input = fs::read_to_string("src/year2026/inputs/day-1.txt").unwrap();
    let start = Instant::now();

    let (result, result2) = year2026::day1::both(input);

    let duration = start.elapsed();

    println!("Time: {:?}", duration);

    println!("{}, {}", result, result2);
}
