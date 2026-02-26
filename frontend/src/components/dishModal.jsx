import { useState, useEffect } from "react"

function DishModal({ isOpen, onClose, onSave, selectedDish }) {

    const [form, setForm] = useState({
        nome: "",
        descricao: "",
        preco: ""
    })

  const [imageFile, setImageFile] = useState(null)

  useEffect(() => {
    Promise.resolve().then(() => {
      if (selectedDish) {
        setForm({
          nome: selectedDish.nome || "",
          descricao: selectedDish.descricao || "",
          preco: selectedDish.preco || ""
        })
      } else {
        setForm({
          nome: "",
          descricao: "",
          preco: ""
        })
      }
    })
  }, [selectedDish])

  if (!isOpen) return null

  const handleSubmit = () => {
    const formData = new FormData()

    formData.append("nome", form.nome)
    formData.append("descricao", form.descricao)
    formData.append("preco", form.preco)

    if (imageFile) {
      formData.append("imagem", imageFile)
    }

    onSave(formData)
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex justify-center items-center">

      <div className="bg-white rounded-2xl p-6 w-full max-w-md">

        <h2 className="text-2xl font-bold mb-4">
          {selectedDish ? "Editar Prato" : "Novo Prato"}
        </h2>

        <input
          type="text"
          placeholder="Nome"
          value={form.nome}
          onChange={e => setForm({ ...form, nome: e.target.value })}
          className="w-full mb-3 p-2 border rounded"
        />

        <textarea
          placeholder="Descrição"
          value={form.descricao}
          onChange={e => setForm({ ...form, descricao: e.target.value })}
          className="w-full mb-3 p-2 border rounded"
        />

        <input
          type="number"
          placeholder="Preço"
          value={form.preco}
          onChange={e => setForm({ ...form, preco: e.target.value })}
          className="w-full mb-3 p-2 border rounded"
        />

        <input
          type="file"
          accept="image/*"
          onChange={e => setImageFile(e.target.files[0])}
          className="w-full mb-4"
        />

        <div className="flex justify-end gap-4">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-gray-300 rounded"
          >
            Cancelar
          </button>

          <button
            onClick={handleSubmit}
            className="px-4 py-2 bg-green-600 text-white rounded"
          >
            Salvar
          </button>
        </div>

      </div>
    </div>
  )
}

export default DishModal