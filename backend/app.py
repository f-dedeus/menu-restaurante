from flask import Flask, request, jsonify, send_from_directory
from flask_cors import CORS
from flask_sqlalchemy import SQLAlchemy
from werkzeug.security import generate_password_hash, check_password_hash
import os

app = Flask(__name__)
CORS(
    app,
    resources={r"/*": {"origins": "*"}},
    supports_credentials=True,
    allow_headers=["Content-Type", "Authorization"]
)

# Configuração do banco
app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///db.sqlite3'
app.config['UPLOAD_FOLDER'] = 'images'
db = SQLAlchemy(app)

# Configuração do JWT
from flask_jwt_extended import (
    JWTManager,
    create_access_token,
    jwt_required,
    get_jwt_identity
)

app.config["JWT_SECRET_KEY"] = "super-secret-key"
jwt = JWTManager(app)

class Admin(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    username = db.Column(db.String(50), unique=True, nullable=False)
    password = db.Column(db.String(100), nullable=False)

# Modelo de prato
class Prato(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    nome = db.Column(db.String(100), nullable=False)
    descricao = db.Column(db.String(200), nullable=True)
    preco = db.Column(db.Float, nullable=False)
    imagem = db.Column(db.String(100), nullable=True)

# Criar o banco
with app.app_context():
    db.create_all()

    if not Admin.query.filter_by(username="admin").first():
        admin = Admin(
            username="admin",
            password=generate_password_hash("1234")
        )
        db.session.add(admin)
        db.session.commit()

@app.route('/login', methods=['POST'])
def login():
    data = request.json
    admin = Admin.query.filter_by(username=data['username']).first()

    if admin and check_password_hash(admin.password, data['password']):
        access_token = create_access_token(identity=admin.username)
        return jsonify(access_token=access_token)

    return jsonify({"msg": "Credenciais inválidas"}), 401

# Listar todos os pratos
@app.route('/pratos', methods=['GET'])
def get_pratos():
    pratos = Prato.query.all()
    return jsonify([
        {
            'id': p.id,
            'nome': p.nome,
            'descricao': p.descricao,
            'preco': p.preco,
            'imagem': p.imagem
        } for p in pratos
    ])

# Adicionar prato
@app.route('/pratos', methods=['POST'])
@jwt_required()
def create_prato():

    nome = request.form.get("nome")
    descricao = request.form.get("descricao")
    preco = request.form.get("preco")
    imagem = request.files.get("imagem")

    filename = None

    if imagem:
        filename = imagem.filename
        imagem.save(os.path.join("images", filename))

    novo_prato = Prato(
        nome=nome,
        descricao=descricao,
        preco=float(preco) if preco else 0.0,
        imagem=filename
    )

    db.session.add(novo_prato)
    db.session.commit()

    return jsonify({"message": "Prato criado"})

# Editar prato
@app.route('/pratos/<int:id>', methods=['PUT'])
@jwt_required()
def update_prato(id):
    prato = Prato.query.get_or_404(id)
    prato.nome = request.form.get("nome", prato.nome)
    prato.descricao = request.form.get("descricao", prato.descricao)
    prato.preco = float(request.form.get("preco", prato.preco))

    image = request.files.get("imagem")

    if image:
        filepath = os.path.join(app.config['UPLOAD_FOLDER'], image.filename)
        image.save(filepath)
        prato.imagem = image.filename

    db.session.commit()

    return jsonify({"message": "Prato atualizado"})

# Deletar prato
@app.route('/pratos/<int:id>', methods=['DELETE'])
@jwt_required()
def delete_prato(id):
    prato = Prato.query.get_or_404(id)
    db.session.delete(prato)
    db.session.commit()
    return jsonify({'message': 'Prato deletado com sucesso!'})

# Servir imagens
@app.route('/images/<filename>')
def uploaded_file(filename):
    return send_from_directory(app.config['UPLOAD_FOLDER'], filename)

# Iniciar app
if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000, debug=True)
