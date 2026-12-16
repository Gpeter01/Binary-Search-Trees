import { BinarySearchTree } from "./binary-search-tree.js";

const bst = new BinarySearchTree([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 11, 12, 13, 14, 15, 16, 17, 19]);
bst.print();
bst.insert(10);
bst.insert(18);
bst.print()

// function createArray(val) {
//   if (typeof val !== 'number') throw new Error('Input a number');
//   if (val < 0) throw new Error('Input a valid positive number');

//   const arr = [];

//   for (let i = 0; i < val; i++) {
//     arr.push(i);
//   }
//   return arr;
// }