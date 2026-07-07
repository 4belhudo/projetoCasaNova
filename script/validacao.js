const form = document.getElementById("form");
const nome = document.getElementById("nome");
const nomeMae = document.getElementById("nomeMae");
const dataNasc = document.getElementById("dataNasc");
const genero = document.getElementById("genero");
const email = document.getElementById("email");
const cpf = document.getElementById("cpf");
const teleCel = document.getElementById("teleCel");
const teleFixo = document.getElementById("teleFixo");
const cep = document.getElementById("cep");
const numero = document.getElementById("numero");
const rua = document.getElementById("rua");
const bairro = document.getElementById("bairro");
const cidade = document.getElementById("cidade");
const login = document.getElementById("login");
const senha = document.getElementById("senha");
const confirmarSenha = document.getElementById("confirmarSenha");
const botaoCadastro = document.getElementById("btnCadastro");

form.addEventListener("submit", function(naoAtt) {
    naoAtt.preventDefault(); // Não deixa o form atualizar a página

    checarForm();
});

// Evento para quando o usuário clicar fora do input iniciar a validação

nome.addEventListener("blur", function() {
    validarNome();
});

nomeMae.addEventListener("blur", function() {
    validarNomeMae();
});

dataNasc.addEventListener("blur", function() {
    validarDataNasc();
});

genero.addEventListener("blur", function() {
    validarGenero();
});

email.addEventListener("blur", function() {
    validarEmail();
});

cpf.addEventListener("blur", function() {
    validarCPF();
});

teleCel.addEventListener("blur", function() {
    validarCelular();
});

teleFixo.addEventListener("blur", function() {
    validarFixo();
});

cep.addEventListener("blur", function() {
    validarCEP();
});

numero.addEventListener("blur", function() {
    validarNumero();
});

login.addEventListener("blur", function() {
    validarLogin();
});

senha.addEventListener("blur", function() {
    validarSenha();
});

confirmarSenha.addEventListener("blur", function() {
    validarConfirmarSenha();
});

// SEÇÃO DAS FUNÇÕES

function validarNome() {
    const regexNome = /^[a-zA-Z\s]+$/;

    if(nome.value === "") {
        erroValidacao(nome, "Preencha o nome completo!");
    } else if (!regexNome.test(nome.value)) {
        erroValidacao(nome, "Digite um nome válido!");
    } else {
        const formItem = nome.parentElement;
        formItem.classList.remove("error");
    }
};

function validarNomeMae() {
    const regexNome = /^[a-zA-Z\s]+$/;

    if(nomeMae.value === "") {
        erroValidacao(nomeMae, "Nome materno obrigatório!");
    } else if (!regexNome.test(nomeMae.value)) {
        erroValidacao(nomeMae, "Digite um nome válido!");
    } else {
        const formItem = nomeMae.parentElement;
        formItem.classList.remove("error");
    }
};

function validarDataNasc() {
    if(dataNasc.value === "") {
        erroValidacao(dataNasc, "Data de nascimento obrigatória!");
    } else {
        const formItem = dataNasc.parentElement;
        formItem.classList.remove("error");
    }
};

function validarGenero() {
    if(genero.value === "") {
        erroValidacao(genero, "Selecione um gênero");
    } else {
        const formItem = genero.parentElement;
        formItem.classList.remove("error");
    }
};

function validarEmail() {
    const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if(email.value === "") {
        erroValidacao(email, "E-mail obrigatório!");
    } else if (!regexEmail.test(email.value)) {
        erroValidacao(email, "Digite um email válido!");
    } else {
        const formItem = email.parentElement;
        formItem.classList.remove("error");
    }
};

function validarCPF() {
    const regexCPF = /^\d{3}\.\d{3}\.\d{3}-\d{2}$/;

    if(cpf.value === "") {
        erroValidacao(cpf, "CPF obrigatório!")
    } else if (!regexCPF.test(cpf.value)) {
        erroValidacao(cpf, "Digite um CPF válido!");
    } else {
        const formItem = cpf.parentElement;
        formItem.classList.remove("error");
    }
};

function validarCelular() {
    if(teleCel.value === "") {
        erroValidacao(teleCel, "Telefone celular obrigatório!");
    } else {
        const formItem = teleCel.parentElement;
        formItem.classList.remove("error");
    }
};

function validarFixo() {
    if(teleFixo.value === "") {
        erroValidacao(teleFixo, "Telefone fixo obrigatório!");
    } else {
        const formItem = teleFixo.parentElement;
        formItem.classList.remove("error");
    }
};

async function validarCEP() {
    const cepLimpo = cep.value.replace(/\D/g, "");
    const regexCEP =  /^\d{8}$/;

    if(cepLimpo === "") {
        erroValidacao(cep, "CEP obrigatório!");
    } else if (!regexCEP.test(cepLimpo)) {
        erroValidacao(cep, "CEP inválido!");
    } else {
        const formItem = cep.parentElement;
        formItem.classList.remove("error");
    }

     try {
        const buscar = await fetch(`https://viacep.com.br/ws/${cepLimpo}/json/`);
        const data = await buscar.json();

        if (data.erro) {
            erroValidacao(cep, "CEP inválido!")
        } else {
            document.getElementById("rua").value = data.logradouro;
            document.getElementById("bairro").value = data.bairro;
            document.getElementById("cidade").value = data.localidade;
        }
    } catch (erro) {
        erroValidacao(cep, "Erro ao buscar o CEP. Por favor, tente novamente!")
    }
};

function validarNumero() {
    const regexNum = /^\d+$/;

    if(numero.value === "") {
        erroValidacao(numero, "Digite o número do endereço!")
    } else if (!regexNum.test(numero.value)) {
        erroValidacao(numero, "Apenas dígitos numéricos!")
    } else {
        const formItem = numero.parentElement;
        formItem.classList.remove("error");
    }
};

function validarLogin() {
    const regexLogin = /^[a-zA-Z]{8}$/;

    if(login.value === "" ) {
        erroValidacao(login, "Digite seu login!");
    } else if (!regexLogin.test(login.value)) {
        erroValidacao(login, "O login deve ter apenas letras e 8 dígitos!");
    } else {
        const formItem = login.parentElement;
        formItem.classList.remove("error");
    }
};

function validarSenha() {
    const regexSenha = /^[a-zA-Z]{6}$/;

    if(senha.value === "") {
        erroValidacao(senha, "Digite sua senha!");
    } else if (!regexSenha.test(senha.value)) {
        erroValidacao(senha, "A senha deve ter apenas letras e 6 dígitos!");
    } else {
        const formItem = senha.parentElement;
        formItem.classList.remove("error");
    }
};

function validarConfirmarSenha() {

    if(confirmarSenha.value === "") {
        erroValidacao(confirmarSenha, "Confirme a senha!");
    } else if (confirmarSenha.value === senha.value) {
        const formItem = confirmarSenha.parentElement;
        formItem.classList.remove("error");
    } else {
        erroValidacao(confirmarSenha, "As senhas não coicidem!")
    }
};

function checarForm() {
    validarNome();
    validarNomeMae();
    validarDataNasc();
    validarGenero();
    validarEmail();
    validarCPF();
    validarCelular();
    validarFixo();
    validarCEP();
    validarNumero();
    validarLogin();
    validarSenha();
    validarConfirmarSenha();

    const formItens = form.querySelectorAll(".grupo-input");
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
    const formItem = botaoCadastro.parentElement;
    const textMsg = formItem.querySelector(".msg-validado");

    textMsg.innerHTML = "Cadastro realizado com sucesso!";
    textMsg.classList.add("valido");

    const loginValidado = document.getElementById('login').value;
    const senhaValidada = document.getElementById('senha').value;

    localStorage.setItem('login', loginValidado);
    localStorage.setItem('senha', senhaValidada);

    setTimeout(function() {
        location.href = "login.html"; // Se verdadeiro ele irá para a tela de login
    }, 1500);
};