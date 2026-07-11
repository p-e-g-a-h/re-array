# re-array

A lightweight, zero-dependency JavaScript utility object that replicates standard JavaScript Array prototype methods using pure, vanilla logic. Built as an ES module for modern Node.js environments.

## Features

- **Familiar API**: Mimics native JavaScript array methods.
- **Pure Functions**: Does not mutate original arrays.
- **ES Module Support**: Designed to work out of the box with `"type": "module"`.

## Getting Started

1. Clone or copy the files into your local project directory.
2. Ensure you run Node.js (v18+) to utilize the built-in file watcher.

Run the project in development mode with auto-reload:

```bash
npm run dev
```

## Usage

Import the utility into your file:

```JavaScript
import reArray from './index.js';
```

## Examples

- `reduce(arr, callback, initialValue)`

  Reduces the array to a single value by executing a reducer function on each element.

  ```JavaScript
  const numbers = [1, 2, 3, 4];
  const sum = reArray.reduce(numbers, (acc, curr) => acc + curr, 0);
  // Output: 10
  ```

- `flatMap(arr, callback)`

  Maps each element using a mapping function, then flattens the result into a new array.

  ```JavaScript
  const words = ["hello", "world"];
  const letters = reArray.flatMap(words, str => str.split(""));
  // Output: ['h', 'e', 'l', 'l', 'o', 'w', 'o', 'r', 'l', 'd']
  ```

- `some(arr, callback)`

  Tests whether at least one element in the array passes the test implemented by the provided function.

  ```JavaScript
  const numbers = [1, 2, 3, 4];
  const hasNegative = reArray.some(numbers, num => num < 0);
  // Output: false
  ```

- `every(arr, callback)`

  Tests whether all elements in the array pass the test implemented by the provided function.

  ```JavaScript
  const numbers = [2, 4, 6];
  const allEven = reArray.every(numbers, num => num % 2 === 0);
  // Output: true
  ```

- `find(arr, callback)`

  Returns the value of the first element in the provided array that satisfies the provided testing function.

  ```JavaScript
  const users = [{ id: 1, name: 'Alice' }, { id: 2, name: 'Bob' }];
  const bob = reArray.find(users, user => user.name === 'Bob');
  // Output: { id: 2, name: 'Bob' }
  ```

- `from(iterable, callback)`

  Creates a new array from an iterable object (like a Set, Map, or String) with an optional map function.

  ```JavaScript
  const uniqueNums = new Set([1, 2, 3]);
  const doubled = reArray.from(uniqueNums, num => num * 2);
  // Output: [2, 4, 6]
  ```

- `isArray(input)`

  Determines whether the passed value is an Array.

  ```JavaScript
  reArray.isArray([1, 2, 3]); // Output: true
  reArray.isArray('hello');    // Output: false
  ```

- `concat(...args)`

  Merges two or more arrays or values into a single new array.

  ```JavaScript
  const arr1 = [1, 2];
  const result = reArray.concat(arr1, 3, [4, 5]);
  // Output: [1, 2, 3, 4, 5]
  ```

## License

This project is licensed under the ISC License.
