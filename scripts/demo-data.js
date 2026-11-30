export const organization = 'Patas Amigas';
export const requestDate = '29/11/2026';

export const dogs = {
  mel: {
    name: 'Mel', sex: 'Fêmea', age: '2 anos', size: 'Médio', weight: '12 kg',
    coat: 'Caramelo', temperament: 'Dócil e sociável', city: 'Russas', state: 'CE',
    story: 'Mel foi resgatada e está à procura de um lar. Gosta de companhia e de passeios tranquilos.',
  },
  thor: {
    name: 'Thor', sex: 'Macho', age: '3 anos', size: 'Grande', weight: '24 kg',
    coat: 'Preto e caramelo', temperament: 'Brincalhão e atento', city: 'Fortaleza', state: 'CE',
    story: 'Thor adora brincar ao ar livre e aprende rápido quando tem companhia.',
  },
  luna: {
    name: 'Luna', sex: 'Fêmea', age: '1 ano', size: 'Pequeno', weight: '8 kg',
    coat: 'Caramelo e branco', temperament: 'Carinhosa e adaptável', city: 'Mossoró', state: 'RN',
    story: 'Luna gosta de explorar o quintal e descansar perto de quem cuida dela.',
  },
};

export const requests = {
  mel: {name: 'Joana Silva', status: 'Recebida'},
  thor: {name: 'Pedro Lima', status: 'Em análise'},
  luna: {name: 'Ana Costa', status: 'Encerrada'},
};

export const requestStatuses = ['Recebida', 'Em análise', 'Aprovada', 'Encerrada'];
export const animalStatuses = ['Disponível', 'Em acolhimento', 'Adotado', 'Arquivado'];

export const personalFields = ['Nome completo', 'E-mail:email', 'Telefone:tel', 'Idade:number'];
export const addressFields = ['CEP', 'Cidade', 'Estado (UF)', 'Bairro', 'Rua / logradouro', 'Número', 'Complemento (opcional)'];
export const passwordFields = ['Senha:password', 'Confirmar senha:password'];

export function animalLocation(dog) {
  return `${dog.city}, ${dog.state}`;
}

export function animalFacts(dog) {
  return [
    ['Sexo', dog.sex], ['Idade', dog.age], ['Porte', dog.size], ['Peso', dog.weight],
    ['Raça', 'Sem raça definida'], ['No abrigo desde', '12/05/2026'],
    ['Castração', 'Sim'], ['Vacinação', 'Em dia'], ['Testes de saúde', 'Negativo'],
    ['Temperamento', dog.temperament],
  ];
}
