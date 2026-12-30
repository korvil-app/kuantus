// K-ONECTOR:motor:k-uantus — carrega o motor aberto da dona sob demanda (pesos no aparelho)
export const MOTOR={"ia": "K-UANTUS", "key": "k-uantus", "motor": "RxJS", "licenca": "Apache-2.0", "fonte": "ReactiveX/rxjs", "uso": "fluxo/sangue: streams e combinacoes", "repo_dona": "kuantus", "regra": "arquivo do motor SO na dona; outras IAs so comando/link K-ONECTOR, sem duplicar arquivo inteiro", "pesos": "pesos grandes baixam uma vez no aparelho dele, nao pesam no repo"};
export async function carregarMotor(){return MOTOR}
