// =====================================================================
// WorkerList component
// ---------------------------------------------------------------------
// This component displays a list of workers on the screen.
// It takes an array (list) of worker data and turns EACH worker into
// a WorkerCard (a small styled box showing that worker's details).
//
// Big idea: instead of writing <WorkerCard /> by hand for every worker,
// we loop through the data and let JavaScript create the cards for us.
// If a new worker is added to the data file, a new card appears
// automatically.
// =====================================================================

// "import" brings code from another file into this one.

// 1. WorkerCard is the component that draws ONE worker's card.
//    "./WorkerCard" means: look for WorkerCard.jsx in this same folder.
//    (The ".jsx" ending can be left out.)
import WorkerCard from "./WorkerCard";

// 2. workers is the list of worker data. It lives in src/data/worker.js
//    and looks like this:
//      [
//        { id: 1, name: "John Doe", age: 17, role: "Writer" },
//        { id: 2, name: "Monday Williams", age: 22, role: "Engineer" },
//        ...
//      ]
//    "../data/worker" means: go UP one folder (out of "components"),
//    then into the "data" folder, and open worker.js.
//    The curly braces { workers } are used because that file uses a
//    "named export" (export const workers = ...), not "export default".
import { workers } from "../data/worker";

function WorkerList() {
    return (
        // The outer container. These Tailwind classes arrange the cards
        // in a GRID (rows and columns) that adapts to screen size:
        //   grid            -> use a grid layout
        //   grid-cols-1     -> 1 column on small screens (phones)
        //   sm:grid-cols-2  -> 2 columns on small-to-medium screens and up
        //   lg:grid-cols-3  -> 3 columns on large screens (laptops/desktops)
        //   gap-8           -> space between the cards
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {
              // The curly braces { } above let us write JavaScript inside JSX.
              //
              // .map() is an array method that goes through every item in
              // the array, one at a time, and builds a NEW array from
              // whatever we return for each item.
              //
              // Here, "worker" is the current item on each turn of the loop
              // (first John Doe, then Monday Williams, then Sandra James).
              // For each one we return a <WorkerCard />, so in the end we
              // get an array of cards, which React shows on the screen.
              workers.map((worker) => (
                <WorkerCard
                    // key: React needs a UNIQUE key for each item in a list,
                    // so it can keep track of which item is which when the
                    // list changes. The worker's id is unique, so we use it.
                    // (key is used by React itself; it is NOT passed to
                    // WorkerCard as a prop.)
                    key={worker.id}

                    // The lines below are "props" (short for properties).
                    // Props are how a parent component sends data to a
                    // child component, a bit like arguments to a function.
                    // We read each value from the current worker object
                    // using dot notation (worker.name, worker.role, ...).
                    name={worker.name}
                    role={worker.role}
                    age={worker.age}
                />
              ))
            }
        </div>
    )
}

// Make WorkerList available to other files (e.g. App.jsx),
// where it can be used as <WorkerList />.
export default WorkerList;
