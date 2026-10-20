Dinheiro = float(input("Digite a quantidade de dinheiro que você tem (Atualmente): "))
print(f"Você tem R${Dinheiro:.2f} em sua conta atualmente.")

Metas = float(input("Digite a quantidade de dinheiro que você deseja economizar (Meta): "))
if Metas > Dinheiro:
    print("Você não tem dinheiro suficiente para atingir essa meta.")
else:
    print(f)