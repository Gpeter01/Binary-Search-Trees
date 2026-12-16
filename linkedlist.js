export { LinkedList }

// Node class
class Node {
  constructor(value, right, left) {
    this.value = value;
    this.left = left;
    this.right = right;
  }
}

// LinkedList class
class LinkedList {
  #firstNode = null;
  #lastNode = null;  
  
  append(value, right, left) {
    if (!this.#firstNode) {
      this.#firstNode = new Node(value, right, left);
      this.#lastNode = this.#firstNode;
      return;
    }
    const currentNode = new Node(value, right, left);
    [this.#lastNode.next, this.#lastNode] = [currentNode, currentNode];
  }
  pop() {
    if (!this.#firstNode) return undefined;
    let currentNode;
    [currentNode, this.#firstNode] = [this.#firstNode, this.#firstNode.next];
    if (!this.#firstNode) this.#lastNode = null;
    return currentNode;
  }
}