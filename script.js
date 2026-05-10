const addBtn = document.querySelector("#addBtn");
const main = document.querySelector("#main");


// Function to save the notes to local storage
const saveNotes = () => {
    const notes = document.querySelectorAll(".note textarea");
    const data = [];

    // Loop through each note and add its value to the data array
    notes.forEach((note) => {
        data.push(note.value);
    });

    // If there are no notes, remove the notes from local storage
    if(data.length === 0){
        localStorage.removeItem("notes");
    }

    // If there are notes, save them to local storage as a JSON string
    else localStorage.setItem("notes", JSON.stringify(data));
}  


addBtn.addEventListener("click", function(){
    addNote();
});


// Function to add a new note to the page
const addNote = (text = "") => {
    const note = document.createElement("div");

    note.classList.add("note");

    // Set the inner HTML of the note to include the save and trash icons, and a textarea for the note's content
    note.innerHTML = `
        <div class="tool">
            <i class="save fa-regular fa-floppy-disk"></i>
            <i class="trash fa-solid fa-trash"></i>
        </div>
        <textarea placeholder="Write your note here...">${text}</textarea>
    `; 
    
    note.querySelector(".trash").addEventListener("click", function(){
        note.remove()
        saveNotes();                      // when the trash icon is clicked, remove the note and save the notes to local storage
    });

    note.querySelector(".save").addEventListener("click", function(){
        saveNotes();
    });

    note.querySelector("textarea").addEventListener("focusout", function(){                 // when the textarea loses focus, save the note
        saveNotes();                                                                        //auto save feature 
    });                      

    main.appendChild(note);                     
    saveNotes();
}


//This code runs automatically when the page loads and initializes the note app
// Get the notes from local storage and add them to the page
(
    function(){   

        const lsNotes = JSON.parse(localStorage.getItem("notes"));        // Get the notes from local storage and parse them as a JSON object

        // If there are notes in local storage, loop through them and add them to the page
        if(lsNotes){
            lsNotes.forEach((lsNote) => {   
                addNote(lsNote);                                  //
            });
        }

        // If there are no notes in local storage, add a new note to the page
        if(lsNotes === null){
            addNote();
        }
    }
)();

