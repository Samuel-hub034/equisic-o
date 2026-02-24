function MonitorCombustivel() {
  function verificarTanque() {
    var nivel = document.getElementById('input-litros').value;
    var painel = document.getElementById('visor');

    if (nivel < 20) {
      painel.innerText = "Alerta: Abasteça Agora!";
    } else if (nivel <= 50) {
      painel.innerText = "Alerta: Nivel Medio.";
    } else {
      painel.innerText = "Alerta: Tanque Cheio. Boa Viagem!";
    }
  }
  return (
    <div style={{padding: "20px", border: "2px solid #0011ff", marginTop: "10px",textAlign:"center", maxWidth: "500px",}}>
      <h3>Logística Transportadora - Nível de Combustível</h3>
      <input id="input-litros" type="number" placeholder="Litros no tanque" />
      <button onClick={verificarTanque}>Verificar</button>
      <h2 id="visor">---</h2>
    </div>
  );
}

export default MonitorCombustivel;