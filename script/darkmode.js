const btnLight = document.getElementById('btn-light');
const btnDark = document.getElementById('btn-dark');

function alternarTema() {
    document.body.classList.toggle('dark-theme');
}

btnLight.addEventListener('click', alternarTema);
btnDark.addEventListener('click', alternarTema);