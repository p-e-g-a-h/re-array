const reArray = {
  reduce: (arr, callback, initialValue) => {
    const haveInitial = initialValue !== undefined;
    const startIndex = haveInitial ? 0 : 1;
    let result = haveInitial ? initialValue : arr[0];

    for (let i = startIndex; i < arr.length; i++) {
      result = callback(result, arr[i], i);
    }

    return result;
  },
  flatMap: (arr, callback) => {
    const newArr = [];

    for (let i = 0; i < arr.length; i++) {
      const result = callback(arr[i], i, arr);
      newArr.push(...(Array.isArray(result) ? result : [result]));
    }

    return newArr;
  },
  some: (arr, callback) => {
    for (let i = 0; i < arr.length; i++) {
      const result = callback(arr[i], i, arr);

      if (result) {
        return true;
      }
    }

    return false;
  },
  every: (arr, callback) => {
    for (let i = 0; i < arr.length; i++) {
      const result = callback(arr[i], i, arr);

      if (!result) {
        return false;
      }
    }

    return true;
  },
  find: (arr, callback) => {
    for (let i = 0; i < arr.length; i++) {
      const result = callback(arr[i], i, arr);

      if (result) {
        return arr[i];
      }
    }

    return undefined;
  },
  from: (iterable, callback) => {
    const newArr = [];
    let i = 0;

    for (const item of iterable) {
      newArr.push(callback ? callback(item, i) : item);
      i++;
    }

    return newArr;
  },
  isArray: (input) => {
    return input instanceof Array;
  },
  concat: (...args) => {
    const newArr = [];

    for (let i = 0; i < args.length; i++) {
      if (reArray.isArray(args[i])) {
        newArr.push(...args[i]);
      } else {
        newArr.push(args[i]);
      }
    }

    return newArr;
  },
};
