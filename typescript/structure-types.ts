export type Part = (
  input: string,
) => string | number | bigint | Promise<string>;

export type Day = {
  '1'?: Part;
  '2'?: Part;
  both?: (
    input: string,
  ) => [string | number | bigint, string | number | bigint];
};

export type Year = {
  [day: string]: Day;
};
