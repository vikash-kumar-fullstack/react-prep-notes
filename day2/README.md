REACT DAY 2 – useState, Virtual DOM, Reconciliation & Fiber

---

1. INTRODUCTION TO HOOKS

* Hooks are special functions in React that allow functional components to use features like state and lifecycle methods.
* Introduced in React 16.8.
* Before hooks, state was only available in class components.

Common Rule:

* Hooks can only be used inside functional components.
* Hooks must be called at the top level (not inside loops/conditions).

---

2. useState HOOK

Definition:
useState is a hook used to add state (dynamic data) to functional components.

Syntax:
const [state, setState] = useState(initialValue);

---

3. WHAT useState RETURNS

useState returns an array of 2 elements:

1. Current State Value
2. Function to Update State

Example:
const [count, setCount] = useState(0);

* count → current value
* setCount → function to update value

---

4. HOW STATE UPDATE WORKS

Example:
setCount(count + 1);

* When state updates:

  1. React schedules a re-render
  2. Component function runs again
  3. UI updates automatically

IMPORTANT:

* State updates are asynchronous
* React batches updates for performance

---

5. WHY useState IS IMPORTANT

Without React (Vanilla JS):

* We manually update UI using:
  document.getElementById()
  element.innerText = ...

Problems:

* Repetitive code
* Hard to manage when UI updates at multiple places
* Error-prone and not scalable

With React + useState:

* UI automatically syncs with state
* Single source of truth
* Changes reflect everywhere automatically

---

6. SINGLE SOURCE OF TRUTH

* State acts as the single source of truth
* UI is derived from state
* If state changes → UI updates everywhere consistently

---

7. VIRTUAL DOM

Definition:

* Virtual DOM is a lightweight JavaScript representation of the real DOM.
* Stored in memory.

Why needed:

* Direct DOM manipulation is slow
* Virtual DOM allows efficient updates

---

8. HOW VIRTUAL DOM WORKS

Step-by-step:

1. Initial render → Virtual DOM created
2. State changes → New Virtual DOM created
3. React compares old vs new Virtual DOM

---

9. RECONCILIATION (DIFFING ALGORITHM)

Definition:

* Process of comparing old Virtual DOM with new Virtual DOM.

Steps:

1. Detect differences
2. Identify minimal changes
3. Update only required parts

Example:

* If only text changes → React updates only that text node
* Not the entire UI

This makes React fast ⚡

---

10. KEY CONCEPT – MINIMAL DOM UPDATES

* React does NOT re-render full DOM
* Only updates changed parts

This is why React is efficient.

---

11. REACT FIBER (ADVANCED CONCEPT)

Definition:

* React Fiber is the new reconciliation engine (introduced in React 16).

Purpose:

* Improve performance
* Enable interruptible rendering

---

12. PROBLEM BEFORE FIBER

Earlier:

* Rendering was synchronous (blocking)
* Once started → must complete fully

Problem:

* Large updates → UI freeze
* Poor user experience

---

13. HOW FIBER SOLVES IT

Fiber introduces:

* Incremental rendering
* Work splitting into small units

Meaning:

* React can pause work
* React can resume later
* React can prioritize important updates

---

14. YOUR UNDERSTANDING (REFINED)

Your point:
“If one update is in processing and another comes, we skip intermediate and go to final update”

Refined explanation:

* React can batch multiple updates
* React avoids unnecessary intermediate renders
* React processes the most recent state efficiently

---

15. PRIORITY-BASED RENDERING

Fiber allows:

* High priority updates (user input)
* Low priority updates (background tasks)

Example:

* Typing in input → high priority
* Data loading → low priority

---

16. INTERVIEW QUESTIONS & ANSWERS

Q1: What does useState return?
→ It returns a state variable and a function to update it.

Q2: Why useState instead of normal variables?
→ Because normal variables do not trigger re-render, but state does.

Q3: What is Virtual DOM?
→ A lightweight copy of real DOM used for efficient updates.

Q4: What is Reconciliation?
→ The process of comparing old and new Virtual DOM to update only changed parts.

Q5: What is React Fiber?
→ A reconciliation engine that enables incremental rendering and prioritization.

Q6: Why React is fast?
→ Because it updates only changed parts using Virtual DOM and diffing.

---

17. FINAL INTERVIEW SUMMARY

React uses useState to manage dynamic data and automatically update UI when state changes. Instead of directly manipulating the DOM, React creates a Virtual DOM and compares it with the previous version using reconciliation. With the Fiber architecture, React can prioritize, pause, and optimize rendering for better performance.

---

END OF DAY 2 NOTES
