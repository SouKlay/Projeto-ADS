nome = input("Digite o nome do aluno: ")
idade = int(input("Digite a sua Idade: "))
turma = input("Digite a turma do aluno: ")

Nota1 = float(input("Digite a nota da primeira avaliação: "))
Nota2 = float(input("Digite a nota da segunda avaliação: "))
Nota3 = float(input("Digite a nota da terceira avaliação: "))
Nota4 = float(input("Digite a nota da quarta avaliação: "))
frequencia = float(input("Digite a frequência do aluno (em %): "))

media = float(Nota1 + Nota2 + Nota3 + Nota4) / 4

if nome == "":
    print("O nome do aluno não pode estar vazio.")

if frequencia < 0 or frequencia > 100:
    print("Frequência inválida. A frequência deve estar entre 0 e 100%.")

if turma == "":
    print("A turma do aluno não pode estar vazia.")

if idade < 0:
    print("Idade inválida. A idade não pode ser negativa.")

if frequencia >= 75:
    if media >= 7:
        print("Status: Aprovado")
    elif media >= 5:
        print("Status: Recuperação")
    else:
        print("Status: Reprovado")
else:
    print("Status: Reprovado por falta de frequência")
if Nota1 < 0 or Nota1 > 10:
    print("Nota inválida. A nota deve estar entre 0 e 10.")
if Nota2 < 0 or Nota2 > 10:
    print("Nota inválida. A nota deve estar entre 0 e 10.")
if Nota3 < 0 or Nota3 > 10:
    print("Nota inválida. A nota deve estar entre 0 e 10.")
if Nota4 < 0 or Nota4 > 10:
    print("Nota inválida. A nota deve estar entre 0 e 10.")
if media < 0 or media > 10:
    print("Média inválida. A média deve estar entre 0 e 10.")


print(f"""Nome: {nome}
Idade: {idade}
Turma: {turma}
Média: {media}
Frequência: {frequencia}%""")
