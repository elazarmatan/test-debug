export function sumTo(n) {
  let s = 0;
  for (let i = 1; i <= n; i++) {
    s += i;
  }
  return s;
}

//problem in line 3 the operator should be <= and not < 