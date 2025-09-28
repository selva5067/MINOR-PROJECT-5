document.addEventListener('DOMContentLoaded' , function()
    {
        const  todoinput    = document.getElementById("todoinput");
        const todobutton = document.getElementById("button-addon2");
        const todolist= document.getElementById("todolist");

        let todos = JSON.parse(localStorage.getItem('todos')) || [];
        function rendertodo(){
            todolist.innerHTML='';
            todos.forEach(function(todo,element) {
                const listitem= document.createElement('li');
                listitem.className='list-group-item d-flex justify-content-between align-items-center'
                 
                if(todo.completed){
                    listitem.classList.add('completed')
                };
                listitem.textContent=todo.text;
                const deletebtn= document.createElement("button")
                deletebtn.className='btn btn-danger '
                deletebtn.textContent=('Remove')
                deletebtn.addEventListener("click", function (){
                                  deletetodo(index)
                })
                listitem.appendChild(deletebtn)
                listitem.addEventListener('click', function(){
                    toogleTodoComplete(index)
                })
                todolist.appendChild(listitem)
            })


            function deletetodo(index){
                todos.splice(index,1)
                savetodos();
                rendertodo();
            }
            function toogleTodoComplete(index){
                todos(index).completed=!todos(index).completed;
                savetodos()
                rendertodo()

            }
        }
        function addtodo(){
            const tasktext = todoinput.value.trim()
            if (tasktext == '') return;
            todos.push({text:tasktext,completed:false})
            todoinput.value=''
            savetodos ()
            alert("task added")
            rendertodo()
        }

        function  savetodos(){
            localStorage.setItem('todos',JSON.stringify(todos))

        }
        todobutton.addEventListener("click", addtodo )

        todoinput.addEventListener("keypress",function(event){
            if (event.key == "Enter" )
                addtodo()
            
        })

         rendertodo()




        







    }
)