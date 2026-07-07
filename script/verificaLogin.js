if (localStorage.getItem("statusLogin") === "ativo") {
        
    const btnCadastro = document.querySelector(".header-btn-cadastro");
    const btnLogin = document.querySelector(".header-btn-login");
    const btnLogout = document.querySelector(".header-btn-logout");

    if (btnCadastro && btnLogin && btnLogout) {
        btnCadastro.classList.add("logado");
        btnLogin.classList.add("logado");
        btnLogout.classList.add("logado");
    }
};