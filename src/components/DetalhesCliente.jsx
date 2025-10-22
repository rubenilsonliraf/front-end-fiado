// src/components/DetalhesCliente.jsx - VERSÃO MELHORADA VISUALMENTE
import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';

function DetalhesCliente() {
  const { id } = useParams(); 
  const [cliente, setCliente] = useState(null);
  const [lancamentos, setLancamentos] = useState([]);
  const [loading, setLoading] = useState(true);

  // Função para buscar todos os dados e atualizar a tela
  const fetchData = () => {
    setLoading(true);
    fetch(`http://localhost:3000/clientes/${id}`)
      .then(res => res.json())
      .then(data => setCliente(data))
      .catch(error => console.error("Erro ao buscar cliente:", error));

    fetch(`http://localhost:3000/clientes/${id}/lancamentos`)
      .then(res => res.json())
      .then(data => {
        setLancamentos(data);
        setLoading(false);
      })
      .catch(error => {
        console.error("Erro ao buscar lançamentos:", error);
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchData();
  }, [id]);

  // Estilos inline para melhor organização
  const styles = {
    container: {
      padding: '24px',
      maxWidth: '800px',
      margin: '0 auto',
      backgroundColor: '#f8fafc',
      minHeight: '100vh',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
    },
    header: {
      marginBottom: '32px'
    },
    backButton: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: '8px',
      color: '#2563eb',
      textDecoration: 'none',
      fontSize: '14px',
      fontWeight: '500',
      marginBottom: '20px',
      padding: '8px 16px',
      borderRadius: '6px',
      border: '1px solid #e2e8f0',
      backgroundColor: 'white',
      transition: 'all 0.2s'
    },
    card: {
      backgroundColor: 'white',
      borderRadius: '12px',
      padding: '24px',
      boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)',
      marginBottom: '24px'
    },
    clienteHeader: {
      display: 'flex',
      alignItems: 'center',
      gap: '16px',
      marginBottom: '20px'
    },
    avatar: {
      width: '64px',
      height: '64px',
      borderRadius: '50%',
      backgroundColor: '#2563eb',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: 'white',
      fontSize: '20px',
      fontWeight: 'bold'
    },
    clienteName: {
      fontSize: '28px',
      fontWeight: '700',
      color: '#1e293b',
      margin: '0 0 8px 0'
    },
    infoGrid: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: '16px',
      marginBottom: '20px'
    },
    infoItem: {
      display: 'flex',
      flexDirection: 'column',
      gap: '4px'
    },
    infoLabel: {
      fontSize: '12px',
      fontWeight: '600',
      color: '#64748b',
      textTransform: 'uppercase',
      letterSpacing: '0.05em'
    },
    infoValue: {
      fontSize: '16px',
      color: '#334155'
    },
    saldoCard: {
      backgroundColor: '#f0fdf4',
      border: '1px solid #bbf7d0',
      borderRadius: '8px',
      padding: '20px',
      textAlign: 'center',
      marginBottom: '20px'
    },
    saldoNegative: {
      backgroundColor: '#fef2f2',
      border: '1px solid #fecaca'
    },
    saldoLabel: {
      fontSize: '14px',
      fontWeight: '600',
      color: '#64748b',
      marginBottom: '8px'
    },
    saldoValue: {
      fontSize: '32px',
      fontWeight: '800',
      color: '#059669',
      marginBottom: '4px'
    },
    saldoValueNegative: {
      color: '#dc2626'
    },
    saldoStatus: {
      fontSize: '14px',
      fontWeight: '500',
      color: '#059669'
    },
    saldoStatusNegative: {
      color: '#dc2626'
    },
    sectionTitle: {
      fontSize: '20px',
      fontWeight: '700',
      color: '#1e293b',
      margin: '0 0 16px 0'
    },
    lancamentosList: {
      listStyle: 'none',
      padding: '0',
      margin: '0'
    },
    lancamentoItem: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '16px',
      borderBottom: '1px solid #f1f5f9',
      transition: 'background-color 0.2s'
    },
    lancamentoInfo: {
      display: 'flex',
      flexDirection: 'column',
      gap: '4px',
      flex: 1
    },
    lancamentoDate: {
      fontSize: '14px',
      color: '#64748b',
      fontWeight: '500'
    },
    lancamentoDesc: {
      fontSize: '16px',
      color: '#334155',
      fontWeight: '600'
    },
    lancamentoValue: {
      fontSize: '16px',
      fontWeight: '700',
      color: '#059669'
    },
    lancamentoValueNegative: {
      color: '#dc2626'
    },
    emptyState: {
      textAlign: 'center',
      padding: '40px 20px',
      color: '#64748b'
    },
    loadingSpinner: {
      display: 'inline-block',
      width: '20px',
      height: '20px',
      border: '2px solid #f3f4f6',
      borderTop: '2px solid #2563eb',
      borderRadius: '50%',
      animation: 'spin 1s linear infinite'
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

  if (loading) {
    return (
      <div style={styles.container}>
        <div style={{ textAlign: 'center', padding: '60px 20px' }}>
          <div style={styles.loadingSpinner}></div>
          <p style={{ marginTop: '16px', color: '#64748b' }}>Carregando dados do cliente...</p>
        </div>
      </div>
    );
  }

  if (!cliente) {
    return (
      <div style={styles.container}>
        <div style={{ textAlign: 'center', padding: '60px 20px' }}>
          <p style={{ color: '#dc2626' }}>Erro ao carregar dados do cliente.</p>
          <Link 
            to="/clientes" 
            style={styles.backButton}
          >
            ← Voltar para a lista
          </Link>
        </div>
      </div>
    );
  }

  const isSaldoNegative = cliente.saldo_devedor > 0;
  const saldoAbsoluto = Math.abs(parseFloat(cliente.saldo_devedor) || 0);

  return (
    <div style={styles.container}>
      {/* Header */}
      <div style={styles.header}>
        <Link 
          to="/clientes" 
          style={styles.backButton}
          onMouseEnter={(e) => {
            e.target.style.backgroundColor = '#f1f5f9';
            e.target.style.borderColor = '#cbd5e1';
          }}
          onMouseLeave={(e) => {
            e.target.style.backgroundColor = 'white';
            e.target.style.borderColor = '#e2e8f0';
          }}
        >
          ← Voltar para a lista
        </Link>
      </div>

      {/* Card Principal do Cliente */}
      <div style={styles.card}>
        <div style={styles.clienteHeader}>
          <div style={styles.avatar}>
            {cliente.nome_completo.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase()}
          </div>
          <div>
            <h1 style={styles.clienteName}>{cliente.nome_completo}</h1>
          </div>
        </div>

        {/* Informações do Cliente */}
        <div style={styles.infoGrid}>
          <div style={styles.infoItem}>
            <span style={styles.infoLabel}>Telefone</span>
            <span style={styles.infoValue}>{cliente.telefone || 'Não informado'}</span>
          </div>
          <div style={styles.infoItem}>
            <span style={styles.infoLabel}>Observações</span>
            <span style={styles.infoValue}>{cliente.observacoes || 'Nenhuma'}</span>
          </div>
        </div>

        {/* Saldo */}
        <div style={{
          ...styles.saldoCard,
          ...(isSaldoNegative ? styles.saldoNegative : {})
        }}>
          <div style={styles.saldoLabel}>Saldo Devedor</div>
          <div style={{
            ...styles.saldoValue,
            ...(isSaldoNegative ? styles.saldoValueNegative : {})
          }}>
            R$ {saldoAbsoluto.toFixed(2)}
          </div>
          <div style={{
            ...styles.saldoStatus,
            ...(isSaldoNegative ? styles.saldoStatusNegative : {})
          }}>
            {isSaldoNegative ? 'Cliente em débito' : 'Cliente em dia'}
          </div>
        </div>
      </div>

      {/* Histórico de Lançamentos */}
      <div style={styles.card}>
        <h2 style={styles.sectionTitle}>Histórico de Lançamentos</h2>
        
        {lancamentos.length === 0 ? (
          <div style={styles.emptyState}>
            <p>Nenhum lançamento para este cliente.</p>
          </div>
        ) : (
          <ul style={styles.lancamentosList}>
            {lancamentos.map(lanc => {
              const isEntrada = lanc.valor <= 0;
              const valorAbsoluto = Math.abs(parseFloat(lanc.valor) || 0);
              
              return (
                <li 
                  key={lanc.id} 
                  style={styles.lancamentoItem}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = '#f8fafc';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = 'transparent';
                  }}
                >
                  <div style={styles.lancamentoInfo}>
                    <span style={styles.lancamentoDate}>
                      {new Date(lanc.data_lancamento).toLocaleDateString('pt-BR', {
                        day: '2-digit',
                        month: '2-digit',
                        year: 'numeric'
                      })}
                    </span>
                    <span style={styles.lancamentoDesc}>{lanc.descricao}</span>
                  </div>
                  <span style={{
                    ...styles.lancamentoValue,
                    ...(!isEntrada ? styles.lancamentoValueNegative : {})
                  }}>
                    {!isEntrada ? '+' : ''}R$ {valorAbsoluto.toFixed(2)}
                  </span>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </div>
  );
}

export default DetalhesCliente;