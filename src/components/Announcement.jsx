// =====================================================================
// Announcement component
// ---------------------------------------------------------------------
// In React, a "component" is a reusable piece of the user interface (UI).
// A component is simply a JavaScript function that RETURNS what should
// appear on the screen.
//
// This component shows a heading and a button. When the button is
// clicked, a pop-up message (an "alert") appears in the browser.
//
// Rule: component names must start with a CAPITAL letter
// (Announcement, not announcement), so React can tell them apart from
// normal HTML tags like <div> or <button>.
// =====================================================================
function Announcement() {

    // -----------------------------------------------------------------
    // makeAnnouncement is a function stored in a variable (a "const").
    // It is written as an "arrow function": () => { ... }
    //   - ()  : the function takes no inputs
    //   - =>  : "arrow", meaning "this function does the following"
    //   - { } : the code that runs when the function is called
    //
    // alert(...) is a built-in browser function that shows a small
    // pop-up box with the text we give it.
    //
    // Note: defining the function here does NOT run it. It only runs
    // later, when the button below is clicked.
    // -----------------------------------------------------------------
    const makeAnnouncement = () => {
        alert("React is fun and highly used for building frontend interfaces");
    }

    // -----------------------------------------------------------------
    // "return" tells React what to show on the screen.
    // The HTML-looking code below is called JSX. It looks like HTML but
    // it lives inside JavaScript. A few differences from HTML:
    //   - We write "className" instead of "class" (because "class" is a
    //     reserved word in JavaScript).
    //   - Curly braces { } let us put JavaScript inside the JSX.
    //   - A component must return ONE outer (parent) element. Here that
    //     is the <div>, which wraps everything else.
    //
    // The round brackets ( ) around the JSX just let us spread it over
    // several lines neatly.
    // -----------------------------------------------------------------
    return (
        // The outer box (container) for this component.
        // The className values are Tailwind CSS classes, which are
        // short ready-made styles:
        //   flex flex-col -> stack the children vertically (top to bottom)
        //   gap-4         -> add space between the children
        //   my-4          -> add space above and below this box
        <div className="flex flex-col gap-4 my-4">

            {/* A heading. font-bold = thick text, text-4xl = very large text.
                (Inside JSX, comments must be written like this one:
                 wrapped in curly braces and slash-star.) */}
            <h2 className="font-bold text-4xl">Today's Announcement</h2>

            {/* The button the user clicks.
                Styles: bg-amber-300 = yellow background,
                        py-2.5 / px-1 = inner spacing (top-bottom / left-right),
                        cursor-pointer = show the "hand" cursor on hover,
                        self-start = don't stretch the button to full width. */}
            <button
                className="bg-amber-300 py-2.5 px-1 cursor-pointer self-start"
                // onClick is an "event handler": it tells React what to do
                // when this button is clicked.
                // We pass makeAnnouncement WITHOUT brackets (not makeAnnouncement()).
                // Without brackets we are handing React the function so it can
                // call it LATER, on click. With brackets it would run
                // immediately when the page loads, which is not what we want.
                onClick={makeAnnouncement}
            >
                {/* The text written on the button */}
                Make Announcement
            </button>
        </div>
    )
}

// "export default" makes this component available to other files.
export default Announcement;
