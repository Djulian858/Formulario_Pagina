// Vista previa de imagen
document.getElementById("imagen").addEventListener("change", function(event){
    let file = event.target.files[0];
    let preview = document.getElementById("previewImg");

    if(file){
        let reader = new FileReader();
        reader.onload = function(e){
            preview.src = e.target.result;
            preview.style.display = "block";
        }
        reader.readAsDataURL(file);
    } else {
        preview.style.display = "none";
    }
});

// Registro
document.getElementById("registroForm").addEventListener("submit", function(event){
    event.preventDefault();

    let nombre = document.getElementById("nombre").value.trim();
    let correo = document.getElementById("correo").value.trim();
    let password = document.getElementById("password").value;
    let confirmar = document.getElementById("confirmar").value;
    let imagen = document.getElementById("previewImg").src;

    if(password !== confirmar){
        alert("Las contraseñas no coinciden");
        return;
    }

    let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

    usuarios.push({ nombre, correo, password, imagen });

    localStorage.setItem("usuarios", JSON.stringify(usuarios));

    alert("Usuario registrado correctamente ✅");

    document.getElementById("registroForm").reset();
    document.getElementById("previewImg").style.display = "none";
});