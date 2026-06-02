const { ethers } = require("ethers");

const HOODI_RPC_URL = "https://560048.rpc.thirdweb.com";
const ABI = [
    "function adicionar(uint256 _moduloId, string _nome, string _historico) public",
    "function atualizar(uint256 _id, string _novoNome, string _novoHistorico) public",
    "function remover(uint256 _id) public",
    "function consultar(uint256 _id) public view returns (uint256, string, string)",
    "function listarPorModulo(uint256 _moduloId) public view returns (tuple(uint256 id, uint256 moduloId, string nome, string historico, bool existe)[])"
];

module.exports = async function handler(req, res) {
    const PRIVATE_KEY = process.env.PRIVATE_KEY;
    const CONTRACT_ADDRESS = process.env.CONTRACT_ADDRESS; // Agora usa o mesmo endereço global

    if (!PRIVATE_KEY || !CONTRACT_ADDRESS) {
        return res.status(500).json({ error: "Chave privada ou endereço do contrato ausentes." });
    }

    const provider = new ethers.JsonRpcProvider(HOODI_RPC_URL);
    const wallet = new ethers.Wallet(PRIVATE_KEY, provider);
    const contrato = new ethers.Contract(CONTRACT_ADDRESS, ABI, wallet);

    try {
        if (req.method === 'POST') {
            const { moduloId, nome, historico } = req.body;
            const tx = await contrato.adicionar(moduloId, nome, historico);
            await tx.wait();
            return res.status(200).json({ message: "Paciente adicionado com sucesso!", txHash: tx.hash });
            
        } else if (req.method === 'PUT') {
            const { id, novoNome, novoHistorico } = req.body;
            const tx = await contrato.atualizar(id, novoNome, novoHistorico);
            await tx.wait();
            return res.status(200).json({ message: "Prontuário atualizado!", txHash: tx.hash });
            
        } else if (req.method === 'DELETE') {
            const { id } = req.body;
            const tx = await contrato.remover(id);
            await tx.wait();
            return res.status(200).json({ message: "Paciente removido!", txHash: tx.hash });
            
        } else if (req.method === 'GET') {
            const id = req.query.id;
            const dados = await contrato.consultar(id);
            return res.status(200).json({ moduloId: dados[0].toString(), nome: dados[1], historico: dados[2] });
            
        } else {
            res.setHeader('Allow', ['POST', 'PUT', 'DELETE', 'GET']);
            return res.status(405).end(`Método ${req.method} não permitido`);
        }
    } catch (error) {
        console.error("Erro na transação:", error);
        return res.status(500).json({ error: "Falha na requisição", detalhes: error.reason || error.message });
    }
}