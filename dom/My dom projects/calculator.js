
let input = document.getElementById('inputbox');
let buttons = document.querySelectorAll('button');

let string = "";

buttons.forEach(button => {
    button.addEventListener('click', (e) => {

        const val = e.target.textContent.trim();

        if (val === '=') {
            try {
                string = eval(string).toString();
            } catch {
                string = "Error";
            }
            input.value = string;
        }

        else if (val === 'AC') {
            string = "";
            input.value = string;
        }

        else if (val === 'DEL') {
            string = string.slice(0, -1);
            input.value = string;
        }

        else {
            string += val;
            input.value = string;
        }
    });
});

 