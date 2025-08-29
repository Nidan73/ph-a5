This is my Read ME File

What is the difference between getElementById, getElementsByClassName, and querySelector / querySelectorAll?

--> getElementById is only id assigned to a tag , But there could be multiple Classes so when something returned inside the console , In getElementById it only returns the value of that particular tag but getElementsByClassName returns nodelist containing all the tags using that classname , querySelector also return node list but in querySelector it returns the first element it catches but in querySelectorAll it gives everything it catches.

How do you create and insert a new element into the DOM?

--> using document.createElement("") and then append it with the parent.

What is Event Bubbling and how does it work?

---> mechanism where an event triggered on a nested element first executes its own handler, then propagates upwards through its parent and ancestor elements, triggering any corresponding handlers on its way to the top of the DOM.

What is Event Delegation in JavaScript? Why is it useful?

---> Event delegation is a JavaScript technique that adds a single event listener to a common parent element to manage events for all its child elements. It is useful for improving performance, simplifying code, and automatically handling dynamically added or removed elements

What is the difference between preventDefault() and stopPropagation() methods?

---> preventDefault() stops the browser's default action for an event, while stopPropagation() prevents the event from continuing to travel through the DOM.
