const { ethers } = require("ethers");

const HOODI_RPC_URL = "https://560048.rpc.thirdweb.com";
const provider = new ethers.JsonRpcProvider(HOODI_RPC_URL);
const PRIVATE_KEY = "SUA_CHAVE_PRIVADA_AQUI"; 
const wallet = new ethers.Wallet(PRIVATE_KEY, provider);

const CONTRACT_ADDRESS = "0xSEU_NOVO_ENDERECO_AQUI"; // Endereço do ProntuarioGeral.sol

const ABI = [
    "function adicionar(uint256 _moduloId, string _nome, string _historico) public",
    "function atualizar(uint256 _id, string _novoNome, string _novoHistorico) public",
    "function remover(uint256 _id) public",
    "function consultar(uint256 _id) public view returns (uint256, string, string)",
    "function listarPorModulo(uint256 _moduloId) public view returns (tuple(uint256 id, uint256 moduloId, string nome, string historico, bool existe)[])"
];

const contrato = new ethers.Contract(CONTRACT_ADDRESS, ABI, wallet);

async function adicionarPaciente(contrato, moduloId, nome, historico) {
    console.log(`Adicionando paciente: ${nome}...`);
    const tx = await contrato.adicionar(moduloId, nome, historico);
    await tx.wait();
    console.log(`Paciente adicionado! Hash da transação: ${tx.hash}`);
}

async function atualizarPaciente(contrato, id, novoNome, novoHistorico) {
    console.log("Atualizando prontuário...");
    const tx = await contrato.atualizar(id, novoNome, novoHistorico);
    await tx.wait();
    console.log(`Prontuário atualizado! Hash da transação: ${tx.hash}`);
}

async function removerPaciente(contrato, id) {
    console.log("Removendo paciente...");
    const tx = await contrato.remover(id);
    await tx.wait();
    console.log(`Paciente removido! Hash da transação: ${tx.hash}`);
}

async function main() {
    const idPaciente = 1;
    
    // Exemplo: Usando o módulo de Recepção
    const idModuloRecepcao = 0; // Índice 0 para Recepção
    
    // Montando os dados utilizando o formato exigido pelo módulo 0 (Recepção)
    const dadosRecepcao = JSON.stringify({
        dataRegistro: "2026-05-21",
        motivo: "Dores de cabeça constantes e febre leve.",
        pressao: "120/80",
        peso: "72"
    });
    const dadosAtualizados = JSON.stringify({
        dataRegistro: "2026-05-21",
        motivo: "Dores de cabeça constantes e febre alta (Piora).",
        pressao: "135/85",
        peso: "71"
    });

    try {
        await adicionarPaciente(contrato, idModuloRecepcao, "João da Silva", dadosRecepcao);
        await atualizarPaciente(contrato, idPaciente, "João da Silva", dadosAtualizados);
        await removerPaciente(contrato, idPaciente);
    } catch (error) {
        console.error("Erro durante a execução:", error);
    }
}
