function login() {
        let usuario = document.getElementById('usuario').value;
            let clave = document.getElementById('clave').value;

                if (usuario === "admin" && clave === "1234") {
                        localStorage.setItem("usuario", usuario);
                                window.location.href = "dashboard.html";
                                    } else {
                                            alert("Usuario o contraseña incorrectos");
                                                }
                                                }

                                                function cerrarSesion() {
                                                    localStorage.removeItem("usuario");
                                                        window.location.href = "index.html";
                                                        }

                                                        function mostrarSeccion(seccion) {
                                                            let contenido = document.getElementById("seccion-contenido");
                                                                if (seccion === "produccion") {
                                                                        contenido.innerHTML = "<h2>📦 Producción</h2><p>Aquí se registrará la producción de aguacates.</p>";
                                                                            } else if (seccion === "inventario") {
                                                                                    contenido.innerHTML = "<h2>📊 Inventario</h2><p>Control del inventario de aguacates.</p>";
                                                                                        } else if (seccion === "reportes") {
                                                                                                contenido.innerHTML = "<h2>📑 Reportes</h2><p>Reportes de producción.</p>";
                                                                                                    }
                                                                                                    }

                                                                                                    // Protección de rutas
                                                                                                    if (window.location.pathname.includes("dashboard.html") && !localStorage.getItem("usuario")) {
                                                                                                        window.location.href = "index.html";
                                                                                                        }
}