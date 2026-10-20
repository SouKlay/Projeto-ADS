qtdValores = int(
    input("Digite a quantidade de numeros que deseja calcular a média: "))
soma = 0
contador = 0
continuar = "S"
while contador < qtdValores and continuar == "S":
    numero = float(input("Digite um número: "))
    soma += numero
    contador += 1
    media = soma / contador
    print(f"A média atual é: {media:.2f}")
    maior = numero if contador == 1 else max(maior, numero)
    menor = numero if contador == 1 else min(menor, numero)
    print(f"O maior valor até agora é: {maior:.2f}")
    print(f"O menor valor até agora é: {menor:.2f}")
    if contador < qtdValores:
        continuar = input("Deseja continuar? (S/N): ").upper()
