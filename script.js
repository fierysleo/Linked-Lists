console.log("Hello, World!");

class Node {
    constructor(value) {
        this.value = value;
        this.next = null;
    }
}
class LinkedList {
    constructor() {
        this.head = null;
        this.tail = null;
    }
    append(value) {
        const newNode = new Node(value);
        if (!this.head) {
            this.head = newNode;
            this.tail = newNode;
        } else {
            this.tail.next = newNode;
            this.tail = newNode;
        }
    }

    prepend(value) {
        const newNode = new Node(value);
        if (!this.head) {
            this.head = newNode;
            this.tail = newNode;
        } else {
            newNode.next = this.head;
            this.head = newNode;
        }
    }

    size(){
        let count = 0;
        let current = this.head;
        while (current) {
            count++;
            current = current.next;
        }        return count;
    }

    toString() {
        let current = this.head;
        let result = "";
        while (current) {
            result += current.value + (current.next ? " -> " : "");
            current = current.next;
        }
        return result;
    }

    thisHead(){
        return this.head ? this.head.value : null;
    }

    thisTail(){
        return this.tail ? this.tail.value : null;
    }

    at(num){
        let current = this.head;
        let index = 0;
        while (current) {
            if (index === num) {
                return current.value;
            }
            index++;
            current = current.next;
        }
    }
}


const list = new LinkedList();

list.append("dog");
list.append("cat");
list.append("parrot");
list.append("hamster");
list.append("snake");
list.append("turtle");


console.log("size: "+list.size()); 
console.log(list.toString()); 
console.log("head: "+list.thisHead());
console.log("tail: "+list.thisTail());
console.log("at(2): "+list.at(2));