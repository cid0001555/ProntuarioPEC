// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract ProntuarioMedico {
    struct Prontuario {
        uint id;
        string nome;
        string historico;
        bool existe;
    }

    uint public proximoId;
    mapping(uint => Prontuario) public prontuarios;
    uint[] public pacientesIds;
    address public admin;

    modifier apenasAdmin() {
        require(msg.sender == admin, "Apenas o admin pode realizar esta acao.");
        _;
    }

    constructor() {
        admin = msg.sender;
        proximoId = 1;
    }

    function adicionar(string memory _nome, string memory _historico) public apenasAdmin {
        prontuarios[proximoId] = Prontuario(proximoId, _nome, _historico, true);
        pacientesIds.push(proximoId);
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

    function consultar(uint _id) public view returns (string memory, string memory) {
        require(prontuarios[_id].existe, "Prontuario nao encontrado.");
        return (prontuarios[_id].nome, prontuarios[_id].historico);
    }

    function listarTodos() public view returns (Prontuario[] memory) {
        uint ativos = 0;
        for (uint i = 0; i < pacientesIds.length; i++) {
            if (prontuarios[pacientesIds[i]].existe) ativos++;
        }

        Prontuario[] memory lista = new Prontuario[](ativos);
        uint index = 0;
        for (uint i = 0; i < pacientesIds.length; i++) {
            uint pId = pacientesIds[i];
            if (prontuarios[pId].existe) {
                lista[index] = prontuarios[pId];
                index++;
            }
        }
        return lista;
    }
}