import os
import subprocess
import sys

def run_command(command):
    """Executa um comando no terminal e mostra o resultado."""
    print(f"\n> Executando: {command}")
    process = subprocess.run(command, shell=True, text=True)
    if process.returncode != 0:
        print(f"Erro ao executar: {command}")
        return False
    return True

def main():
    print("=== INICIANDO DEPLOY AUTOMÁTICO PARA HEROKU ===")

    # 1. Iniciar o Git se não existir
    if not os.path.exists(".git"):
        run_command("git init")
    
    # 2. Instalar CORS (necessário para o ESP32)
    print("\nInstalando dependências...")
    run_command("npm install cors")

    # 3. Preparar arquivos no Git
    run_command("git add .")
    run_command('git commit -m "Deploy via script python"')

    # 4. Login no Heroku
    print("\n--- ATENÇÃO: Uma janela do navegador vai abrir para você fazer Log In ---")
    if not run_command("heroku login"):
        print("Erro: Você precisa ter o Heroku CLI instalado.")
        sys.exit(1)

    # 5. Criar o App (Nome gerado automaticamente pelo Heroku ou você pode definir)
    # Se quiser um nome fixo, mude para: "heroku create seu-nome-aqui"
    run_command("heroku create")

    # 6. Deploy final
    print("\nEnviando arquivos para o Heroku... (Isso pode demorar um pouco)")
    # Tenta enviar para master, se falhar tenta main
    if not run_command("git push heroku master"):
        print("Tentando branch main...")
        run_command("git push heroku main")

    print("\n=== PROCESSO CONCLUÍDO! ===")
    print("DICA: Procure acima o link 'https://...' que o Heroku gerou.")
    print("Copie esse link e cole no seu código do ESP32.")

if __name__ == "__main__":
    main()