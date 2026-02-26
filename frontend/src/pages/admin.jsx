import { useState, useEffect } from "react"
import DishCard from "../components/dishCard.jsx"
import DishModal from "../components/dishModal.jsx"

function Admin() {

  const [dishes, setDishes] = useState([])
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [selectedDish, setSelectedDish] = useState(null)

  useEffect(() => {

  const loadDishes = async () => {
    try {
      const response = await fetch("http://localhost:5000/pratos")

      if (!response.ok) {
        console.error("Erro ao buscar pratos")
        return
      }

      const data = await response.json()
      setDishes(data)

    } catch (error) {
      console.error("Erro de conexão:", error)
    }
  }

  loadDishes()

}, [])

  const handleDelete = async (id) => {

  if (!confirm("Tem certeza?")) return

  const token = localStorage.getItem("token")

  const response = await fetch(
    `http://localhost:5000/pratos/${id}`,
    {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`
      }
    }
  )

  if (!response.ok) {
    alert("Erro ao deletar.")
    return
  }

  setDishes(dishes.filter(d => d.id !== id))
}

  const handleSave = async (formData) => {

  try {

    const token = localStorage.getItem("token")

    if (!token) {
      alert("Você precisa estar logado.")
      return
    }

    let response

    if (selectedDish) {
      response = await fetch(
        `http://localhost:5000/pratos/${selectedDish.id}`,
        {
          method: "PUT",
          headers: {
            Authorization: `Bearer ${token}`
          },
          body: formData
        }
      )
    } else {
      response = await fetch(
        "http://localhost:5000/pratos",
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`
          },
          body: formData
        }
      )
    }

    // 🔎 Verificação real da resposta
    if (!response.ok) {
      const errorText = await response.text()
      console.error("Erro do servidor:", errorText)
      alert("Erro ao salvar prato.")
      return
    }

    // 🔁 Recarrega lista
    const res = await fetch("http://localhost:5000/pratos")
    const data = await res.json()
    setDishes(data)

    setIsModalOpen(false)
    setSelectedDish(null)

  } catch (error) {
    console.error("Erro geral:", error)
    alert("Erro de conexão com o servidor.")
  }
}
  useEffect(() => {
  fetch("http://localhost:5000/pratos")
    .then(res => res.json())
    .then(data => {
      console.log("PRATOS:", data)
      setDishes(data)
    })
  }, [])

  return (
    <div className="min-h-screen bg-gray-100 p-8">

      <div className="max-w-6xl mx-auto">

        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold">
            Painel Administrativo
          </h1>

          <button
            onClick={() => {
              setSelectedDish(null)
              setIsModalOpen(true)
            }}
            className="bg-green-600 text-white px-6 py-3 rounded-xl shadow hover:bg-green-700 transition"
          >
            + Adicionar Prato
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {dishes.map(dish => (
            <DishCard
              key={dish.id}
              dish={dish}
              onEdit={(dish) => {
                setSelectedDish(dish)
                setIsModalOpen(true)
              }}
              onDelete={handleDelete}
            />
          ))}
        </div>

      </div>

      <DishModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSave}
        selectedDish={selectedDish}
      />
    </div>
  )
}

export default Admin