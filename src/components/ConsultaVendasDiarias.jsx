// src/components/ConsultaVendasDiarias.jsx - VERSÃO CORRIGIDA
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

function ConsultaVendasDiarias() {
  // Estados para filtros de data
  const [dataInicio, setDataInicio] = useState('');
  const [dataFim, setDataFim] = useState('');
  const [vendas, setVendas] = useState([]);
  const [totalVendido, setTotalVendido] = useState(0);
  const [loading, setLoading] = useState(false);
  const [erro, setErro] = useState('');

  // Função para corrigir o fuso horário e pegar a data correta
  const getDataLocal = (dataString) => {
    const date = new Date(dataString);
    // Corrige o fuso horário adicionando o offset
    const offset = date.getTimezoneOffset();
    date.setMinutes(date.getMinutes() - offset);
    return date.toISOString().split('T')[0];
  };

  // Agrupar vendas por dia CORRETAMENTE
  const vendasAgrupadasPorDia = vendas.reduce((acc, venda) => {
    // Usa a função corrigida para pegar a data local
    const data = getDataLocal(venda.data_venda);
    
    if (!acc[data]) {
      acc[data] = {
        data: data,
        vendas: [],
        totalDia: 0
      };
    }
    acc[data].vendas.push(venda);
    acc[data].totalDia += parseFloat(venda.valor);
    return acc;
  }, {});

  // Converter para array e ordenar por data (mais recente primeiro)
  const diasAgrupados = Object.values(vendasAgrupadasPorDia)
    .sort((a, b) => new Date(b.data) - new Date(a.data));

  // Função para buscar vendas por período
  const fetchVendasPorPeriodo = async (inicio, fim) => {
    setLoading(true);
    setErro('');
    
    try {
      const response = await fetch(
        `http://localhost:3000/vendas?inicio=${inicio}&fim=${fim}`
      );
      
      if (!response.ok) {
        throw new Error('Erro ao buscar vendas');
      }
      
      const data = await response.json();
      setVendas(data.vendas || []);
      setTotalVendido(data.total_vendido || 0);
    } catch (error) {
      setErro('Erro ao carregar vendas. Verifique as datas.');
      console.error('Erro:', error);
    } finally {
      setLoading(false);
    }
  };

  // Função para buscar vendas de UM DIA ESPECÍFICO
  const handleBuscarDiaUnico = (data) => {
    if (!data) return;
    setDataInicio(data);
    setDataFim(data);
    fetchVendasPorPeriodo(data, data);
  };

  // Função para buscar período
  const handleBuscarPeriodo = () => {
    if (!dataInicio || !dataFim) {
      setErro('Selecione as datas de início e fim.');
      return;
    }
    
    // Validação: data fim não pode ser anterior à data início
    if (new Date(dataFim) < new Date(dataInicio)) {
      setErro('A data final não pode ser anterior à data inicial.');
      return;
    }
    
    fetchVendasPorPeriodo(dataInicio, dataFim);
  };

  // Limpar filtros
  const handleLimpar = () => {
    setDataInicio('');
    setDataFim('');
    setVendas([]);
    setTotalVendido(0);
    setErro('');
  };

  // Detecta Enter no input para buscar
  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleBuscarPeriodo();
    }
  };

  // Função para formatar data sem problemas de fuso horário
  const formatarDataLocal = (dataString) => {
    const date = new Date(dataString);
    // Usa toLocaleDateString que já considera o fuso local
    return date.toLocaleDateString('pt-BR', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  // Função para formatar hora
  const formatarHoraLocal = (dataString) => {
    const date = new Date(dataString);
    return date.toLocaleTimeString('pt-BR', {
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  // Estilos inline (mantidos os mesmos da versão anterior)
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
      paddingBottom: '20px',
      borderBottom: '1px solid #e2e8f0'
    },
    title: {
      fontSize: '32px',
      fontWeight: '700',
      color: '#1e293b',
      margin: '0',
      display: 'flex',
      alignItems: 'center',
      gap: '12px'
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
    filtrosSection: {
      backgroundColor: 'white',
      borderRadius: '12px',
      padding: '24px',
      boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)',
      marginBottom: '24px'
    },
    filtrosGrid: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: '32px'
    },
    filtroCard: {
      display: 'flex',
      flexDirection: 'column',
      gap: '16px'
    },
    filtroTitle: {
      fontSize: '18px',
      fontWeight: '600',
      color: '#374151',
      margin: '0',
      display: 'flex',
      alignItems: 'center',
      gap: '8px'
    },
    inputDate: {
      padding: '12px 16px',
      border: '1px solid #d1d5db',
      borderRadius: '8px',
      fontSize: '16px',
      transition: 'all 0.2s',
      width: '100%'
    },
    inputFocus: {
      outline: 'none',
      borderColor: '#3b82f6',
      boxShadow: '0 0 0 3px rgba(59, 130, 246, 0.1)'
    },
    periodoInputs: {
      display: 'flex',
      alignItems: 'center',
      gap: '12px'
    },
    dateSeparator: {
      color: '#6b7280',
      fontSize: '14px',
      fontWeight: '500'
    },
    filtrosButtons: {
      display: 'flex',
      gap: '12px',
      marginTop: '8px'
    },
    button: {
      padding: '10px 20px',
      border: 'none',
      borderRadius: '8px',
      fontSize: '14px',
      fontWeight: '600',
      cursor: 'pointer',
      transition: 'all 0.2s',
      display: 'flex',
      alignItems: 'center',
      gap: '6px'
    },
    buscarButton: {
      backgroundColor: '#3b82f6',
      color: 'white'
    },
    buscarButtonDisabled: {
      backgroundColor: '#9ca3af',
      cursor: 'not-allowed'
    },
    limparButton: {
      backgroundColor: '#6b7280',
      color: 'white'
    },
    erroMessage: {
      backgroundColor: '#fef2f2',
      border: '1px solid #fecaca',
      color: '#dc2626',
      padding: '12px 16px',
      borderRadius: '8px',
      marginTop: '16px',
      fontSize: '14px',
      display: 'flex',
      alignItems: 'center',
      gap: '8px'
    },
    resultadosSection: {
      backgroundColor: 'white',
      borderRadius: '12px',
      padding: '24px',
      boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)'
    },
    loading: {
      textAlign: 'center',
      padding: '40px',
      color: '#6b7280',
      fontSize: '16px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '8px'
    },
    semDados: {
      textAlign: 'center',
      padding: '60px 20px',
      color: '#6b7280'
    },
    totalCard: {
      backgroundColor: '#f0fdf4',
      border: '1px solid #bbf7d0',
      borderRadius: '12px',
      padding: '24px',
      textAlign: 'center',
      marginBottom: '32px'
    },
    totalValue: {
      fontSize: '48px',
      fontWeight: '800',
      color: '#065f46',
      margin: '8px 0'
    },
    periodoInfo: {
      fontSize: '16px',
      color: '#047857',
      fontWeight: '500',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '8px',
      flexWrap: 'wrap'
    },
    vendasCount: {
      backgroundColor: '#d1fae5',
      color: '#065f46',
      padding: '4px 8px',
      borderRadius: '12px',
      fontSize: '14px',
      fontWeight: '600'
    },
    diasContainer: {
      display: 'flex',
      flexDirection: 'column',
      gap: '24px'
    },
    diaCard: {
      border: '1px solid #e2e8f0',
      borderRadius: '12px',
      overflow: 'hidden'
    },
    diaHeader: {
      backgroundColor: '#f8fafc',
      padding: '16px 20px',
      borderBottom: '1px solid #e2e8f0',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center'
    },
    diaTitle: {
      fontSize: '18px',
      fontWeight: '600',
      color: '#1e293b',
      display: 'flex',
      alignItems: 'center',
      gap: '8px'
    },
    diaTotal: {
      fontSize: '20px',
      fontWeight: '700',
      color: '#059669'
    },
    vendasList: {
      padding: '0',
      margin: '0',
      listStyle: 'none'
    },
    vendaItem: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '16px 20px',
      borderBottom: '1px solid #f1f5f9',
      transition: 'background-color 0.2s'
    },
    vendaInfo: {
      display: 'flex',
      flexDirection: 'column',
      gap: '4px',
      flex: 1
    },
    vendaDescricao: {
      fontSize: '16px',
      fontWeight: '500',
      color: '#374151'
    },
    vendaHora: {
      fontSize: '14px',
      color: '#64748b'
    },
    vendaValor: {
      fontSize: '16px',
      fontWeight: '600',
      color: '#059669'
    },
    loadingSpinner: {
      display: 'inline-block',
      width: '16px',
      height: '16px',
      border: '2px solid #f3f4f6',
      borderTop: '2px solid #3b82f6',
      borderRadius: '50%',
      animation: 'spin 1s linear infinite'
    },
    emptyDay: {
      padding: '40px 20px',
      textAlign: 'center',
      color: '#6b7280',
      fontStyle: 'italic'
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

  const isBuscarDisabled = !dataInicio || !dataFim;

  return (
    <div style={styles.container}>
      {/* Header */}
      <div style={styles.header}>
        <h1 style={styles.title}>
          <span style={{ fontSize: '28px' }}>📊</span>
          Consulta de Vendas
        </h1>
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

      {/* Filtros */}
      <div style={styles.filtrosSection}>
        <div style={styles.filtrosGrid}>
          {/* Busca por Dia Único */}
          <div style={styles.filtroCard}>
            <h3 style={styles.filtroTitle}>🔍 Buscar por Dia</h3>
            <input
              type="date"
              value={dataInicio}
              onChange={(e) => handleBuscarDiaUnico(e.target.value)}
              style={styles.inputDate}
              onFocus={(e) => Object.assign(e.target.style, styles.inputFocus)}
              onBlur={(e) => Object.assign(e.target.style, styles.inputDate)}
            />
          </div>

          {/* Busca por Período */}
          <div style={styles.filtroCard}>
            <h3 style={styles.filtroTitle}>📅 Buscar por Período</h3>
            <div style={styles.periodoInputs}>
              <input
                type="date"
                value={dataInicio}
                onChange={(e) => setDataInicio(e.target.value)}
                style={styles.inputDate}
                onFocus={(e) => Object.assign(e.target.style, styles.inputFocus)}
                onBlur={(e) => Object.assign(e.target.style, styles.inputDate)}
              />
              <span style={styles.dateSeparator}>até</span>
              <input
                type="date"
                value={dataFim}
                onChange={(e) => setDataFim(e.target.value)}
                onKeyPress={handleKeyPress}
                style={styles.inputDate}
                onFocus={(e) => Object.assign(e.target.style, styles.inputFocus)}
                onBlur={(e) => Object.assign(e.target.style, styles.inputDate)}
              />
            </div>
            <div style={styles.filtrosButtons}>
              <button 
                onClick={handleBuscarPeriodo} 
                style={{
                  ...styles.button,
                  ...styles.buscarButton,
                  ...(isBuscarDisabled ? styles.buscarButtonDisabled : {})
                }}
                disabled={isBuscarDisabled}
                onMouseEnter={(e) => {
                  if (!isBuscarDisabled) {
                    e.target.style.backgroundColor = '#2563eb';
                  }
                }}
                onMouseLeave={(e) => {
                  if (!isBuscarDisabled) {
                    e.target.style.backgroundColor = '#3b82f6';
                  }
                }}
              >
                🔍 Buscar
              </button>
              <button 
                onClick={handleLimpar} 
                style={{
                  ...styles.button,
                  ...styles.limparButton
                }}
                onMouseEnter={(e) => {
                  e.target.style.backgroundColor = '#4b5563';
                }}
                onMouseLeave={(e) => {
                  e.target.style.backgroundColor = '#6b7280';
                }}
              >
                🗑️ Limpar
              </button>
            </div>
          </div>
        </div>

        {erro && (
          <div style={styles.erroMessage}>
            ⚠️ {erro}
          </div>
        )}
      </div>

      {/* Resultados */}
      <div style={styles.resultadosSection}>
        {loading ? (
          <div style={styles.loading}>
            <div style={styles.loadingSpinner}></div>
            Carregando vendas...
          </div>
        ) : vendas.length === 0 ? (
          <div style={styles.semDados}>
            <div style={{ fontSize: '64px', marginBottom: '16px' }}>📋</div>
            <p style={{ margin: 0, fontSize: '18px', color: '#374151' }}>
              Selecione uma data ou período para consultar as vendas
            </p>
            <p style={{ margin: '8px 0 0 0', color: '#6b7280' }}>
              Use os filtros acima para buscar vendas específicas
            </p>
          </div>
        ) : (
          <>
            {/* Card do Total Geral */}
            <div style={styles.totalCard}>
              <h2 style={{ margin: '0 0 8px 0', color: '#065f46', fontSize: '18px' }}>
                Total do Período
              </h2>
              <div style={styles.totalValue}>
                R$ {totalVendido.toLocaleString('pt-BR', { 
                  minimumFractionDigits: 2, 
                  maximumFractionDigits: 2 
                })}
              </div>
              <div style={styles.periodoInfo}>
                {dataInicio === dataFim 
                  ? `Dia: ${formatarDataLocal(dataInicio + 'T00:00:00')}`
                  : `Período: ${formatarDataLocal(dataInicio + 'T00:00:00')} até ${formatarDataLocal(dataFim + 'T00:00:00')}`
                }
                <span style={styles.vendasCount}>
                  {vendas.length} venda{vendas.length !== 1 ? 's' : ''} • {diasAgrupados.length} dia{diasAgrupados.length !== 1 ? 's' : ''}
                </span>
              </div>
            </div>

            {/* Lista de Dias Agrupados */}
            <div style={styles.diasContainer}>
              <h3 style={{ 
                fontSize: '20px', 
                fontWeight: '600', 
                color: '#374151', 
                margin: '0 0 16px 0',
                display: 'flex',
                alignItems: 'center',
                gap: '8px'
              }}>
                📅 Vendas por Dia
              </h3>
              
              {diasAgrupados.map((dia) => (
                <div key={dia.data} style={styles.diaCard}>
                  {/* Cabeçalho do Dia */}
                  <div style={styles.diaHeader}>
                    <div style={styles.diaTitle}>
                      <span>📅</span>
                      {formatarDataLocal(dia.data + 'T00:00:00')}
                    </div>
                    <div style={styles.diaTotal}>
                      R$ {dia.totalDia.toLocaleString('pt-BR', {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 2
                      })}
                    </div>
                  </div>

                  {/* Lista de Vendas do Dia */}
                  <ul style={styles.vendasList}>
                    {dia.vendas.length === 0 ? (
                      <li style={styles.emptyDay}>
                        Nenhuma venda registrada neste dia
                      </li>
                    ) : (
                      dia.vendas.map((venda) => {
                        const valor = parseFloat(venda.valor).toLocaleString('pt-BR', {
                          minimumFractionDigits: 2,
                          maximumFractionDigits: 2
                        });
                        
                        return (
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
                            <div style={styles.vendaInfo}>
                              <span style={styles.vendaDescricao}>
                                {venda.descricao || 'Venda rápida'}
                              </span>
                              <span style={styles.vendaHora}>
                                {formatarHoraLocal(venda.data_venda)}
                              </span>
                            </div>
                            <div style={styles.vendaValor}>R$ {valor}</div>
                          </li>
                        );
                      })
                    )}
                  </ul>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default ConsultaVendasDiarias;