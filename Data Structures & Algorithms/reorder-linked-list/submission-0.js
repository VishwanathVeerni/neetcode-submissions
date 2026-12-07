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
     * @return {void}
     */
    reorderList(head) {
        let slow = head , fast = head

        while(fast !== null && fast.next !== null){
            slow = slow.next
            fast = fast.next.next
        }

        let head1 = head ,
            head2 = slow.next,
            prev = null            

        slow.next = null

        //reverse 2nd Half
        while(head2){
            let temp = head2.next
            head2.next = prev
            prev = head2

            head2 = temp
        }

        head2 = prev


        //merge two LL
        while(head2) {
            let temp = head1.next
            let temp2 = head2.next

            head1.next = head2
            head2.next = temp

            head1 = temp
            head2 = temp2
        }
    }
}
