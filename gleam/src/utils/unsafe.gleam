pub fn unwrap(res: Result(a, e)) -> a {
  let assert Ok(val) = res
  val
}
