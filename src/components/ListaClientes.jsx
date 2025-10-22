// src/components/ListaClientes.jsx - COM SISTEMA DE CRÉDITO
import { useState, useEffect } from 'react';
import { Link, useOutletContext } from 'react-router-dom';
import FormularioLancamento from './FormularioLancamento.jsx';
import ModalPagamento from './ModalPagamento.jsx';

function ListaClientes() {
  const { clientesUpdated } = useOutletContext();
  const [clientes, setClientes] = useState([]);
  const [totalDivida, setTotalDivida] = useState(null);
  const [loading, setLoading] = useState(true);
  
  const [modalCompra, setModalCompra] = useState({ visivel: false, clienteId: null });
  const [modalPagamento, setModalPagamento] = useState({ visivel: false, clienteId: null });

  const fetchData = async () => {
    try {
      setLoading(true);
      const [clientesRes, dividaRes] = await Promise.all([
        fetch('http://localhost:3000/clientes'),
        fetch('http://localhost:3000/clientes/divida-total')
      ]);

      if (!clientesRes.ok || !dividaRes.ok) {
        throw new Error('Erro ao carregar dados');
      }

      const clientesData = await clientesRes.json();
      const dividaData = await dividaRes.json();

      setClientes(clientesData);
      setTotalDivida(dividaData.total_a_receber);
    } catch (error) {
      console.error('Erro ao buscar dados:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [clientesUpdated]);

  // Função para calcular crédito (quando saldo é negativo)
  const calcularCredito = (saldoDevedor) => {
    const saldo = parseFloat(saldoDevedor) || 0;
    if (saldo < 0) {
      return Math.abs(saldo); // Converte negativo para positivo
    }
    return 0;
  };

  // Estilos inline modernos
  const styles = {
    container: {
      padding: '24px',
      maxWidth: '1200px',
      margin: '0 auto',
      backgroundColor: '#f8fafc',
      minHeight: '100vh'
    },
    header: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: '32px',
      paddingBottom: '20px',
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
      transition: 'all 0.2s ease'
    },
    totalCard: {
      background: 'linear-gradient(135deg, #fef3c7 0%, #fde68a 100%)',
      border: '1px solid #fcd34d',
      borderRadius: '12px',
      padding: '24px',
      textAlign: 'center',
      marginBottom: '32px',
      boxShadow: '0 4px 12px rgba(251, 191, 36, 0.2)'
    },
    totalLabel: {
      fontSize: '18px',
      fontWeight: '600',
      color: '#92400e',
      margin: '0 0 8px 0'
    },
    totalValue: {
      fontSize: '36px',
      fontWeight: '800',
      color: '#92400e',
      margin: '0'
    },
    tableContainer: {
      background: 'white',
      borderRadius: '12px',
      boxShadow: '0 4px 12px rgba(0, 0, 0, 0.08)',
      overflow: 'hidden',
      border: '1px solid #e2e8f0'
    },
    table: {
      width: '100%',
      borderCollapse: 'collapse'
    },
    tableHeader: {
      background: 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)',
      color: 'white'
    },
    tableHeaderCell: {
      padding: '16px 20px',
      textAlign: 'left',
      fontWeight: '600',
      fontSize: '14px',
      textTransform: 'uppercase',
      letterSpacing: '0.05em'
    },
    tableRow: {
      borderBottom: '1px solid #f1f5f9',
      transition: 'background-color 0.2s ease'
    },
    tableCell: {
      padding: '16px 20px',
      fontSize: '14px',
      color: '#374151'
    },
    clienteLink: {
      color: '#3b82f6',
      textDecoration: 'none',
      fontWeight: '600',
      transition: 'color 0.2s ease'
    },
    saldoPositive: {
      color: '#059669',
      fontWeight: '700',
      fontSize: '15px'
    },
    saldoNegative: {
      color: '#dc2626',
      fontWeight: '700',
      fontSize: '15px'
    },
    creditoBadge: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: '4px',
      backgroundColor: '#d1fae5',
      color: '#065f46',
      padding: '4px 8px',
      borderRadius: '12px',
      fontSize: '12px',
      fontWeight: '600',
      marginTop: '4px',
      border: '1px solid #a7f3d0'
    },
    actionsCell: {
      display: 'flex',
      gap: '8px',
      flexWrap: 'wrap'
    },
    actionButton: {
      padding: '8px 16px',
      border: 'none',
      borderRadius: '6px',
      fontSize: '12px',
      fontWeight: '600',
      cursor: 'pointer',
      transition: 'all 0.2s ease',
      display: 'flex',
      alignItems: 'center',
      gap: '4px',
      whiteSpace: 'nowrap'
    },
    compraButton: {
      background: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
      color: 'white'
    },
    pagamentoButton: {
      background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
      color: 'white'
    },
    loadingContainer: {
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      padding: '60px 20px',
      flexDirection: 'column',
      gap: '16px'
    },
    loadingSpinner: {
      width: '40px',
      height: '40px',
      border: '4px solid #f3f4f6',
      borderTop: '4px solid #3b82f6',
      borderRadius: '50%',
      animation: 'spin 1s linear infinite'
    },
    emptyState: {
      textAlign: 'center',
      padding: '60px 20px',
      color: '#6b7280'
    },
    statsGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
      gap: '16px',
      marginBottom: '24px'
    },
    statCard: {
      background: 'white',
      padding: '20px',
      borderRadius: '8px',
      boxShadow: '0 2px 8px rgba(0, 0, 0, 0.06)',
      border: '1px solid #e2e8f0',
      textAlign: 'center'
    },
    statValue: {
      fontSize: '24px',
      fontWeight: '700',
      color: '#1e293b',
      margin: '0 0 4px 0'
    },
    statLabel: {
      fontSize: '14px',
      color: '#64748b',
      margin: '0'
    },
    creditoInfo: {
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
      marginTop: '8px',
      padding: '8px 12px',
      backgroundColor: '#f0fdf4',
      borderRadius: '8px',
      border: '1px solid #bbf7d0',
      fontSize: '13px',
      fontWeight: '600',
      color: '#065f46'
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

  const clientesComDivida = clientes.filter(cliente => cliente.saldo_devedor > 0).length;
  const clientesEmDia = clientes.filter(cliente => cliente.saldo_devedor <= 0).length;
  const clientesComCredito = clientes.filter(cliente => calcularCredito(cliente.saldo_devedor) > 0).length;

  return (
    <div style={styles.container}>
      {/* Modais */}
      {modalCompra.visivel && 
        <FormularioLancamento 
          tipo="compra"
          clienteId={modalCompra.clienteId}
          aoFechar={() => setModalCompra({ visivel: false, clienteId: null })}
          aoSalvar={fetchData} 
        />
      }
      {modalPagamento.visivel &&
        <ModalPagamento
          clienteId={modalPagamento.clienteId}
          aoFechar={() => setModalPagamento({ visivel: false, clienteId: null })}
          aoSalvar={fetchData}
        />
      }

      {/* Header */}
      <div style={styles.header}>
        <h1 style={styles.title}>👥 Painel de Clientes</h1>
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

      {/* Cards de Estatísticas */}
      <div style={styles.statsGrid}>
        <div style={styles.statCard}>
          <div style={styles.statValue}>{clientes.length}</div>
          <div style={styles.statLabel}>Total de Clientes</div>
        </div>
        <div style={styles.statCard}>
          <div style={{...styles.statValue, color: '#dc2626'}}>{clientesComDivida}</div>
          <div style={styles.statLabel}>Com Débito</div>
        </div>
        <div style={styles.statCard}>
          <div style={{...styles.statValue, color: '#059669'}}>{clientesEmDia}</div>
          <div style={styles.statLabel}>Em Dia</div>
        </div>
        <div style={styles.statCard}>
          <div style={{...styles.statValue, color: '#059669'}}>{clientesComCredito}</div>
          <div style={styles.statLabel}>Com Crédito</div>
        </div>
      </div>

      {/* Card do Total */}
      <div style={styles.totalCard}>
        <div style={styles.totalLabel}>💰 Total a Receber</div>
        <div style={styles.totalValue}>
          {totalDivida !== null ? `R$ ${(totalDivida || 0).toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}` : 'Carregando...'}
        </div>
      </div>

      {/* Tabela de Clientes */}
      <div style={styles.tableContainer}>
        {loading ? (
          <div style={styles.loadingContainer}>
            <div style={styles.loadingSpinner}></div>
            <p style={{ color: '#6b7280', margin: 0 }}>Carregando clientes...</p>
          </div>
        ) : clientes.length === 0 ? (
          <div style={styles.emptyState}>
            <div style={{ fontSize: '64px', marginBottom: '16px' }}>👥</div>
            <p style={{ margin: '0 0 8px 0', fontSize: '18px', color: '#374151' }}>Nenhum cliente cadastrado</p>
            <p style={{ margin: 0, color: '#6b7280' }}>Cadastre o primeiro cliente para começar</p>
          </div>
        ) : (
          <table style={styles.table}>
            <thead style={styles.tableHeader}>
              <tr>
                <th style={styles.tableHeaderCell}>Cliente</th>
                <th style={styles.tableHeaderCell}>Saldo</th>
                <th style={styles.tableHeaderCell}>Ações</th>
              </tr>
            </thead>
            <tbody>
              {clientes.map((cliente, index) => {
                const credito = calcularCredito(cliente.saldo_devedor);
                const temCredito = credito > 0;
                
                return (
                  <tr 
                    key={cliente.id} 
                    style={{
                      ...styles.tableRow,
                      backgroundColor: index % 2 === 0 ? '#ffffff' : '#f8fafc'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor = '#f1f5f9';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = index % 2 === 0 ? '#ffffff' : '#f8fafc';
                    }}
                  >
                    <td style={styles.tableCell}>
                      <Link 
                        to={`/clientes/${cliente.id}`} 
                        style={styles.clienteLink}
                        onMouseEnter={(e) => {
                          e.target.style.color = '#1d4ed8';
                        }}
                        onMouseLeave={(e) => {
                          e.target.style.color = '#3b82f6';
                        }}
                      >
                        {cliente.nome_completo}
                      </Link>
                      {cliente.telefone && (
                        <div style={{ fontSize: '12px', color: '#64748b', marginTop: '4px' }}>
                          📞 {cliente.telefone}
                        </div>
                      )}
                    </td>
                    <td style={styles.tableCell}>
                      <span style={cliente.saldo_devedor > 0 ? styles.saldoNegative : styles.saldoPositive}>
                        {temCredito ? (
                          <>
                            R$ 0,00
                            <div style={styles.creditoBadge}>
                              💰 Crédito: R$ {credito.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                            </div>
                          </>
                        ) : (
                          `R$ ${(parseFloat(cliente.saldo_devedor) || 0).toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
                        )}
                      </span>
                    </td>
                    <td style={styles.tableCell}>
                      <div style={styles.actionsCell}>
                        <button
                          style={{
                            ...styles.actionButton,
                            ...styles.compraButton
                          }}
                          onClick={() => setModalCompra({ visivel: true, clienteId: cliente.id })}
                          onMouseEnter={(e) => {
                            e.target.style.transform = 'translateY(-1px)';
                            e.target.style.boxShadow = '0 4px 12px rgba(239, 68, 68, 0.3)';
                          }}
                          onMouseLeave={(e) => {
                            e.target.style.transform = 'translateY(0)';
                            e.target.style.boxShadow = 'none';
                          }}
                        >
                          🛒 Compra
                        </button>
                        <button
                          style={{
                            ...styles.actionButton,
                            ...styles.pagamentoButton
                          }}
                          onClick={() => setModalPagamento({ visivel: true, clienteId: cliente.id })}
                          onMouseEnter={(e) => {
                            e.target.style.transform = 'translateY(-1px)';
                            e.target.style.boxShadow = '0 4px 12px rgba(16, 185, 129, 0.3)';
                          }}
                          onMouseLeave={(e) => {
                            e.target.style.transform = 'translateY(0)';
                            e.target.style.boxShadow = 'none';
                          }}
                        >
                          💳 Pagamento
                        </button>
                      </div>
                      
                      {/* Informação de Crédito ao lado das ações */}
                      {temCredito && (
                        <div style={styles.creditoInfo}>
                          <span>💰</span>
                          <span>Cliente tem R$ {credito.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} de crédito</span>
                        </div>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

export default ListaClientes;