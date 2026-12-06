# STL Quest: visualizador de STL para o Meta Quest 3

App que abre arquivos `.stl` e permite ver e manipular as peças em VR ou em realidade mista.
O GitHub hospeda o site e gera o APK automaticamente. Você só sobe os arquivos e instala o APK no Quest.

## 1. Subir para o GitHub (uma vez)

1. Crie uma conta em github.com, se ainda não tiver.
2. Crie um repositório **público** chamado exatamente `SEU-USUARIO.github.io`.
   Troque SEU-USUARIO pelo seu nome de usuário, em minúsculas.
   Esse nome é necessário para o app abrir sem barra de endereço.
3. Em **Settings → Pages → Build and deployment → Source**, escolha **GitHub Actions**.
4. Envie todo o conteúdo desta pasta, incluindo a pasta oculta `.github`.
   - Pelo navegador: **Add file → Upload files** e arraste os arquivos.
     Se a pasta `.github` não for enviada, crie o arquivo `.github/workflows/build.yml` manualmente
     (**Add file → Create new file**) e cole o conteúdo.
   - Ou pelo terminal: `git init && git add . && git commit -m "STL Quest" && git branch -M main && git remote add origin https://github.com/SEU-USUARIO/SEU-USUARIO.github.io.git && git push -u origin main`
5. Abra a aba **Actions** e espere o fluxo "Publicar site e gerar APK" terminar (uns 5 a 8 minutos).

No final você terá:
- o site em `https://SEU-USUARIO.github.io/`, que já funciona direto no navegador do Quest;
- o arquivo **STL-Quest.apk** na página **Releases** do repositório.

## 2. Instalar o APK no Quest 3 (sideload)

1. Ative o **Modo de desenvolvedor**: no app Meta Horizon do celular, vá em
   Dispositivos → seu Quest → Configurações do headset → Modo de desenvolvedor.
   Isso pode pedir que você crie uma "organização" gratuita em developers.meta.com.
2. Ligue o Quest no computador com o cabo USB-C e aceite "Permitir depuração USB" dentro do headset.
3. Instale de um destes jeitos:
   - **Meta Quest Developer Hub** (Windows/Mac): arraste o `STL-Quest.apk` para a tela do dispositivo.
   - **SideQuest**: botão "Install APK file from folder".
   - **adb**: `adb install -r STL-Quest.apk`
4. No Quest, abra a Biblioteca de apps → filtro **Fontes desconhecidas** → **STL Quest**.

## 3. Usar

1. Copie seus STL para o Quest. Pode baixar do Google Drive ou do e-mail no próprio headset,
   ou arrastar para a pasta Download pelo cabo.
2. No app: **Abrir arquivos STL** → escolha os arquivos → **Entrar em VR** ou **Realidade mista**.
3. Controles:
   - gatilho ou grip: pegar e mover;
   - duas mãos na mesma peça: mudar o tamanho;
   - analógico: girar e mudar a escala;
   - A/X: resetar a peça;
   - B/Y: wireframe;
   - com as mãos livres: pinça para pegar.

## Atualizar o app

Edite `site/index.html` e envie de novo. O fluxo publica o site e gera um APK novo.
Como o APK só abre o site, a maioria das mudanças aparece sem reinstalar o APK.

## Observações

- A chave de assinatura (`keystore/android.keystore`) é criada e salva no repositório na primeira execução.
  Para um app pessoal isso basta. Para publicar na loja da Meta, mova a chave para os *Secrets* do GitHub.
- O app abre em janela (modo 2D) e entra em VR pelo botão. Se em alguma versão do sistema o botão
  ficar desativado dentro do app instalado, use o mesmo endereço no navegador do Quest, que funciona igual.
