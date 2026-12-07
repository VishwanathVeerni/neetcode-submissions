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
     * @return {boolean}
     */
    hasCycle(head) {
        let slow = head, fast = head

        while(fast !== null && fast.next !== null) {
            slow = slow.next
            fast = fast.next.next

            if(slow === fast){
                return true
            }
        }

        return false
        
    }
}

// class Solution {
//     /**
//      * @param {ListNode} head
//      * @return {boolean}
//      */
//     hasCycle(head) {
//         const hashMap = new Map()
//         let temp = head

//         while(temp) {
//             if(hashMap.has(temp)){
//                 return true
//             }

//             hashMap.set(temp, 1)
//             temp = temp.next
//         }

//         return false

//     }
// }