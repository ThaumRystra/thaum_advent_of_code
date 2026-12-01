import gleam/dict
import gleam/function
import gleam/int
import gleam/list
import utils/regex
import utils/unsafe

pub fn parse(input: String) -> List(Int) {
  input
  |> regex.split_by_space
  |> list.try_map(int.parse)
  |> unsafe.unwrap
}

pub fn pt_1(ids: List(Int)) {
  let assert [a, b, c, ..] =
    ids
    |> unique_by_frequency
  a * b * c
}

pub fn pt_2(ids: List(Int)) {
  let assert [a, b, c, ..] =
    ids
    |> unique_by_frequency
    |> list.reverse
  a * b * c
}

fn unique_by_frequency(ids: List(int)) {
  ids
  |> list.group(function.identity)
  |> dict.to_list
  |> list.sort(fn(a, b) { int.compare(list.length(b.1), list.length(a.1)) })
  |> list.map(fn(a) { a.0 })
}
