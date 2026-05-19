const { ethers } = require("ethers");

const HOODI_RPC_URL = "https://560048.rpc.thirdweb.com";
const provider = new ethers.JsonRpcProvider(HOODI_RPC_URL);
const PRIVATE_KEY = "SUA_CHAVE_PRIVADA_AQUI"; 
const wallet = new ethers.Wallet(PRIVATE_KEY, provider);

const CONTRACT_ADDRESS = "0xfF11281819CCDf7F88649fEa9231769d2c072d36";

const ABI = [
    "function adicionar(string _nome, string _historico) public",
    "function atualizar(uint256 _id, string _novoNome, string _novoHistorico) public",
    "function remover(uint256 _id) public",
    "function consultar(uint256 _id) public view returns (string, string)",
    "function listarTodos() public view returns (tuple(uint256 id, string nome, string historico, bool existe)[])"
];

const contrato = new ethers.Contract(CONTRACT_ADDRESS, ABI, wallet);

async function adicionarPaciente(nome, historico) {
    console.log(`Adicionando paciente: ${nome}...`);
    const tx = await contrato.adicionar(nome, historico);
    await tx.wait();
    console.log(`Paciente adicionado! Hash da transação: ${tx.hash}`);
}

async function atualizarPaciente(id, novoNome, novoHistorico) {
    console.log("Atualizando prontuário...");
    const tx = await contrato.atualizar(id, novoNome, novoHistorico);
    await tx.wait();
    console.log(`Prontuário atualizado! Hash da transação: ${tx.hash}`);
}

async function removerPaciente(id) {
    console.log("Removendo paciente...");
    const tx = await contrato.remover(id);
    await tx.wait();
    console.log(`Paciente removido! Hash da transação: ${tx.hash}`);
}

async function main() {
    const idPaciente = 1;
    
    try {
        await adicionarPaciente("João da Silva", "Alergia a dipirona.");
        await atualizarPaciente(idPaciente, "João da Silva", "Alergia a dipirona. Hipertensão leve.");
        await removerPaciente(idPaciente);
    } catch (error) {
        console.error("Erro durante a execução:", error);
    }
}
