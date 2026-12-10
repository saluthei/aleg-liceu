const utilizator = JSON.parse(localStorage.getItem("utilizator"));

if (utilizator) {
    console.log(utilizator.nume, utilizator.judet);
} else {
    const mesaj = document.createElement("p");
    mesaj.className = "mesaj-redirect";
    mesaj.setAttribute("role", "alert");
    mesaj.textContent = "Nu ești logat, redirecționare la pagina de sign up...";
    document.body.prepend(mesaj);

    setTimeout(() => {
        window.location.href = "signup.html";
    }, 3000);
}
