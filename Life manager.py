Dinheiro = float(input("Digite a quantidade de dinheiro que você tem: "))
print(f"Você tem R${Dinheiro:.2f} em sua conta.")
Gastos = float(input("Digite a quantidade de gastos que você teve: "))
if Gastos > Dinheiro:
    print("Você gastou mais do que tem em sua conta. Por favor, revise seus gastos.")

CategoriaEssencial = float(input("Digite seus gastos essenciais do mês: "))
print(f"Você gastou R${CategoriaEssencial:.2f} na categoria {CategoriaEssencial}.")
CategoriaVariavel = float(input("Digite seus gastos variáveis do mês: "))
print(f"Você gastou R${CategoriaVariavel:.2f} na categoria {CategoriaVariavel}.")
CategoriaLazer = float(input("Digite seus gastos com lazer do mês: "))
print(f"Você gastou R${CategoriaLazer:.2f} na categoria {CategoriaLazer}.")

GastosTotais = {
    "Essencial": CategoriaEssencial,
    "Variável": CategoriaVariavel,
    "Lazer": CategoriaLazer
}
totalGastos = sum(GastosTotais.values())
if totalGastos > Dinheiro:
    print("Você gastou mais do que tem em sua conta. Por favor, revise seus gastos.")
else:
    print(f"Seus gastos totais foram de R${totalGastos:.2f}.")