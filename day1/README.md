REACT FLOW OF EXECUTION – DAY 1 NOTES

1. INTRODUCTION
   React is a JavaScript library used to build user interfaces using a component-based architecture. The flow of execution in React explains how the application starts, how components are rendered, and how updates happen efficiently.

---

2. ENTRY POINT – index.html

* Every React app begins with index.html.
* It contains a  with an id (usually "root").

Example:

* This is the only DOM element React directly interacts with.
* React will inject the entire application inside this root div.

---

3. SCRIPT LINKING – main.jsx / index.js

* The index.html file loads a JavaScript file (main.jsx in Vite or index.js in older setups).
* This file is the real starting point of the React application.

---

4. CREATING ROOT – ReactDOM.createRoot()

* React uses ReactDOM to interact with the browser DOM.

Example:
ReactDOM.createRoot(document.getElementById("root"))

* This creates a "React Root".
* It tells React where to render the application.

---

5. RENDERING THE APP COMPONENT

* After creating the root, React renders the main component.

Example:
.render()

* The App component becomes the root of the component tree.

---

6. STRICT MODE (OPTIONAL BUT IMPORTANT)
   Example:
   <React.StrictMode>

</React.StrictMode>

* Helps identify potential problems.
* Runs extra checks in development mode.
* Does NOT affect production.

---

7. APP COMPONENT (ROOT COMPONENT)

* App.jsx is usually the main component.
* It returns JSX (UI structure).

Example:
function App() {
return Hello World;
}

* This is the starting point of the UI.

---

8. COMPONENT TREE

* React apps are built using multiple components.

Example:
App
├── Navbar
├── Home
└── Footer\

* This forms a hierarchical structure called the Component Tree.

---

9. JSX (JAVASCRIPT XML)

* JSX allows writing HTML inside JavaScript.

Example:

* JSX is converted into React.createElement() behind the scenes.

---

10. VIRTUAL DOM

* React creates a Virtual DOM (VDOM), which is a lightweight copy of the real DOM.
* It exists in memory and is faster to manipulate.

---

11. RECONCILIATION (DIFFING ALGORITHM)

* When state or props change:

  1. React creates a new Virtual DOM.
  2. Compares it with the previous Virtual DOM.
  3. Finds differences (diffing).

---

12. REAL DOM UPDATE

* React updates ONLY the changed parts in the real DOM.
* This makes React fast and efficient.

---

13. ONE-WAY DATA FLOW

* Data flows from parent to child via props.
* This makes the app predictable and easy to debug.

---

14. KEY TAKEAWAYS

* index.html provides root container.
* main.jsx connects React with DOM.
* App.jsx is the root component.
* React builds a component tree.
* Virtual DOM improves performance.
* Reconciliation updates only necessary parts.
* React follows one-way data flow.

---

15. INTERVIEW SUMMARY (SHORT ANSWER)
    React starts from index.html where a root div is defined. The main.jsx file creates a React root using ReactDOM.createRoot and renders the App component. The App component forms the root of the component tree. React uses a Virtual DOM to track changes and updates only the necessary parts of the real DOM using reconciliation.

---

END OF DAY 1 NOTES
