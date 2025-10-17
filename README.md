
## 📚 Learning Topic: Deque (Double-Ended Queue)

### 🧠 What I Learned
- ✅ What is a Deque (Double-Ended Queue)
- ✅ Operations on Deque (Insertion and Deletion from both ends)
- ✅ Implementation of Deque using JavaScript Array
- ✅ Difference between Queue and Deque
- ✅ Use Cases of Deque in real-world problems

---

## ⚙️ Key Takeaways
A **Deque (Double-Ended Queue)** is a linear data structure that allows **insertion and deletion** of elements from **both ends** — front and rear.  
It combines the properties of both **Stack** and **Queue**, making it extremely flexible.

### 💡 Core Operations:
| Operation | Description | JS Method |
|------------|--------------|------------|
| Insert at rear | Add element to the end | `push()` |
| Delete from rear | Remove element from the end | `pop()` |
| Insert at front | Add element to the beginning | `unshift()` |
| Delete from front | Remove element from the beginning | `shift()` |

---

## 🧩 Example Implementation in JavaScript
```javascript
class Deque {
  constructor() {
    this.items = [];
  }

  addFront(element) {
    this.items.unshift(element);
  }

  addRear(element) {
    this.items.push(element);
  }

  removeFront() {
    if (this.isEmpty()) return "Deque is empty";
    return this.items.shift();
  }

  removeRear() {
    if (this.isEmpty()) return "Deque is empty";
    return this.items.pop();
  }

  isEmpty() {
    return this.items.length === 0;
  }

  size() {
    return this.items.length;
  }

  printDeque() {
    console.log(this.items.join(" "));
  }
}

// Example usage:
const dq = new Deque();
dq.addRear(10);
dq.addRear(20);
dq.addFront(5);
dq.printDeque(); // Output: 5 10 20
dq.removeFront();
dq.printDeque(); // Output: 10 20
