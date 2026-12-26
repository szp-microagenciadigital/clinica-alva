# Segurança da Clínica Alva

## Controles da página

A clínica é fictícia. O formulário simula uma escolha local. O JavaScript cancela
o envio e escreve a resposta com `textContent`. O seletor não tem atributo
`name`. A aplicação não solicita identificação, não grava a escolha no navegador
e não a envia a terceiros. A hospedagem pode manter registros de acesso, como IP.

A CSP em `index.html` vem logo após o charset e vale para o conteúdo seguinte.
`default-src 'none'` bloqueia recursos por padrão. Somente scripts, folhas de
estilo e imagens da mesma origem são autorizados. Scripts inline e avaliação
dinâmica de código ficam bloqueados. A política proíbe conexões de dados,
objetos, redefinição da URL base e submissões nativas de formulários, inclusive
se o JavaScript estiver desligado. Links internos por fragmento continuam ativos.

A mesma origem inclui outros caminhos no mesmo protocolo, domínio e porta.
Mantenha os arquivos dessa origem sob controle de publicação confiável.
`noindex` orienta buscadores e não restringe acesso.

## Repositório

O `.gitignore` exclui padrões de credenciais, configurações locais, logs,
backups e temporários. Use apenas valores fictícios nos modelos de ambiente.
Revise o diff antes de cada commit. Arquivos já versionados continuam rastreados.
Em caso de exposição, revogue a credencial e comunique o responsável em privado
sem reproduzir o valor.

## Limites da hospedagem

O remoto GitHub não identifica por si só a hospedagem ativa. Esta alteração
não configura cabeçalhos HTTP, certificado ou redirecionamento para HTTPS.
A CSP via meta não aplica `frame-ancestors` nem oferece modo Report-Only.
O bloqueio de frames carregados pela página não impede que terceiros a incorporem.

Na implantação, verifique HTTPS e os cabeçalhos reais da resposta. Avalie CSP
por cabeçalho com `frame-ancestors` conforme a necessidade de incorporar a demo,
X-Frame-Options, X-Content-Type-Options, Referrer-Policy e Permissions-Policy.
Considere HSTS somente após validar HTTPS. Se o provedor limitar cabeçalhos
personalizados, essas proteções dependem de configuração externa compatível.

## Verificação

Sirva a página por HTTP local. Em desktop e celular, confira a navegação,
as duas imagens, o menu e as três opções do formulário. Verifique no navegador
que a simulação não gera requisições nem violações CSP. Sem JavaScript,
a tentativa de envio nativo deve gerar uma violação esperada de `form-action`.
