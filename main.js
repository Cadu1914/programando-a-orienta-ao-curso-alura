import {Cliente} from './cliente.js'
import {ContaCorrente, contaCorrente} from './contaCorrente.js'


const cliente1 = new Cliente("Cadu", 270587230580);

const cliente2 = new Cliente("Eduarda", 2917623967409);


const contaCorrenteCadu = new ContaCorrente(cliente1, 1001);
contaCorrenteCadu.depositar(500);

const contaCorrenteDuda = new ContaCorrente(cliente2, 1080);

contaCorrenteCadu.transferir(200, contaCorrenteDuda)

console.log(contaCorrenteCadu.saldo);