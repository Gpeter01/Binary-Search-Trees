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
  #listSize = 0;
  
  append(value, right, left) {
    if (!this.#firstNode) {
      this.#firstNode = new Node(value, right, left);
      this.#lastNode = this.#firstNode;
      this.#listSize++; 
      return;
    }
    const currentNode = new Node(value, right, left);
    [this.#lastNode.next, this.#lastNode] = [currentNode, currentNode];
    this.#listSize++;
  }
  pop() {
    if (!this.#firstNode) return undefined;
    let currentNode;
    [currentNode, this.#firstNode] = [this.#firstNode, this.#firstNode.next];
    if (!this.#firstNode) this.#lastNode = null;
    this.#listSize--;
    return currentNode;
  }
  size() {
    return this.#listSize;
  }
}