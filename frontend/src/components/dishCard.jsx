function DishCard({ dish, onEdit, onDelete }) {
  return (
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition">

      <img
        src={`http://localhost:5000/images/${dish.imagem}`}
        className="h-48 w-full object-cover"
      />

      <div className="p-4">
        <h2 className="text-xl font-semibold">{dish.nome}</h2>
        <p className="text-gray-500 text-sm mb-2">{dish.descricao}</p>
        <p className="text-green-600 font-bold mb-4">
          R$ {dish.preco}
        </p>

        <div className="flex justify-between">
          <button
            onClick={() => onEdit(dish)}
            className="bg-yellow-400 px-4 py-2 rounded-lg hover:bg-yellow-500 transition"
          >
            Editar
          </button>

          <button
            onClick={() => onDelete(dish.id)}
            className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition"
          >
            Deletar
          </button>
        </div>
      </div>
    </div>
  )
}

export default DishCard