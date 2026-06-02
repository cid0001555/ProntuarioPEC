// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract ProntuarioGeral {
    struct Prontuario {
        uint id;
        uint moduloId;
        string nome;
        string historico;
        bool existe;
    }

    uint public proximoId;
    mapping(uint => Prontuario) public prontuarios;
    mapping(uint => uint[]) public pacientesPorModulo;
    address public admin;

    modifier apenasAdmin() {
        require(msg.sender == admin, "Apenas o admin pode realizar esta acao.");
        _;
    }

    constructor() {
        admin = msg.sender;
        proximoId = 1;
    }

    function adicionar(uint _moduloId, string memory _nome, string memory _historico) public apenasAdmin {
        prontuarios[proximoId] = Prontuario(proximoId, _moduloId, _nome, _historico, true);
        pacientesPorModulo[_moduloId].push(proximoId);
        proximoId++;
    }

    function atualizar(uint _id, string memory _novoNome, string memory _novoHistorico) public apenasAdmin {
        require(prontuarios[_id].existe, "Prontuario nao encontrado.");
        prontuarios[_id].nome = _novoNome;
        prontuarios[_id].historico = _novoHistorico;
    }

    function remover(uint _id) public apenasAdmin {
        require(prontuarios[_id].existe, "Prontuario nao encontrado.");
        prontuarios[_id].existe = false;
    }

    function consultar(uint _id) public view returns (uint, string memory, string memory) {
        require(prontuarios[_id].existe, "Prontuario nao encontrado.");
        return (prontuarios[_id].moduloId, prontuarios[_id].nome, prontuarios[_id].historico);
    }

    function listarPorModulo(uint _moduloId) public view returns (Prontuario[] memory) {
        uint[] memory ids = pacientesPorModulo[_moduloId];
        uint ativos = 0;
        for (uint i = 0; i < ids.length; i++) {
            if (prontuarios[ids[i]].existe) ativos++;
        }

        Prontuario[] memory lista = new Prontuario[](ativos);
        uint index = 0;
        for (uint i = 0; i < ids.length; i++) {
            uint pId = ids[i];
            if (prontuarios[pId].existe) {
                lista[index] = prontuarios[pId];
                index++;
            }
        }
        return lista;
    }
}