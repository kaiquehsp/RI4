const sistema = require('modulo');


let usuarioA = new sistema.Cliente('Pedro Albuquerque', '75612398745', new sistema.Endereco('BA', 'Salvador', 'Rua do Sol', '120'));
let usuarioB = new sistema.Cliente('Carolina Souza', '09182736455', new sistema.Endereco('RS', 'Porto Alegre', 'Rua das Laranjeiras', '55'));
let usuarioC = new sistema.Cliente('Fernando Rocha', '45298163724', new sistema.Endereco('PE', 'Recife', 'Av Boa Viagem', '2300'));
let usuarioD = new sistema.Cliente('Beatriz Gomes', '01928374650', new sistema.Endereco('CE', 'Fortaleza', 'Rua das Palmeiras', '89'));
let usuarioE = new sistema.Cliente('Luiz Henrique', '83746591023', new sistema.Endereco('PR', 'Curitiba', 'Av Sete de Setembro', '430'));


usuarioA.telefones.add(new sistema.Telefone('71', '988776655'));
usuarioA.telefones.add(new sistema.Telefone('71', '987112233'));

usuarioB.telefones.add(new sistema.Telefone('51', '996644332'));
usuarioB.telefones.add(new sistema.Telefone('51', '994433221'));

usuarioC.telefones.add(new sistema.Telefone('81', '97777-5555'));
usuarioC.telefones.add(new sistema.Telefone('81', '96666-3333'));

usuarioD.telefones.add(new sistema.Telefone('85', '98888-2222'));
usuarioD.telefones.add(new sistema.Telefone('85', '98765-9999'));

usuarioE.telefones.add(new sistema.Telefone('41', '94444-1111'));
usuarioE.telefones.add(new sistema.Telefone('41', '95555-2222'));


let enderecoCompanhia = new sistema.Endereco('RJ', 'Rio de Janeiro', 'Rua das Américas', '4500');
let companhia = new sistema.Empresa('TechVision S/A', 'TechVision', '9876543210001', enderecoCompanhia);


companhia.telefones.add(new sistema.Telefone('21', '999991111'));
companhia.telefones.add(new sistema.Telefone('21', '988882222'));


companhia.clientes.add(usuarioA);
companhia.clientes.add(usuarioB);
companhia.clientes.add(usuarioC);
companhia.clientes.add(usuarioD);
companhia.clientes.add(usuarioE);


console.log('\n' + companhia.descricao());
