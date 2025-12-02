let notes = JSON.parse(localStorage.getItem("notes")) || [];

    // FUNCTION TO SAVE THE DATA IN LS.
    function save() {
        localStorage.setItem("notes", JSON.stringify(notes))

        }

    // Create a note and store it in Local storage.
    function addNote() {
        // select the textarea 
        let text = document.getElementById("noteInput").value;

        // push into array 
        notes.push(text);

        // save to ls
        save();

        render()
    }

// function to render on the UI.
    function render() {
        let list = document.getElementById("notesList");
        list.innerHTML = "";

        notes.forEach((note, index) => {
            let div = document.createElement("div");
            div.className = "note";

            let p = document.createElement("p");
            p.textContent = note;


            let editBtn = document.createElement('button');
            editBtn.className = "btnEdit";
            editBtn.textContent = "Edit";
            editBtn.addEventListener("click", () => {
                editNote(index)
            })


            let delBtn = document.createElement('button');
            delBtn.className = "btnDel";
            delBtn.textContent = "Delete";
            delBtn.addEventListener("click", () => {
                deleteNote(index)
            })

            div.appendChild(p);
            div.appendChild(editBtn)
            div.appendChild(delBtn)

            list.appendChild(div)
        })
    }


    function editNote(i) {
        let updated = prompt("Edit Note", notes[i]);
        if (updated !== null) {
            notes[i] = updated;
            save();
            render()
        }
    }

    function deleteNote(i) {
        notes.splice(i, 1);
        save();
        render()
    }


    function clearNotes() {
        // Clear the in-memory notes array and persist the empty array
        notes = [];
        save();
        render();
    }

    render()

