const academicRadio = document.getElementById("academic");
const offCuffRadio = document.getElementById("off-the-cuff");
const topic_top=document.getElementById("academic-label");
const academicContent = document.getElementById("academic-content");
const offCuffContent = document.getElementById("off-cuff-content");

const academicTopic = document.getElementById("academic-topic");
const randomTopic = document.getElementById("random-topic");

const academicSpin = document.getElementById("academic-spin");
const randomSpin = document.getElementById("random-spin");

academicRadio.addEventListener("change", function () {

    academicContent.hidden = false;
    offCuffContent.hidden = true;

});

offCuffRadio.addEventListener("change", function () {

    academicContent.hidden = true;
    offCuffContent.hidden = false;

});
const academicTopics = [

    // Arrays
    "Array Traversal",
    "Array Insertion",
    "Array Deletion",
    "Array Searching",
    "Array Updating",
    "Two-Dimensional Arrays",

    // Singly Linked Lists
    "Singly Linked List Traversal",
    "Insertion in Singly Linked List",
    "Deletion in Singly Linked List",
    "Searching in Singly Linked List",

    // Doubly Linked Lists
    "Searching in Doubly Linked List",
    "Insertion in Doubly Linked List",
    "Deletion in Doubly Linked List",

    // Circular Linked Lists
    "Circular List Traversal",
    "Circular List Insertion",
    "Circular List Deletion",

    // Stacks
    "Stack Using Arrays",
    "Stack Using Linked Lists",
    "Push and Pop Operations",
    "Infix to Postfix Conversion",
    "Postfix Evaluation",

    // Queues
    "Linear Queue",
    "Circular Queue",
    "Priority Queue",
    "Deque",
    "Queue Using Arrays",
    "Queue Using Linked Lists",

    // Trees
    "Binary Trees",
    "Binary Search Trees",
    "Tree Insertion",
    "Tree Deletion",
    "Inorder Traversal",
    "Preorder Traversal",
    "Postorder Traversal",
    "Tree Height and Level",

    // Graphs
    "Graph Representation",
    "Adjacency Matrix",
    "Adjacency List",
    "Breadth First Search",
    "Depth First Search",

    // Recursion
    "Recursion",
    "Base Case",
    "Recursive Case",
    "Factorial Using Recursion",
    "Fibonacci Using Recursion",

    // Sorting Algorithms
    "Bubble Sort",
    "Selection Sort",
    "Insertion Sort",
    "Merge Sort",
    "Quick Sort",

    // Advanced Sorting
    "Heap Sort",
    "Counting Sort",
    "Radix Sort",
    "Shell Sort",

    // Searching Algorithms
    "Linear Search",
    "Binary Search",

    // Advanced Searching
    "Interpolation Search",
    "Exponential Search"
];
function playFinalSound() {

    const audio = new AudioContext();

    const oscillator = audio.createOscillator();
    const volume = audio.createGain();

    oscillator.connect(volume);
    volume.connect(audio.destination);

    oscillator.type = "sine";
    oscillator.frequency.setValueAtTime(523.25, audio.currentTime);
    oscillator.frequency.exponentialRampToValueAtTime(
        783.99,
        audio.currentTime + 0.3
    );

    volume.gain.setValueAtTime(0.2, audio.currentTime);
    volume.gain.exponentialRampToValueAtTime(
        0.001,
        audio.currentTime + 0.5
    );

    oscillator.start();
    oscillator.stop(audio.currentTime + 0.5);

}
academicSpin.addEventListener("click",function(){
 let counter = 0;
 let delay = 60;
const finalTopic=academicTopics[Math.floor(Math.random()*academicTopics.length)];
function spin()
{
     const randomIndex = Math.floor(Math.random() * academicTopics.length);
     academicTopic.textContent = academicTopics[randomIndex];
      counter++;
      delay += 15;
     if (counter < 17) {
            setTimeout(spin, delay);
        } else {

            academicTopic.textContent = finalTopic;
            topic_top.textContent="Your Topic";
        } 

}
spin();
});