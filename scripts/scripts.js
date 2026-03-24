    let segundos = 25 * 60;
    const divTimer = document.getElementById("timer");
    let intervalo;

    function mostrar() {
      const m = Math.floor(segundos / 60);
      const s = segundos % 60;
      divTimer.innerText = String(m).padStart(2, "0") + ":" + String(s).padStart(2, "0");
    }

    function iniciar() {
      intervalo = setInterval(() => {
        segundos--;
        mostrar();
        if (segundos === 0) {
          clearInterval(intervalo);
          alert("¡Pomodoro terminado!");
        }
      }, 1000);
    }

    function pausar() {
      clearInterval(intervalo);
    }

    function reiniciar() {
      clearInterval(intervalo);
      segundos = 25 * 60;
      mostrar();
    }