// src/components/FormularioCliente.jsx - MODERNIZADO COM MÁSCARA
import { useState } from 'react';

function FormularioCliente({ aoSalvar, aoFechar }) {
  // Estados para guardar os dados do formulário
  const [nome, setNome] = useState('');
  const [telefone, setTelefone] = useState('');
  const [observacoes, setObservacoes] = useState('');
  const [loading, setLoading] = useState(false);

  // Função para formatar telefone
  const formatarTelefone = (valor) => {
    // Remove tudo que não é número
    const apenasNumeros = valor.replace(/\D/g, '');
    
    // Aplica a máscara baseada no tamanho
    if (apenasNumeros.length <= 10) {
      // Formato: (XX) XXXXX-XXXX para 10 dígitos
      return apenasNumeros
        .replace(/(\d{2})(\d)/, '($1) $2')
        .replace(/(\d{4})(\d)/, '$1-$2')
        .replace(/(-\d{4})\d+?$/, '$1');
    } else {
      // Formato: (XX) XXXXXX-XXXX para 11 dígitos (com 9)
      return apenasNumeros
        .replace(/(\d{2})(\d)/, '($1) $2')
        .replace(/(\d{5})(\d)/, '$1-$2')
        .replace(/(-\d{4})\d+?$/, '$1');
    }
  };

  // Função para lidar com mudança no telefone
  const handleTelefoneChange = (e) => {
    const valorFormatado = formatarTelefone(e.target.value);
    setTelefone(valorFormatado);
  };

  // Função chamada quando o formulário é enviado
  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);

    const novoCliente = {
      nome_completo: nome.trim(),
      telefone: telefone.trim(),
      observacoes: observacoes.trim(),
    };

    try {
      const response = await fetch('http://localhost:3000/clientes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(novoCliente),
      });

      if (!response.ok) {
        throw new Error('Falha ao cadastrar cliente');
      }

      const data = await response.json();
      console.log('Cliente cadastrado:', data);
      
      // Limpa o formulário
      setNome('');
      setTelefone('');
      setObservacoes('');
      
      aoSalvar(); // Avisa o componente pai que salvou com sucesso
      aoFechar(); // Fecha o formulário
    } catch (error) {
      console.error('Erro ao cadastrar cliente:', error);
      alert('Erro ao cadastrar cliente. Tente novamente.');
    } finally {
      setLoading(false);
    }
  };

  // Estilos inline modernos
  const styles = {
    modalOverlay: {
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: 'rgba(0, 0, 0, 0.6)',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      zIndex: 1000,
      backdropFilter: 'blur(4px)'
    },
    modalContent: {
      background: 'white',
      borderRadius: '16px',
      padding: '32px',
      width: '90%',
      maxWidth: '500px',
      maxHeight: '90vh',
      overflowY: 'auto',
      boxShadow: '0 20px 40px rgba(0, 0, 0, 0.2)',
      border: '1px solid #e2e8f0',
      animation: 'modalAppear 0.3s ease-out'
    },
    title: {
      fontSize: '24px',
      fontWeight: '700',
      color: '#1e293b',
      margin: '0 0 24px 0',
      textAlign: 'center'
    },
    form: {
      display: 'flex',
      flexDirection: 'column',
      gap: '20px'
    },
    formGroup: {
      display: 'flex',
      flexDirection: 'column',
      gap: '8px'
    },
    label: {
      fontSize: '14px',
      fontWeight: '600',
      color: '#374151'
    },
    input: {
      padding: '12px 16px',
      border: '2px solid #e2e8f0',
      borderRadius: '8px',
      fontSize: '16px',
      transition: 'all 0.2s ease',
      fontFamily: 'inherit'
    },
    inputFocus: {
      outline: 'none',
      borderColor: '#3b82f6',
      boxShadow: '0 0 0 3px rgba(59, 130, 246, 0.1)'
    },
    textarea: {
      padding: '12px 16px',
      border: '2px solid #e2e8f0',
      borderRadius: '8px',
      fontSize: '16px',
      minHeight: '100px',
      resize: 'vertical',
      transition: 'all 0.2s ease',
      fontFamily: 'inherit'
    },
    formActions: {
      display: 'flex',
      gap: '12px',
      justifyContent: 'flex-end',
      marginTop: '8px'
    },
    button: {
      padding: '12px 24px',
      border: 'none',
      borderRadius: '8px',
      fontSize: '14px',
      fontWeight: '600',
      cursor: 'pointer',
      transition: 'all 0.2s ease',
      display: 'flex',
      alignItems: 'center',
      gap: '8px'
    },
    cancelButton: {
      background: 'white',
      color: '#64748b',
      border: '2px solid #cbd5e1'
    },
    cancelButtonHover: {
      background: '#f8fafc',
      borderColor: '#94a3b8'
    },
    submitButton: {
      background: 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)',
      color: 'white'
    },
    submitButtonHover: {
      background: 'linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%)',
      transform: 'translateY(-1px)',
      boxShadow: '0 4px 12px rgba(59, 130, 246, 0.3)'
    },
    submitButtonDisabled: {
      background: '#9ca3af',
      cursor: 'not-allowed',
      transform: 'none',
      boxShadow: 'none'
    },
    loadingSpinner: {
      display: 'inline-block',
      width: '16px',
      height: '16px',
      border: '2px solid transparent',
      borderTop: '2px solid currentColor',
      borderRadius: '50%',
      animation: 'spin 1s linear infinite'
    }
  };

  // Adicionar animações CSS
  const animationStyles = `
    @keyframes modalAppear {
      from {
        opacity: 0;
        transform: scale(0.9) translateY(-20px);
      }
      to {
        opacity: 1;
        transform: scale(1) translateY(0);
      }
    }
    
    @keyframes spin {
      to { transform: rotate(360deg); }
    }
  `;

  // Injetar estilos de animação
  const styleSheet = document.createElement('style');
  styleSheet.textContent = animationStyles;
  document.head.appendChild(styleSheet);

  const isFormValid = nome.trim().length > 0;

  return (
    <div 
      style={styles.modalOverlay} 
      onClick={aoFechar}
    >
      <div 
        style={styles.modalContent} 
        onClick={e => e.stopPropagation()}
      >
        <h2 style={styles.title}>Cadastrar Novo Cliente</h2>
        <form onSubmit={handleSubmit} style={styles.form}>
          <div style={styles.formGroup}>
            <label style={styles.label}>
              Nome Completo *
            </label>
            <input 
              type="text" 
              value={nome} 
              onChange={e => setNome(e.target.value)} 
              required 
              placeholder="Digite o nome completo do cliente"
              style={styles.input}
              onFocus={(e) => Object.assign(e.target.style, styles.inputFocus)}
              onBlur={(e) => Object.assign(e.target.style, styles.input)}
            />
          </div>
          
          <div style={styles.formGroup}>
            <label style={styles.label}>
              Telefone
            </label>
            <input 
              type="text" 
              value={telefone} 
              onChange={handleTelefoneChange} 
              placeholder="(11) 99999-9999"
              style={styles.input}
              onFocus={(e) => Object.assign(e.target.style, styles.inputFocus)}
              onBlur={(e) => Object.assign(e.target.style, styles.input)}
            />
          </div>
          
          <div style={styles.formGroup}>
            <label style={styles.label}>
              Observações
            </label>
            <textarea 
              value={observacoes} 
              onChange={e => setObservacoes(e.target.value)} 
              placeholder="Observações adicionais sobre o cliente..."
              style={styles.textarea}
              onFocus={(e) => Object.assign(e.target.style, styles.inputFocus)}
              onBlur={(e) => Object.assign(e.target.style, styles.textarea)}
            />
          </div>
          
          <div style={styles.formActions}>
            <button 
              type="button" 
              style={{
                ...styles.button,
                ...styles.cancelButton
              }}
              onClick={aoFechar}
              onMouseEnter={(e) => Object.assign(e.target.style, styles.cancelButtonHover)}
              onMouseLeave={(e) => Object.assign(e.target.style, styles.cancelButton)}
              disabled={loading}
            >
              Cancelar
            </button>
            <button 
              type="submit" 
              style={{
                ...styles.button,
                ...styles.submitButton,
                ...(!isFormValid || loading ? styles.submitButtonDisabled : {})
              }}
              disabled={!isFormValid || loading}
              onMouseEnter={(e) => {
                if (isFormValid && !loading) {
                  Object.assign(e.target.style, styles.submitButtonHover);
                }
              }}
              onMouseLeave={(e) => {
                if (isFormValid && !loading) {
                  Object.assign(e.target.style, styles.submitButton);
                }
              }}
            >
              {loading ? (
                <>
                  <div style={styles.loadingSpinner}></div>
                  Cadastrando...
                </>
              ) : (
                '💾 Salvar Cliente'
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default FormularioCliente;