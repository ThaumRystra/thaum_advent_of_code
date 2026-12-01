# Thaum AoC Gleam

Thaum's attempt at Advent of Code in Gleam.

This uses [Gladvent](https://hexdocs.pm/gladvent/) to run advent of code
solutions in Gleam.

To see available subcommands: `gleam run -- --help`\
To see help for the run command: `gleam run run --help`\
To see help for the run command: `gleam run run all --help`\
To see help for the new command: `gleam run new --help`

To run a single day `gleam run run 19`

Or with the example data in `input/2024/19.example.txt`
`gleam run run 19 --example`

## Quickstart

Session cookie from advent of code website
`export AOC_COOKIE=53616...`

Gerate files
`gleam run -- new 1 --example=true --fetch=true --parse=true`

Then run against example:

`gleam run run 1  --example`
