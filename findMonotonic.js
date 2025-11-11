const elements = [1, 0, 7, 9, 3, 2, 8, 11, 15, 5, 4];

const getComparisionSymbol = (a, b) => {
  return ((a - b) <= 0) ? "<" : ">";
};

const comparisionPredicate = (a, b, symbol) => {
  if (symbol === '>') return a > b;
  if (symbol === '<') return a < b;
}

const findMonotonic = (elements) => {
  const runs = [];

  for (let index = 0; index < elements.length; index++) {
  
    const inequalitySym = getComparisionSymbol(elements[index], elements[index + 1])
    const run = [elements[index]];
  
    while(comparisionPredicate(elements[index], elements[index + 1], inequalitySym)) {
      run.push(elements[index + 1]);
      index++;
    }
  
    runs.push(run);
  }

  console.log(elements);
  console.log(runs);
  return runs;
}

findMonotonic(elements);
