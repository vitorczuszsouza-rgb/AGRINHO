// Seleciona o botão
const button = document.getElementById('changeTheme');

// Alterna entre tema claro e escuro
button.addEventListener('click', () => {
    document.body.classList.toggle('dark');
});
