// =====================================================================
// WorkerCard component
// ---------------------------------------------------------------------
// This component displays ONE worker as a styled card showing their
// name, age and role.
//
// It does not know anything about the list of workers. It just shows
// whatever data it is given. The parent component (WorkerList) uses it
// like this:
//   <WorkerCard name="John Doe" age={17} role="Writer" />
//
// Because it only depends on the data passed in, we can reuse this one
// component for as many workers as we like.
// =====================================================================

// ---------------------------------------------------------------------
// Props
// ---------------------------------------------------------------------
// The data a parent sends to a component is called "props".
// React collects all the props into ONE object, for example:
//   { name: "John Doe", age: 17, role: "Writer" }
//
// The curly braces in ({name, age, role}) use "destructuring", which
// unpacks that object into three separate variables: name, age, role.
//
// Without destructuring, we would have to write it like this:
//   function WorkerCard(props) {
//       ... props.name ... props.age ... props.role ...
//   }
// Both ways work. Destructuring is just shorter and easier to read.
// ---------------------------------------------------------------------
function WorkerCard({name, age, role}) {
    return (
        // The card itself. Tailwind classes used:
        //   flex flex-col -> stack the contents vertically
        //   gap-4         -> space between the name and the info row
        //   py-8 px-4     -> inner spacing (top-bottom / left-right)
        //   rounded-3xl   -> nicely rounded corners
        //   bg-teal-600   -> teal (blue-green) background colour
        <div className="flex flex-col gap-4 py-8 px-4 rounded-3xl bg-teal-600">

            {/* The worker's name in big, bold, white text.
                {name} uses curly braces to insert the VALUE of the
                name variable, e.g. "John Doe". Without the braces,
                the page would literally show the word "name". */}
            <h3 className="text-white font-bold text-3xl">{name}</h3>

            {/* A row holding two small "pill" labels.
                flex            -> place the children side by side
                justify-between -> push one to the left edge and the other
                                   to the right edge */}
            <div className="flex justify-between">

                {/* Age label. We mix a JavaScript value with normal text:
                    if age is 17, this shows "17 years".
                    bg-white/50 = white background at 50% transparency. */}
                <span className="bg-white/50 py-1 px-4 rounded-3xl">{age} years</span>

                {/* Role label, e.g. "Writer" or "Engineer". */}
                <span className="bg-white/50 py-1 px-4 rounded-3xl">{role}</span>
            </div>
        </div>
    )
}

// Make WorkerCard available to other files, so WorkerList.jsx can
// import it with:  import WorkerCard from "./WorkerCard";
export default WorkerCard;
