# Recanto dos Machados

Site da Pousada Recanto dos Machados, pé na areia em Saudades (SC), com reservas diretas, chatbot e painel de administração.

- **Site publicado:** https://recantodosmachados.vercel.app
- **Reservas por WhatsApp:** (48) 99695-8608 · Instagram [@recantodosmachados](https://www.instagram.com/recantodosmachados/)
- **Booking.com:** https://www.booking.com/hotel/br/recanto-dos-machados.html (nota 9,4)

## Páginas

| Arquivo | O que é |
|---|---|
| `index.html` | Página principal: suítes, estrutura, galeria, Instagram, avaliações, eventos, mapa e contato |
| `reservar.html` | Reserva online (datas, pessoas, idades das crianças, valor na hora) e pedido de orçamento de eventos |
| `admin.html` | Painel: visão do dia, calendário, reservas, eventos, sincronização com o Booking e ajustes |
| `chat.js` | Chatbot com respostas prontas; manda para a reserva online ou para o WhatsApp no fechamento |
| `data.js` | Camada de dados: lê e grava no banco, calcula preços e disponibilidade, lê e gera calendários iCal |
| `config.js` | Endereço do banco (Supabase) e chave publicável |
| `img/` | Fotos (Instagram e anúncio do Booking, uso autorizado) |

Não há etapa de build: são arquivos estáticos (HTML, CSS e JS puros).

## Banco de dados (Supabase)

Projeto Supabase **"Recanto dos Machados"** (`yxihmbeyaxnwexusdtou`). A chave em `config.js` é a publicável: o acesso aos dados é controlado pelas regras de segurança (RLS) do banco.

- **Tabelas:** `rooms`, `bookings`, `blocks`, `events`, `channels`, `settings`, `notifs`, `admins`
- **Funções chamadas pelo site:** `create_booking`, `create_event_request`, `public_availability`
- **Funções do painel:** `get_whatsapp`, `set_whatsapp`, `notify_test`
- **Edge Functions:** `ical` (calendário do site para o Booking ler) e `ical-sync` (lê os calendários do Booking; roda sozinha a cada 15 minutos e pelo botão "Sincronizar agora")

Sem conexão com o banco, o site não aceita reservas e orienta o hóspede a chamar no WhatsApp.

## Painel (`admin.html`)

Login com e-mail e senha de um usuário cadastrado na tabela `admins`. Novos administradores são convidados pelo Supabase (Authentication → Users → Invite) e criam a senha pelo link do convite.

### Avisos no WhatsApp (CallMeBot)

1. No WhatsApp que vai receber os avisos, adicione o contato do CallMeBot e envie a mensagem de ativação indicada em https://www.callmebot.com/blog/free-api-whatsapp-messages/
2. Guarde a chave (apikey) que o CallMeBot responde.
3. No painel, **Ajustes → Avisos no WhatsApp**: informe o número com DDI e a chave, salve e use **Enviar teste**.

A chave fica guardada no banco e não aparece no site.

### Sincronização com o Booking (iCal)

A pousada vende só pelo site, pelo WhatsApp e pelo Booking. Os dois calendários precisam estar ligados nos dois sentidos:

1. **Booking → site:** Extranet do Booking → Tarifas e disponibilidade → Sincronizar calendários → em cada acomodação, *Exportar calendário* e copiar o link `.ics`. Colar no painel em **Canais → Link iCal** da acomodação correspondente e clicar em **Sincronizar agora**.
2. **Site → Booking:** no painel, **Canais → Calendário do site para o Booking**, copiar o link de cada acomodação (`…/functions/v1/ical?room=<id>`) e, na mesma tela da Extranet, *Importar calendário* na acomodação correspondente.

## Publicação

O deploy é automático na Vercel a cada push na branch `main`. Fluxo de atualização:

```bash
git pull
# editar os arquivos
git add -A && git commit -m "descrição da mudança"
git push
```
