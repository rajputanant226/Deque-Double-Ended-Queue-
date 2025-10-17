// Double Ended Queue.
class Deque{
    constructor(){
        this.items={}
        this.head=0;
        this.tail=0;
    }
    addHead(elt){
        this.head--;
        this.items[this.head]=elt;
    }
    addTail(elt){
        this.items[this.tail]=elt;
        this.tail++;
    }
    removeHead(){
        if(this.isEmpty()){
            return undefined;
        }
        const result=this.items[this.head];
        delete this.items[this.head];
        this.head++;
        if(this.isEmpty()){
            this.head=0;
            this.tail=0;
        }
        return result;
    }
    removeTail(){
        if(this.isEmpty()){
            return undefined;
        }
        this.tail--;
        const result=this.items[this.tail];
        delete this.items[this.tail];
        if(this.isEmpty()){
            this.head=0;
            this.tail=0;
        }
        return result;
    }
    peekHead(){
        if(this.isEmpty()){
            return undefined;
        }
        return this.items[this.head];
    }
    peekTail(){
        if(this.isEmpty()){
            return undefined;
        }
        return this.items[this.tail-1];
    }
    getsize(){
        return this.tail-this.head;
    }
    print(){
        if(this.isEmpty()){
            console.log("Deque is Empty");
            return;
        }
        let output="";
        for(let i=this.head;i<this.tail;i++){
            output+=this.items[i]+(i<this.tail-1 ? " <-> ":"");
        }
        console.log(output);
    }
    isEmpty(){
        return this.head===this.tail;
    }
}

// TEST
const d=new Deque();
d.addTail(10);
d.addTail(20);
d.addTail(30);
d.addHead(40);
d.addHead(50);
d.print();
d.removeHead();
d.removeTail();
d.print();