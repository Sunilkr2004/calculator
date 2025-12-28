const input = document.getElementById('display');
const buttons = document.querySelectorAll('button');

let string = '';

buttons.forEach(button => {
    button.addEventListener('click', (e) => {
        const value = e.target.innerHTML;

        if (value === '=') {
            string = eval(string);
        } else if (value === 'AC') {
            string = '';
        } else if (value === 'DEL') {
            string = string.slice(0, -1);
        } else {
            string += value;
        }

        input.value = string;
    });
});
