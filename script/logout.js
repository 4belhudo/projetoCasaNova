const btnLogout = document.querySelector(".header-btn-logout");

if (btnLogout) {
    btnLogout.addEventListener("click", function(evento) {
        evento.preventDefault(); 

        localStorage.removeItem("statusLogin");

        location.reload(); 
    });
};