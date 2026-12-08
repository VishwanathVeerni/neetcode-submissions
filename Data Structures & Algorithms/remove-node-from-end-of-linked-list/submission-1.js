/**
 * Definition for singly-linked list.
 * class ListNode {
 *     constructor(val = 0, next = null) {
 *         this.val = val;
 *         this.next = next;
 *     }
 * }
 */

class Solution {
    /**
     * @param {ListNode} head
     * @param {number} n
     * @return {ListNode}
     */
    removeNthFromEnd(head, n) {
        if(head === null) 
            return head
        
        let size = 0 
        let temp = head

        //find size
        let fast = head
        while(fast && fast.next !== null){
            size++
            fast = fast.next.next
        }

        size *= 2


        if(fast && fast.next === null){
            size++
        }

        //if idx OutOfBounds
        if(n > size || n < 1)
            return head

        //find the idx
        temp = head
        let idx = 0 

        if(n === size){
            head = head.next
            return head
        }

        while(size - idx > n + 1 ) {
            if(temp === null)
                return head

            temp = temp.next
            idx++
        }

        temp.next = temp.next.next

        return head
    }
}
