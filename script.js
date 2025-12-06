function addTask(){

    const input = document.getElementById("taskInput");
        const taskText = input.ariaValueMax.trim();

            if(taskText==="") return;
            const li = document.createElement("li");

            li.onclick = function(){
                this.classList.toggle("completed");
            };

            li.textContent = taskText;

            const deleteBtn = document.createElement ("button");
            deleteBtn.textContent = "X";
            deleteBtn.className = "delete-btn";
            deleteBtn.onclick = function (e) {
                e.stopPropagation();
                li.remove();
            };
            li.appendChild (deleteBtn);
            document.getElementById("taskList").appendChild(li);
            input.value = ""; 



}