// src/components/FormularioLancamento.jsx - CORRIGIDO
import { useState } from 'react';

function FormularioLancamento({ tipo, clienteId, aoFechar, aoSalvar }) {
  const [descricao, setDescricao] = useState('');
  const [valor, setValor] = useState('');
  const [loading, setLoading] = useState(false);

  // Função para formatar valor monetário durante a digitação
  const formatarValor = (valorDigitado) => {
    // Remove tudo que não é número
    let valorLimpo = valorDigitado.replace(/\D/g, '');
    
    // Se estiver vazio, retorna vazio
    if (valorLimpo === '') return '';
    
    // Converte para número inteiro (em centavos)
    const valorNumerico = parseInt(valorLimpo);
    
    // Se for NaN, retorna vazio
    if (isNaN(valorNumerico)) return '';
    
    // Converte para reais (divide por 100)
    const valorEmReais = valorNumerico / 100;
    
    // Formata como moeda brasileira
    return valorEmReais.toLocaleString('pt-BR', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    });
  };

  // Função para lidar com mudança no valor
  const handleValorChange = (e) => {
    const valorDigitado = e.target.value;
    
    // Se estiver vazio, mantém vazio
    if (!valorDigitado) {
      setValor('');
      return;
    }
    
    // Aplica a formatação
    const valorFormatado = formatarValor(valorDigitado);
    setValor(valorFormatado);
  };

  // Função para converter valor formatado para número
  const converterValorParaNumero = (valorFormatado) => {
    if (!valorFormatado) return 0;
    
    // Remove pontos e converte vírgula para ponto
    const valorNumerico = parseFloat(
      valorFormatado.replace(/\./g, '').replace(',', '.')
    );
    
    return isNaN(valorNumerico) ? 0 : valorNumerico;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!valor) {
      alert('Por favor, insira um valor válido.');
      return;
    }

    setLoading(true);

    // Converte o valor formatado para número
    const valorNumerico = converterValorParaNumero(valor);
    
    if (isNaN(valorNumerico) || valorNumerico <= 0) {
      alert('Por favor, insira um valor numérico válido maior que zero.');
      setLoading(false);
      return;
    }

    // Define o sinal do valor baseado no tipo
    const valorFinal = tipo === 'compra' ? valorNumerico : -valorNumerico;

    const novoLancamento = {
      descricao: descricao.trim(),
      valor: valorFinal
    };

    try {
      const response = await fetch(`http://localhost:3000/clientes/${clienteId}/lancamentos`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(novoLancamento),
      });

      if (!response.ok) throw new Error('Falha ao salvar lançamento');
      
      await response.json();

      // Limpa o formulário
      setDescricao('');
      setValor('');
      
      aoSalvar();
      aoFechar();
    } catch (error) {
      console.error('Erro ao salvar lançamento:', error);
      alert('Erro ao salvar lançamento. Tente novamente.');
    } finally {
      setLoading(false);
    }
  };

  // Estilos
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
      border: '1px solid #e2e8f0'
    },
    title: {
      fontSize: '24px',
      fontWeight: '700',
      color: '#1e293b',
      margin: '0 0 24px 0',
      textAlign: 'center',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '8px'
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
      fontFamily: 'inherit',
      width: '100%',
      boxSizing: 'border-box'
    },
    inputFocus: {
      outline: 'none',
      borderColor: tipo === 'compra' ? '#ef4444' : '#10b981',
      boxShadow: `0 0 0 3px ${tipo === 'compra' ? 'rgba(239, 68, 68, 0.1)' : 'rgba(16, 185, 129, 0.1)'}`
    },
    valorContainer: {
      position: 'relative',
      display: 'flex',
      alignItems: 'center'
    },
    currencySymbol: {
      position: 'absolute',
      left: '12px',
      color: '#64748b',
      fontWeight: '600',
      zIndex: 1
    },
    valorInput: {
      paddingLeft: '40px'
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
      gap: '8px',
      minWidth: '120px',
      justifyContent: 'center'
    },
    cancelButton: {
      background: 'white',
      color: '#64748b',
      border: '2px solid #cbd5e1'
    },
    submitButton: {
      background: tipo === 'compra' 
        ? 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)' 
        : 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
      color: 'white'
    },
    submitButtonDisabled: {
      background: '#9ca3af',
      cursor: 'not-allowed',
      transform: 'none',
      boxShadow: 'none'
    },
    loadingSpinner: {
      width: '16px',
      height: '16px',
      border: '2px solid transparent',
      borderTop: '2px solid currentColor',
      borderRadius: '50%',
      animation: 'spin 1s linear infinite'
    },
    tipoIcon: {
      fontSize: '20px'
    },
    valorPreview: {
      marginTop: '8px',
      fontSize: '1.1rem',
      fontWeight: '600',
      color: tipo === 'compra' ? '#ef4444' : '#10b981',
      textAlign: 'center',
      padding: '8px',
      backgroundColor: tipo === 'compra' ? '#fef2f2' : '#f0fdf4',
      borderRadius: '6px',
      border: `1px solid ${tipo === 'compra' ? '#fecaca' : '#bbf7d0'}`
    }
  };

  const isFormValid = descricao.trim().length > 0 && valor.length > 0;

  const getTipoInfo = () => {
    if (tipo === 'compra') {
      return {
        icon: '🛒',
        title: 'Nova Compra',
        placeholderDesc: 'Ex: Compras da semana, Mercado, Padaria...',
        placeholderValor: 'Digite o valor...'
      };
    } else {
      return {
        icon: '💳',
        title: 'Novo Pagamento',
        placeholderDesc: 'Ex: Pagamento PIX, Dinheiro, Cartão...',
        placeholderValor: 'Digite o valor...'
      };
    }
  };

  const tipoInfo = getTipoInfo();

  // Formatar valor para preview
  const formatarValorPreview = (valorFormatado) => {
    if (!valorFormatado) return '';
    const valorNumerico = converterValorParaNumero(valorFormatado);
    if (isNaN(valorNumerico)) return '';
    
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(valorNumerico);
  };

  return (
    <div 
      style={styles.modalOverlay} 
      onClick={aoFechar}
    >
      <div 
        style={styles.modalContent} 
        onClick={e => e.stopPropagation()}
      >
        <h2 style={styles.title}>
          <span style={styles.tipoIcon}>{tipoInfo.icon}</span>
          Registrar {tipoInfo.title}
        </h2>
        
        <form onSubmit={handleSubmit} style={styles.form}>
          <div style={styles.formGroup}>
            <label style={styles.label}>
              Descrição *
            </label>
            <input 
              type="text" 
              value={descricao} 
              onChange={e => setDescricao(e.target.value)} 
              required 
              placeholder={tipoInfo.placeholderDesc}
              style={styles.input}
              onFocus={(e) => {
                e.target.style.outline = 'none';
                e.target.style.borderColor = tipo === 'compra' ? '#ef4444' : '#10b981';
                e.target.style.boxShadow = `0 0 0 3px ${tipo === 'compra' ? 'rgba(239, 68, 68, 0.1)' : 'rgba(16, 185, 129, 0.1)'}`;
              }}
              onBlur={(e) => {
                e.target.style.borderColor = '#e2e8f0';
                e.target.style.boxShadow = 'none';
              }}
            />
          </div>
          
          <div style={styles.formGroup}>
            <label style={styles.label}>
              Valor *
            </label>
            <div style={styles.valorContainer}>
              <span style={styles.currencySymbol}>R$</span>
              <input 
                type="text" 
                value={valor} 
                onChange={handleValorChange} 
                required 
                placeholder={tipoInfo.placeholderValor}
                style={{
                  ...styles.input,
                  ...styles.valorInput
                }}
                onFocus={(e) => {
                  e.target.style.outline = 'none';
                  e.target.style.borderColor = tipo === 'compra' ? '#ef4444' : '#10b981';
                  e.target.style.boxShadow = `0 0 0 3px ${tipo === 'compra' ? 'rgba(239, 68, 68, 0.1)' : 'rgba(16, 185, 129, 0.1)'}`;
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = '#e2e8f0';
                  e.target.style.boxShadow = 'none';
                }}
              />
            </div>
            
            {valor && (
              <div style={styles.valorPreview}>
                {formatarValorPreview(valor)}
                <div style={{ 
                  fontSize: '0.8rem', 
                  color: '#6b7280',
                  marginTop: '4px'
                }}>
                  {tipo === 'compra' ? '🔴 Será adicionado ao débito' : '🟢 Será subtraído do débito'}
                </div>
              </div>
            )}
            
            {!valor && (
              <small style={{ color: '#6b7280', fontSize: '12px', textAlign: 'center' }}>
                {tipo === 'compra' ? '🔴 Valor será adicionado ao débito' : '🟢 Valor será subtraído do débito'}
              </small>
            )}
          </div>
          
          <div style={styles.formActions}>
            <button 
              type="button" 
              style={{
                ...styles.button,
                ...styles.cancelButton
              }}
              onClick={aoFechar}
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
            >
              {loading ? (
                <>
                  <div style={styles.loadingSpinner}></div>
                  Salvando...
                </>
              ) : (
                `💾 Salvar ${tipo === 'compra' ? 'Compra' : 'Pagamento'}`
              )}
            </button>
          </div>
        </form>
      </div>
      
      <style jsx>{`
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}

export default FormularioLancamento;