import { LinkedList } from "./linkedlist.js";

class Node {
  constructor(value, right = null, left = null) {
    this.value = value;
    this.left = left;
    this.right = right;
  }
}

class BinarySearchTree {
  constructor(array = []) {
    this.root = this.buildTree(array);
  }

  buildTree(array = []) {
    const deDuplicatedArray = [...new Set(array)];
    const sortedArray = deDuplicatedArray.toSorted((a, b) => a - b);
    const start = 0;
    const end = sortedArray.length - 1;

    function recursiveTreeCreation(array = [], start, end) {
      if (end < start) return null;
    
      const mid = Math.floor((start + end) / 2);
      const root = new Node(array[mid]);
      
      root.left = recursiveTreeCreation(array, start, mid - 1);
      root.right = recursiveTreeCreation(array, mid + 1, end);
      
      return root;
    }

    return recursiveTreeCreation(sortedArray, start, end);
  }
}