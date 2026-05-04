<script>
        function changeText() {
            var a = document.getElementById("txt").value;
            document.getElementById("para").innerHTML = a;
        }

        function changeColor() {
            document.body.style.backgroundColor = "lightblue";
        }

        function addItem() {
            var a = document.getElementById("txt").value;
            var li = document.createElement("li");
            li.innerHTML = a;
            document.getElementById("list").appendChild(li);
        }

        function removeItem() {
            var list = document.getElementById("list");
            list.removeChild(list.lastChild);
        }

        function reset() {
            document.body.style.backgroundColor = "white";
            document.getElementById("para").innerHTML = "This is DOM Practical";
            document.getElementById("list").innerHTML = "";
            document.getElementById("txt").value = "";
        }
    </script>