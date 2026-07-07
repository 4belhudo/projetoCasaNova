const formLogin = document.getElementById("formulario");
const login = document.getElementById("login");
const senha = document.getElementById("senha");
const btnEntrar = document.getElementById("btnEntrar");

formLogin.addEventListener('submit', function(naoAtt) {
    naoAtt.preventDefault(); // Não deixa o form atualizar a página

    validarUsuario();

     if (localStorage.getItem("statusLogin") === "ativo") {
        
        const btnCadastro = document.querySelector(".header-btn-cadastro");
        const btnLogin = document.querySelector(".header-btn-login");
        const btnLogout = document.querySelector(".header-btn-logout");

        if (btnCadastro && btnLogin && btnLogout) {
            btnCadastro.classList.add("logado");
            btnLogin.classList.add("logado");
            btnLogout.classList.add("logado");
        }
    }
});

function validarLogin() {
    const loginArmazenado = localStorage.getItem("login");

    if (login.value === "") {
        erroValidacao(login, "Preencha o campo de login!");
    } else if (login.value === loginArmazenado){
        const formItem = login.parentElement;
        formItem.classList.remove("error");
    } else {
        erroValidacao(login, "Login incorreto!");
    }
};

function validarSenha() {
    const senhaArmazenada = localStorage.getItem("senha");

    if (senha.value === "") {
        erroValidacao(senha, "Preencha o campo de senha!");
    } else if (senha.value === senhaArmazenada){
        const formItem = senha.parentElement;
        formItem.classList.remove("error");
    } else {
        erroValidacao(senha, "Senha incorreta!");
    }
};

function validarUsuario() {
    validarLogin();
    validarSenha();

    const formItens = formLogin.querySelectorAll(".grupo-input");
    const validando = [...formItens].every(function(item) {
        return !item.classList.contains("error");
    });

    if(validando) {
        validado();
    }
};

function erroValidacao(input, msg) {
    const formItem = input.parentElement;
    const textMsg = formItem.querySelector(".msg-erro");

    textMsg.innerHTML = msg;

    formItem.classList.add("error");
};

function validado() {
    const formItem = btnEntrar.parentElement;
    const textMsg = formItem.querySelector(".msg-validado");

    textMsg.innerHTML = "Login realizado com sucesso!";
    textMsg.classList.add("valido");

    localStorage.setItem("statusLogin", "ativo");

    setTimeout(function() {
        location.href = "../index.html"; // Se verdadeiro ele irá para a tela de login
    }, 1500);
};