import gleam/regexp
import utils/unsafe

pub fn split_by_space(input: String) -> List(String) {
  input
  |> split_by_regex("\\s+")
}

pub fn split_by_line(input: String) -> List(String) {
  input
  |> split_by_regex("\\r\\n|\\n")
}

pub fn split_by_regex(input: String, regex: String) {
  regexp.from_string(regex)
  |> unsafe.unwrap
  |> regexp.split(input)
}
