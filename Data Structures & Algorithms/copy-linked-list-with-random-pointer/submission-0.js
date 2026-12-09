// class Node {
//   constructor(val, next = null, random = null) {
//       this.val = val;
//       this.next = next;
//       this.random = random;
//   }
// }

class Solution {
    /**
     * @param {Node} head
     * @return {Node}
     */
    copyRandomList(head) {
        let temp = head
        const hm = new Map()
        hm.set(null,null)

        while(temp) {
            if(!hm.has(temp)) 
                hm.set(temp, new Node(temp.val))
            
            
            if(!hm.has(temp.next))
                hm.set(temp.next, new Node(temp.next.val))
            

            if(!hm.has(temp.random))
                hm.set(temp.random, new Node(temp.random.val))
            
            const newNode = hm.get(temp)
            newNode.next = hm.get(temp.next)
            newNode.random = hm.get(temp.random)

            temp = temp.next
        }

        return hm.get(head)
    }



    // copyRandomList(head) {
    //     let temp = head
    //     const hm = new Map()

    //     //first pass
    //     while(temp){
    //         hm.set(temp, new Node(temp.val))

    //         temp = temp.next
    //     }

    //     //second pass
    //     temp = head
    //     while(temp){
    //         const newNode = hm.get(temp)
    //         newNode.next = temp.next ? hm.get(temp.next) : null
    //         newNode.random = temp.random ? hm.get(temp.random) : null
            
    //         temp = temp.next
    //     }

    //     return hm.get(head)
    // }
}
