import { useEffect, useState } from "react";

function Cardapio() {
  const [pratos, setPratos] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/pratos")
      .then(res => res.json())
      .then(data => setPratos(data));
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 p-10">
      <h1 className="text-4xl font-bold text-center mb-10">
        🍽️ Nosso Cardápio
      </h1>

      <div className="grid md:grid-cols-3 gap-8">
        {pratos.map(prato => (
          <div key={prato.id} className="card">
            {prato.imagem && (
              <img
                src={`http://localhost:5000/uploads/${prato.imagem}`}
                alt={prato.nome}
                className="w-full h-48 object-cover rounded-xl mb-4"
              />
            )}
            <h3 className="text-xl font-semibold">{prato.nome}</h3>
            <p className="text-gray-600">{prato.descricao}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Cardapio;