
// GET /PACIENTES
export interface PacienteResponseModel{
    id: string;
    nome: string;
    cpf: string;
    telefone: string;
    status: boolean;
}

// POST /PACIENTES
export interface PacienteCriarRequestModel {
    nome: string;
    cpf: string;
    telefone: string;
    endereco: string;
    email: string;
    data_nascimento: string;
    observacoes: string;
}

// PUT/ PACIENTES/{ID}
export interface PacienteEditarRequestModel {
    nome: string;
    telefone: string;
    endereco: string;
    email: string;
    observacoes: string;
}

// GET /PACIENTES/{ID}
export interface PacientePesquisaResponseModel{
    nome: string;
    cpf: string;
    telefone: string;
    endereco: string;
    email: string;
    data_nascimento: string;
    observacoes: string;
    status: boolean;
}