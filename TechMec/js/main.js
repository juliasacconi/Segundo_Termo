document.addEventListener('DOMContentLoaded', () => {
  const menuBtn = document.getElementById('menuBtn');
  const navLinks = document.getElementById('navLinks');

  if (menuBtn && navLinks) {
    menuBtn.addEventListener('click', () => {
      navLinks.classList.toggle('open');
    });
  }

  const form = document.getElementById('formAgendamento');
  const feedback = document.getElementById('formFeedback');

  if (form && feedback) {
    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      feedback.style.color = '#1E56D9';
      feedback.textContent = 'Enviando solicitação...';

      const formData = new FormData(form);
      const endpoint =
        window.location.port === '3000'
          ? '/api/agendar'
          : 'http://localhost:3000/api/agendar';

      try {
        const response = await fetch(endpoint, {
          method: 'POST',
          body: formData
        });

        const result = await response.json();

        if (response.ok && result.sucesso) {
          feedback.style.color = '#15803D';
          feedback.textContent = result.mensagem;
          form.reset();
        } else {
          feedback.style.color = '#B91C1C';
          feedback.textContent = result.mensagem || 'Não foi possível concluir o agendamento.';
        }
      } catch (error) {
        feedback.style.color = '#B91C1C';
        feedback.textContent =
          'Não foi possível conectar ao servidor. Confirme se o "node server.js" está rodando no terminal.';
      }
    });
  }
});