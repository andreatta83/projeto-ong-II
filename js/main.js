/*
 * ===============================================
 * JS/MAIN.JS
 * ===============================================
 *
 * 1. Lógica do Menu Hambúrguer (Mobile)
 * 2. Lógica do Modal de Confirmação (Formulário)
 * 3. Lógica de Validação Visual do Formulário
 *
 */

// Executa quando o DOM estiver totalmente carregado
document.addEventListener('DOMContentLoaded', () => {

  // --- 1. Lógica do Menu Hambúrguer ---
  const navToggle = document.getElementById('nav-toggle');
  const navList = document.getElementById('nav-list');

  if (navToggle && navList) {
    navToggle.addEventListener('click', () => {
      // Adiciona/Remove classe 'active' no botão (para animação do 'X')
      navToggle.classList.toggle('active');
      
      // Adiciona/Remove classe 'active' na lista (para mostrar/esconder)
      navList.classList.toggle('active');
    });
  }


  // --- 2. Lógica do Modal (Formulário de Cadastro) ---
  const form = document.getElementById('cadastro-form');
  const modal = document.getElementById('confirmation-modal');
  const modalCloseButton = document.getElementById('modal-close');
  
  // Função para abrir o modal
  const openModal = () => {
    if (modal) modal.classList.add('active');
  };

  // Função para fechar o modal
  const closeModal = () => {
    if (modal) modal.classList.remove('active');
  };

  if (form && modal) {
    form.addEventListener('submit', (e) => {
      // Previne o envio real do formulário
      e.preventDefault(); 
      
      // Verifica se o formulário é válido (HTML5 validation)
      if (form.checkValidity()) {
        console.log('Formulário enviado (simulado)!');
        
        // Simula o envio e abre o modal
        openModal();
        
        // Limpa o formulário após o "envio"
        form.reset();
        
        // Remove classes de validação (caso existam)
        form.querySelectorAll('.form-control').forEach(input => {
          input.classList.remove('valid', 'invalid');
        });

      } else {
        // Se for inválido, força a exibição dos estilos de validação do CSS
        // (Adicionando classes 'invalid' onde necessário)
        validateForm(form);
      }
    });
  }

  // Fecha o modal ao clicar no 'X' ou no overlay
  if (modalCloseButton) {
    modalCloseButton.addEventListener('click', closeModal);
  }
  if (modal) {
    // Fecha se clicar no fundo (overlay)
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        closeModal();
      }
    });
  }

  // --- 3. Lógica de Validação Visual (Feedback) ---
  if (form) {
    // Seleciona todos os inputs e selects que precisam de validação
    const inputs = form.querySelectorAll('input[required], select[required]');

    // Função para checar a validade de um campo
    const checkValidity = (input) => {
      const feedbackEl = input.nextElementSibling; // Pega o .validation-feedback

      if (input.checkValidity()) {
        // Válido
        input.classList.add('valid');
        input.classList.remove('invalid');
        if (feedbackEl && feedbackEl.classList.contains('validation-feedback')) {
          feedbackEl.classList.add('valid');
          feedbackEl.classList.remove('invalid');
          feedbackEl.textContent = 'Campo preenchido corretamente!';
        }
      } else {
        // Inválido
        input.classList.add('invalid');
        input.classList.remove('valid');
        if (feedbackEl && feedbackEl.classList.contains('validation-feedback')) {
          feedbackEl.classList.add('invalid');
          feedbackEl.classList.remove('valid');
          feedbackEl.textContent = input.validationMessage; // Mensagem de erro do browser
        }
      }
    };
    
    // Valida todos os campos (usado no submit)
    const validateForm = (form) => {
      form.querySelectorAll('input[required], select[required]').forEach(checkValidity);
    };

    // Adiciona listener 'input' para validação em tempo real
    inputs.forEach(input => {
      input.addEventListener('input', () => {
        checkValidity(input);
      });
    });
  }

});
