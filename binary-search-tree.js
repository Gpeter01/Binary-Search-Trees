import { LinkedList } from "./linkedlist.js";
export { BinarySearchTree }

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

    if (!this.root) {
      this.root = new Node(value);
      return;
    }

    function traverse(node) {
      if (!node) return;
      if (value === node.value) return;
      if ((value < node.value) && !node.left) {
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
  deleteItem(value) {
    if (typeof value !== 'number') return;
    
    const insertNode = (node, item) => {
      if (!node) return;
      if ((item.value < node.value) && !node.left) {
        node.left = item;
        return;
      }
      if ((item.value > node.value) && !node.right) {
        node.right = item;
        return;
      }
      if (item.value < node.value) return insertNode(node.left, item);
      if (item. value > node.value) return insertNode(node.right, item);
    }

    if (!this.root) return;
    if (this.root.value === value) {
      const item = this.root;
      if (item.right && !item.left) this.root = item.right;
      if (!item.right && item.left) this.root = item.left;
      if (!item.right && !item.left) this.root = null;
      if (item.right && item.left) {
        this.root = item.right;
        insertNode(this.root, item.left)
      }
      return;
    }

    let currentNode = this.root;
    while (currentNode) {
      if ((value > currentNode.value) && (value === currentNode.right?.value)) {
        const item = currentNode.right;
        if (item.right && !item.left) currentNode.right = item.right;
        if (!item.right && item.left) currentNode.right = item.left;
        if (!item.right && !item.left) currentNode.right = null;
        if (item.right && item.left) {
          currentNode.right = item.right;
          insertNode(this.root, item.left);
        }
        return;
      }
      if ((value < currentNode.value) && (value === currentNode.left?.value)) {
        const item = currentNode.left;
        if (item.right && !item.left) currentNode.left = item.right;
        if (!item.right && item.left) currentNode.left = item.left;
        if (!item.right && !item.left) currentNode.left = null;
        if (item.right && item.left) {
          currentNode.left = item.right;
          insertNode(this.root, item.left);
        }
        return;
      }
      if (value < currentNode.value) {
        currentNode = currentNode.left;
      } else {
        currentNode = currentNode.right;
      }
    }
  }
  levelOrderForEach(callback) {
    if (typeof callback !== 'function') throw new Error('A callback is required');
    
    const queue = new LinkedList();
    let node = this.root;
    
    while (node) {
      // Execute the callback
      callback(node.value);
      
      if (node.left) queue.append(node.left.value, node.left.right, node.left.left);
      if (node.right) queue.append(node.right.value, node.right.right, node.right.left);
      
      node = queue.pop();
    }
  }
  preOrderForEach(callback) {
    if (typeof callback !== 'function') throw new Error('A callback is required');
    
    function traverse(node) {
      if (!node) return;
      callback(node.value);
      traverse(node.left);
      traverse(node.right);
    }

    return traverse(this.root);
  }
  inOrderForEach(callback) {
    if (typeof callback !== 'function') throw new Error('A callback is required');
    
    function traverse(node) {
      if (!node) return;
      traverse(node.left);
      callback(node.value);
      traverse(node.right);
    }
  
    return traverse(this.root);
  }
  postOrderForEach(callback) {
    if (typeof callback !== 'function') throw new Error('A callback is required');
    
    function traverse(node) {
      if (!node) return;
      traverse(node.left);
      traverse(node.right);
      callback(node.value);
    }
  
    return traverse(this.root);
  }
  height(value) {
    if (typeof value !== 'number') return undefined;
    
    const max = (firstNum, secondNum) => {
      if (firstNum > secondNum) {
        return firstNum;
      } else return secondNum;
    }
    
    const getHeight = (node) => {
      if (!node) return -1;
      return 1 + max(getHeight(node.right), getHeight(node.left));
    }

    function traverse(node) {
      if (!node) return undefined;
      if (value === node.value) return getHeight(node);
      if (value < node.value)  return traverse(node.left);
      if (value > node.value) return traverse(node.right);
    }
    
    return traverse(this.root);
  }
  depth(value) {
    if (typeof value !== 'number') return undefined;
    
    let depthCount = 0;
    // The root node is depth 0, this is my approach
    let node = this.root;
    
    while (node) {
      if (value === node.value) return depthCount;
      depthCount++;
      if (value > node.value) {
        node = node.right;
      } else node = node.left;
    }
    return undefined;
  }
  isBalanced() {
    const max = (firstNum, secondNum) => {
      if (firstNum > secondNum) {
        return firstNum;
      } else return secondNum;
    }
    
    const getHeight = (node) => {
      if (!node) return -1;
      return 1 + max(getHeight(node.right), getHeight(node.left));
    }
    
    function traverse(node) {
      if (!node) return true;
      const rightHeight = getHeight(node.right);
      const leftHeight = getHeight(node.left);
      if ((rightHeight - leftHeight > 1) || (leftHeight - rightHeight > 1)) return false;
      if (!traverse(node.right)) return false;
      if (!traverse(node.left)) return false;
      return true;
    }

    return traverse(this.root);
  }
  reBalance() {
    const arr = [];
    this.levelOrderForEach((val) => arr.push(val));
    this.root = this.buildTree(arr);
  }
}