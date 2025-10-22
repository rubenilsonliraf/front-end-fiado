// src/components/TelaVendaDiaria.jsx - VERSÃO MELHORADA
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

function TelaVendaDiaria() {
  // Estados para o formulário
  const [descricao, setDescricao] = useState('');
  const [valor, setValor] = useState('');
  
  // Estados para a lista de vendas e o total
  const [vendasHoje, setVendasHoje] = useState([]);
  const [totalHoje, setTotalHoje] = useState(0);
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  // Função para buscar as vendas do dia atual
  const fetchVendasDoDia = () => {
    setLoading(true);
    const hoje = new Date().toISOString().split('T')[0];
    
    fetch(`http://localhost:3000/vendas?inicio=${hoje}&fim=${hoje}`)
      .then(res => res.json())
      .then(data => {
        setVendasHoje(data.vendas || []);
        setTotalHoje(data.total_vendido || 0);
      })
      .catch(error => console.error("Erro ao buscar vendas do dia:", error))
      .finally(() => setLoading(false));
  };

  // Busca os dados assim que a página carrega
  useEffect(() => {
    fetchVendasDoDia();
  }, []);

  // Função para salvar uma nova venda
  const handleSalvarVenda = (event) => {
    event.preventDefault();
    setSubmitting(true);
    
    const novaVenda = { descricao, valor: parseFloat(valor) };

    fetch('http://localhost:3000/vendas', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(novaVenda),
    })
    .then(res => res.json())
    .then(() => {
      // Limpa o formulário e busca os dados atualizados
      setDescricao('');
      setValor('');
      fetchVendasDoDia();
    })
    .catch(error => console.error("Erro ao salvar venda:", error))
    .finally(() => setSubmitting(false));
  };

  // Estilos inline
  const styles = {
    container: {
      padding: '24px',
      maxWidth: '1200px',
      margin: '0 auto',
      backgroundColor: '#f8fafc',
      minHeight: '100vh',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
    },
    header: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: '32px',
      paddingBottom: '16px',
      borderBottom: '1px solid #e2e8f0'
    },
    title: {
      fontSize: '32px',
      fontWeight: '700',
      color: '#1e293b',
      margin: '0'
    },
    backButton: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: '8px',
      padding: '10px 20px',
      backgroundColor: 'white',
      color: '#475569',
      textDecoration: 'none',
      borderRadius: '8px',
      border: '1px solid #cbd5e1',
      fontWeight: '500',
      fontSize: '14px',
      transition: 'all 0.2s'
    },
    content: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: '32px',
      alignItems: 'start'
    },
    card: {
      backgroundColor: 'white',
      borderRadius: '12px',
      padding: '24px',
      boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)'
    },
    cardTitle: {
      fontSize: '20px',
      fontWeight: '600',
      color: '#1e293b',
      margin: '0 0 20px 0'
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
      fontWeight: '500',
      color: '#374151'
    },
    input: {
      padding: '12px 16px',
      border: '1px solid #d1d5db',
      borderRadius: '8px',
      fontSize: '16px',
      transition: 'all 0.2s'
    },
    inputFocus: {
      outline: 'none',
      borderColor: '#3b82f6',
      boxShadow: '0 0 0 3px rgba(59, 130, 246, 0.1)'
    },
    submitButton: {
      padding: '12px 24px',
      backgroundColor: '#10b981',
      color: 'white',
      border: 'none',
      borderRadius: '8px',
      fontSize: '16px',
      fontWeight: '600',
      cursor: 'pointer',
      transition: 'all 0.2s'
    },
    submitButtonDisabled: {
      backgroundColor: '#9ca3af',
      cursor: 'not-allowed'
    },
    totalCard: {
      backgroundColor: '#f0fdf4',
      border: '1px solid #bbf7d0',
      borderRadius: '8px',
      padding: '20px',
      textAlign: 'center',
      marginBottom: '24px'
    },
    totalLabel: {
      fontSize: '14px',
      fontWeight: '600',
      color: '#065f46',
      marginBottom: '8px'
    },
    totalValue: {
      fontSize: '32px',
      fontWeight: '700',
      color: '#065f46'
    },
    vendasList: {
      listStyle: 'none',
      padding: '0',
      margin: '0',
      maxHeight: '400px',
      overflowY: 'auto'
    },
    vendaItem: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '16px',
      borderBottom: '1px solid #f1f5f9',
      transition: 'background-color 0.2s'
    },
    vendaDesc: {
      fontSize: '16px',
      color: '#374151',
      flex: 1
    },
    vendaValor: {
      fontSize: '16px',
      fontWeight: '600',
      color: '#059669'
    },
    emptyState: {
      textAlign: 'center',
      padding: '40px 20px',
      color: '#6b7280'
    },
    loadingSpinner: {
      display: 'inline-block',
      width: '20px',
      height: '20px',
      border: '2px solid #f3f4f6',
      borderTop: '2px solid #10b981',
      borderRadius: '50%',
      animation: 'spin 1s linear infinite'
    },
    dateInfo: {
      textAlign: 'center',
      color: '#6b7280',
      fontSize: '14px',
      marginBottom: '16px'
    }
  };

  // Adicionar animação de loading
  useEffect(() => {
    const style = document.createElement('style');
    style.textContent = `
      @keyframes spin {
        0% { transform: rotate(0deg); }
        100% { transform: rotate(360deg); }
      }
    `;
    document.head.appendChild(style);
    return () => document.head.removeChild(style);
  }, []);

  const hojeFormatado = new Date().toLocaleDateString('pt-BR', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  const isFormValid = valor && parseFloat(valor) > 0;

  return (
    <div style={styles.container}>
      {/* Header */}
      <div style={styles.header}>
        <h1 style={styles.title}>Vendas do Dia</h1>
        <Link 
          to="/" 
          style={styles.backButton}
          onMouseEnter={(e) => {
            e.target.style.backgroundColor = '#f1f5f9';
            e.target.style.borderColor = '#94a3b8';
          }}
          onMouseLeave={(e) => {
            e.target.style.backgroundColor = 'white';
            e.target.style.borderColor = '#cbd5e1';
          }}
        >
          ← Voltar ao Início
        </Link>
      </div>

      <div style={styles.dateInfo}>
        <strong>{hojeFormatado}</strong>
      </div>

      <div style={styles.content}>
        {/* Coluna do Formulário */}
        <div style={styles.card}>
          <h2 style={styles.cardTitle}>Registrar Nova Venda</h2>
          <form 
            onSubmit={handleSalvarVenda} 
            style={styles.form}
          >
            <div style={styles.formGroup}>
              <label style={styles.label}>Descrição (opcional):</label>
              <input 
                type="text" 
                value={descricao} 
                onChange={e => setDescricao(e.target.value)} 
                placeholder="Ex: Venda no balcão, Delivery, etc."
                style={styles.input}
                onFocus={(e) => Object.assign(e.target.style, styles.inputFocus)}
                onBlur={(e) => Object.assign(e.target.style, styles.input)}
              />
            </div>
            
            <div style={styles.formGroup}>
              <label style={styles.label}>Valor (R$):</label>
              <input 
                type="number" 
                step="0.01" 
                value={valor} 
                onChange={e => setValor(e.target.value)} 
                required 
                placeholder="Ex: 25.50"
                style={styles.input}
                onFocus={(e) => Object.assign(e.target.style, styles.inputFocus)}
                onBlur={(e) => Object.assign(e.target.style, styles.input)}
              />
            </div>
            
            <button 
              type="submit" 
              style={{
                ...styles.submitButton,
                ...(!isFormValid || submitting ? styles.submitButtonDisabled : {})
              }}
              disabled={!isFormValid || submitting}
              onMouseEnter={(e) => {
                if (isFormValid && !submitting) {
                  e.target.style.backgroundColor = '#059669';
                }
              }}
              onMouseLeave={(e) => {
                if (isFormValid && !submitting) {
                  e.target.style.backgroundColor = '#10b981';
                }
              }}
            >
              {submitting ? (
                <>
                  <div style={{...styles.loadingSpinner, display: 'inline-block', marginRight: '8px'}}></div>
                  Registrando...
                </>
              ) : (
                '💾 Registrar Venda'
              )}
            </button>
          </form>
        </div>

        {/* Coluna da Lista de Vendas */}
        <div style={styles.card}>
          <div style={styles.totalCard}>
            <div style={styles.totalLabel}>Total Vendido Hoje</div>
            <div style={styles.totalValue}>R$ {totalHoje.toFixed(2)}</div>
          </div>

          <h2 style={styles.cardTitle}>Vendas de Hoje</h2>
          
          {loading ? (
            <div style={{ textAlign: 'center', padding: '40px' }}>
              <div style={styles.loadingSpinner}></div>
              <p style={{ marginTop: '16px', color: '#6b7280' }}>Carregando vendas...</p>
            </div>
          ) : vendasHoje.length === 0 ? (
            <div style={styles.emptyState}>
              <div style={{ fontSize: '48px', marginBottom: '16px' }}>🛒</div>
              <p style={{ margin: '0 0 8px 0' }}>Nenhuma venda registrada hoje</p>
              <small>As vendas aparecerão aqui quando forem registradas</small>
            </div>
          ) : (
            <ul style={styles.vendasList}>
              {vendasHoje.map((venda, index) => (
                <li 
                  key={venda.id} 
                  style={styles.vendaItem}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = '#f8fafc';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = 'transparent';
                  }}
                >
                  <span style={styles.vendaDesc}>
                    {venda.descricao || 'Venda rápida'}
                  </span>
                  <strong style={styles.vendaValor}>
                    R$ {parseFloat(venda.valor).toFixed(2)}
                  </strong>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}

export default TelaVendaDiaria;