
const defineBtn = document.getElementById("define-btn");
const algorithmBtn = document.getElementById("algorithm-btn");

const defineContent = document.getElementById("define-content");
const algorithmContent = document.getElementById("algorithm-content");

const academicRadio = document.getElementById("academic");
const randomRadio = document.getElementById("random");

const topic_top = document.getElementById("topic-top");
const topic_top_2 = document.getElementById("topic-top-2");
const academicContent = document.getElementById("academic-content");
const randomContent = document.getElementById("random-content");

const academicTopic = document.getElementById("academic-topic");
const randomTopic = document.getElementById("random-topic");

const academicSpin = document.getElementById("academic-spin");
const randomSpin = document.getElementById("random-spin");

const timerOverlay = document.getElementById("timer-overlay");
const timerTopic = document.getElementById("timer-topic");
const timerStatus = document.getElementById("timer-status");
const timerDisplay = document.getElementById("timer-display");
const timerInstruction = document.getElementById("timer-instruction");

const timerDone = document.getElementById("timer-done");
const timerClose = document.getElementById("timer-close");

const startResearch = document.getElementById("start-research");
const startSpeaking = document.getElementById("start-speaking");

const radios = document.querySelectorAll('input[type="radio"]');

let countdownInterval = null;
let spinTimeout = null;
let hasSpun = false;
let currentMode = "academic";

startResearch.disabled = true;
startSpeaking.disabled = true;


// ===============================
// ACADEMIC TOPICS
// ===============================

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


// ===============================
// OFF THE CUFF TOPICS
// ===============================

const randomTopics = [

    // Philosophy and Deep Thinking
    "Is happiness a choice or a result?",
    "What makes a person truly intelligent?",
    "Can money buy happiness?",
    "Is being alone the same as being lonely?",
    "Do people really change?",
    "What makes life meaningful?",
    "Is failure necessary for success?",
    "Can everything be explained logically?",
    "Are we defined by our decisions or circumstances?",
    "Is honesty always the best policy?",
    "Would a world without competition be better?",
    "Can someone be successful without being happy?",
    "Do we control our future?",
    "Is perfection actually desirable?",
    "What does freedom really mean?",

    // Psychology and Human Behavior
    "Why do people procrastinate?",
    "Why do we judge people so quickly?",
    "The psychology of first impressions",
    "Why do people fear change?",
    "How habits shape our identity",
    "Why do humans seek approval?",
    "The power of body language",
    "Why do people compare themselves to others?",
    "How childhood experiences shape adulthood",
    "Why is it difficult to admit when we are wrong?",
    "The psychology of confidence",
    "Why do people enjoy gossip?",
    "How emotions influence decisions",
    "Why do we remember embarrassing moments?",
    "The science of motivation",

    // Technology and Future
    "Will artificial intelligence replace creativity?",
    "Can technology make people less social?",
    "The future of education",
    "Should children grow up with smartphones?",
    "Can social media be beneficial?",
    "Will robots become part of everyday families?",
    "Is privacy disappearing?",
    "The future of transportation",
    "Can technology solve climate change?",
    "Should AI have limits?",
    "What would happen if the internet disappeared?",
    "Are we becoming too dependent on technology?",
    "The future of human communication",
    "Can virtual reality replace real experiences?",
    "Will traditional universities still matter in the future?",

    // Society and Culture
    "Is social media changing our values?",
    "The importance of cultural identity",
    "Should everyone learn financial literacy?",
    "Why is education important beyond getting a job?",
    "The influence of celebrities on society",
    "Is modern life better than life in the past?",
    "The importance of volunteering",
    "How language shapes culture",
    "Should school uniforms be mandatory?",
    "The impact of consumerism",
    "Why do trends spread so quickly?",
    "The meaning of success in different cultures",
    "Is competition healthy in society?",
    "The importance of preserving traditions",
    "How can young people influence society?",

    // Science and Nature
    "Why do we dream?",
    "Could humans live on another planet?",
    "Why is the ocean still mysterious?",
    "How would Earth change without humans?",
    "The importance of biodiversity",
    "Why is sleep essential?",
    "Could humans ever stop aging?",
    "What makes the human brain extraordinary?",
    "Why should we explore space?",
    "How does music affect the brain?",
    "The mystery of consciousness",
    "Why are forests important?",
    "Can humans live without electricity?",
    "How would life change if gravity disappeared?",
    "Why is water one of Earth's most valuable resources?",

    // Creativity and Communication
    "Can creativity be learned?",
    "Why are stories powerful?",
    "The importance of public speaking",
    "Can art change society?",
    "Why do some ideas become popular?",
    "Is creativity more important than knowledge?",
    "How does music bring people together?",
    "The power of storytelling in business",
    "Why is humor important?",
    "Can photography preserve memories?",
    "What makes a good leader?",
    "Is writing still important in the digital age?",
    "How can one idea change the world?",
    "Why do people love fictional characters?",
    "The difference between confidence and arrogance",

    // Everyday Life and Imagination
    "If you could redesign the education system, what would you change?",
    "If animals could talk, which would be the rudest?",
    "If you could master one skill instantly, what would it be?",
    "If money did not exist, how would society work?",
    "If you could live in any historical period, which would you choose?",
    "What would you do with one completely free year?",
    "If you could invent something, what problem would it solve?",
    "Would you rather know your future or change your past?",
    "What three things would you take to a deserted island?",
    "If you could interview anyone in history, who would it be?",
    "What would your perfect city look like?",
    "If you were president for one day, what would you change?",
    "What is one ordinary thing people take for granted?",
    "Would you rather explore the ocean or outer space?",
    "What would you do if you were completely fearless?",

    // Debate and Controversial Questions
    "Grades do not define intelligence. Agree or disagree?",
    "Experience is more valuable than education. Discuss.",
    "Should university education be free?",
    "Is talent more important than hard work?",
    "Does social media do more harm than good?",
    "Should people always follow their passion?",
    "Is remote work better than office work?",
    "Can money solve most problems?",
    "Is failure a better teacher than success?",
    "Should everyone be required to learn a second language?",
    "Are books better than movies?",
    "Is technology making us smarter or lazier?",
    "Should animals have the same rights as humans?",
    "Is it better to be realistic or optimistic?",
    "Does having more choices make people happier?"
];


// ===============================
// MODE SELECTION
// ===============================

let spinItem = academicSpin;
let content = academicContent;
let topic = academicTopic;
let topics = academicTopics;

function resetChallenge() {

    hasSpun = false;

    startResearch.disabled = true;
    startSpeaking.disabled = true;

    academicContent.classList.remove("is-spinning", "has-result");
    randomContent.classList.remove("is-spinning", "has-result");

    topic_top.textContent = "Your Topic";
    topic_top_2.textContent = "Your Topic";
}

function selectMode(mode) {

    currentMode = mode;
    resetChallenge();

    if (mode === "academic") {

        academicContent.hidden = false;
        randomContent.hidden = true;

        spinItem = academicSpin;
        content = academicContent;
        topic = academicTopic;
        topics = academicTopics;

    } else {

        academicContent.hidden = true;
        randomContent.hidden = false;

        spinItem = randomSpin;
        content = randomContent;
        topic = randomTopic;
        topics = randomTopics;
    }
}

academicRadio.addEventListener("change", function() {

    if (academicRadio.checked) {
        selectMode("academic");
    }
});

randomRadio.addEventListener("change", function() {

    if (randomRadio.checked) {
        selectMode("random");
    }
});
academicSpin.addEventListener("click", startSpin);
randomSpin.addEventListener("click", startSpin);
function startSpin() {

    if (spinTimeout !== null) {
        clearTimeout(spinTimeout);
        spinTimeout = null;
    }

    hasSpun = false;
    startResearch.disabled = true;
    startSpeaking.disabled = true;
    const buttons = content.querySelectorAll("button");
    buttons.forEach(function(button) {
        button.disabled = true;
    });

    radios.forEach(function(input) {
        input.disabled = true;
    });

    content.classList.add("is-spinning");
    content.classList.remove("has-result");

    let counter = 0;
    let delay = 60;

    function findTopic() {
        return topics[Math.floor(Math.random() * topics.length)];
    }

    function spin() {

        topic.textContent = findTopic();
        topic_top.textContent = "Spinning.....";
        topic_top_2.textContent = "Spinning.....";

        counter++;
        delay += 4;

        if (counter < 25) {

            spinTimeout = setTimeout(spin, delay);

        } else if (counter < 30) {

            spinTimeout = setTimeout(spin, delay + 10);

        } else {

            topic.textContent = findTopic();
            topic_top.textContent = "Your Topic";
            topic_top_2.textContent = "Your Topic";
            

            content.classList.remove("is-spinning");
            content.classList.add("has-result");

            buttons.forEach(function(button) {
                button.disabled = false;
            });

            radios.forEach(function(input) {
                input.disabled = false;
            });

            hasSpun = true;

            startResearch.disabled = currentMode !== "academic";
            startSpeaking.disabled = currentMode !== "random";

            spinTimeout = null;
        }
    }

    spin();
}

function resetGuidelines() {

    defineContent.hidden = true;
    algorithmContent.hidden = true;

    defineBtn.classList.remove("active");
    algorithmBtn.classList.remove("active");
}

defineBtn.addEventListener("click", function() {

    const isOpen = !defineContent.hidden;

    defineContent.hidden = isOpen;
    algorithmContent.hidden = true;

    defineBtn.classList.toggle("active", !isOpen);
    algorithmBtn.classList.remove("active");
});

algorithmBtn.addEventListener("click", function() {

    const isOpen = !algorithmContent.hidden;

    algorithmContent.hidden = isOpen;
    defineContent.hidden = true;

    algorithmBtn.classList.toggle("active", !isOpen);
    defineBtn.classList.remove("active");
});
function startTimer(duration, status, instruction) {

    if (!hasSpun) {
        return;
    }

    clearInterval(countdownInterval);

    resetGuidelines();

    // Guidelines are only for Academic mode.
    const guidelineBar = document.querySelector(".timer-guidelines");

    if (currentMode === "academic") {

        guidelineBar.hidden = false;

    } else {

        guidelineBar.hidden = true;
    }

    timerOverlay.hidden = false;

    timerTopic.textContent = topic.textContent;
    timerStatus.textContent = status;
    timerInstruction.textContent = instruction;

    timerDone.hidden = false;

    let remainingTime = duration;

    function updateDisplay() {

        const minutes = Math.floor(remainingTime / 60);
        const seconds = remainingTime % 60;

        timerDisplay.textContent =
            String(minutes).padStart(2, "0") + ":" +
            String(seconds).padStart(2, "0");
    }

    updateDisplay();

    countdownInterval = setInterval(function() {

        remainingTime--;

        updateDisplay();

        if (remainingTime <= 0) {

            finishTimer("TIME'S UP", "Your challenge is complete!");
        }

    }, 1000);
}
startResearch.addEventListener("click", function() {

    if (currentMode !== "academic" || !hasSpun) {
        return;
    }

    startTimer(600, "RESEARCHING", "Research.");
});

startSpeaking.addEventListener("click", function() {

    if (currentMode !== "random" || !hasSpun) {
        return;
    }

    startTimer(60, "SPEAKING", "Speak.");
});
function finishTimer(status, instruction) {

    clearInterval(countdownInterval);

    timerStatus.textContent = status;
    timerInstruction.textContent = instruction;

    timerDone.hidden = true;
}

timerDone.addEventListener("click", function() {

    finishTimer("COMPLETED", "Challenge completed!");
});

timerClose.addEventListener("click", function() {

    clearInterval(countdownInterval);

    timerOverlay.hidden = true;

    resetGuidelines();
});
const backButtons = document.querySelectorAll(".back-to-timer");

backButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        resetGuidelines();

    });
});
if (randomRadio.checked) {

    selectMode("random");

} else {

    selectMode("academic");
}
