import { QRCodeSVG } from 'qrcode.react'

function QRCodePage() {
  const url = "http://192.168.1.12:5173/"

  return (
    <div className="flex flex-col items-center gap-4">
      <h2 className="text-xl font-bold">QR Code do Cardápio</h2>

      <QRCodeSVG 
        value={url}
        size={200}
      />
      <p className="text-gray-600">Escaneie o QR Code para acessar o cardápio digital.</p>
    </div>
  )
}

export default QRCodePage