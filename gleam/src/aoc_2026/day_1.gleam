import gleam/dict
import gleam/function
import gleam/int
import gleam/list
import utils/regex

fn unwrap(res: Result(a, e)) -> a {
  let assert Ok(val) = res
  val
}

pub fn parse(input: String) -> List(Int) {
  input
  |> regex.split_by_space
  |> list.try_map(int.parse)
  |> unwrap
}

pub fn pt_1(ids: List(Int)) {
  let assert [a, b, c, ..] =
    ids
    |> list.group(function.identity)
    |> dict.to_list
    |> list.sort(fn(a, b) { int.compare(list.length(b.1), list.length(a.1)) })
  a.0 * b.0 * c.0
}

pub fn pt_2(ids: List(Int)) {
  let assert [a, b, c, ..] =
    ids
    |> list.group(function.identity)
    |> dict.to_list
    |> list.sort(fn(a, b) { int.compare(list.length(a.1), list.length(b.1)) })
  a.0 * b.0 * c.0
}
