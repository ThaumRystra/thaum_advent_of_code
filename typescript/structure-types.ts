export type Part = (input: string) => string | number | bigint;

export type Day = {
  '1'?: Part;
  '2'?: Part;
  both?: (input: string) => [number | bigint, number | bigint];
};

export type Year = {
  [day: string]: Day;
};
