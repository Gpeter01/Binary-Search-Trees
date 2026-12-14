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
  print() {
    function prettyPrint(node, prefix = '', isLeft = true) {
      if (!node) return;
      
      prettyPrint(node.right, `${prefix}${isLeft ? '│   ' : '    '}`, false);
      console.log(`${prefix}${isLeft ? '└── ' : '┌── '}${node.value}`);
      prettyPrint(node.left, `${prefix}${isLeft ? '    ' : '│   '}`, true);
    }

    return prettyPrint(this.root);
  }
  includes(value) {
    if (typeof value !== 'number') return false;

    function traverse(node) {
      if (!node) return false;
      if (value === node.value) return true;
      if (value < node.value)  return traverse(node.left);
      if (value > node.value) return traverse(node.right);
    }
    
    return traverse(this.root);
  }
  insert(value) {
    if (typeof value !== 'number') return;

    function traverse(node) {
      if (!node) return;
      if (value === node.value) return;
      if ((value < node.value) && (!node.left)) {
        node.left = new Node(value);
        return;
      };
      if ((value > node.value) && !node.right) {
        node.right = new Node(value);
        return;
      };
      if (value < node.value) return traverse(node.left);
      if (value > node.value) return traverse(node.right);
    }

    return traverse(this.root);
  }
}