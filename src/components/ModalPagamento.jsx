// src/components/ModalPagamento.jsx - CÓDIGO COMPLETO CORRIGIDO
import { useState } from 'react';
import { QRCodeSVG } from 'qrcode.react';

// --- INFORMAÇÕES DO MERCADINHO PARA O PIX ---
const CHAVE_PIX = "09943320419";
const NOME_RECEBEDOR = "Wilza Alves Nascimento Cordeiro";
const CIDADE_RECEBEDOR = "RECIFE";

function gerarPayloadPix(chave, nome, cidade, valor) {
    nome = nome.substring(0, 25).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toUpperCase();
    cidade = cidade.substring(0, 15).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toUpperCase();
    valor = parseFloat(valor).toFixed(2);

    const f = (id, val) => {
        const len = val.length.toString().padStart(2, '0');
        return `${id}${len}${val}`;
    };

    let payload = '000201' +
        f('26', f('00', 'BR.GOV.BCB.PIX') + f('01', chave)) +
        '52040000' +
        '5303986' +
        f('54', valor) +
        '5802BR' +
        f('59', nome) +
        f('60', cidade) +
        f('62', f('05', '***')) +
        '6304';

    function crc16(data) {
        let crc = 0xFFFF;
        for (let i = 0; i < data.length; i++) {
            crc ^= data.charCodeAt(i) << 8;
            for (let j = 0; j < 8; j++) {
                crc = (crc & 0x8000) ? (crc << 1) ^ 0x1021 : crc << 1;
            }
        }
        return (crc & 0xFFFF).toString(16).toUpperCase().padStart(4, '0');
    }

    return payload + crc16(payload);
}

function ModalPagamento({ clienteId, aoFechar, aoSalvar }) {
    const [etapa, setEtapa] = useState('escolha');
    const [metodo, setMetodo] = useState(null);
    const [valor, setValor] = useState('');
    const [descricao, setDescricao] = useState('');
    const [payloadPix, setPayloadPix] = useState('');
    const [loading, setLoading] = useState(false);

    // Função para formatar valor monetário durante a digitação
    const formatarValor = (valorDigitado) => {
        let valorLimpo = valorDigitado.replace(/\D/g, '');
        
        if (valorLimpo === '') return '';
        
        const valorNumerico = parseInt(valorLimpo);
        if (isNaN(valorNumerico)) return '';
        
        const valorEmReais = valorNumerico / 100;
        
        return valorEmReais.toLocaleString('pt-BR', {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        });
    };

    // Função para lidar com mudança no valor
    const handleValorChange = (e) => {
        const valorDigitado = e.target.value;
        
        if (!valorDigitado) {
            setValor('');
            return;
        }
        
        const valorFormatado = formatarValor(valorDigitado);
        setValor(valorFormatado);
    };

    // Função para converter valor formatado para número
    const converterValorParaNumero = (valorFormatado) => {
        if (!valorFormatado) return 0;
        
        const valorNumerico = parseFloat(
            valorFormatado.replace(/\./g, '').replace(',', '.')
        );
        
        return isNaN(valorNumerico) ? 0 : valorNumerico;
    };

    const selecionarMetodo = (metodoSelecionado) => {
        setMetodo(metodoSelecionado);
        setDescricao(metodoSelecionado === 'pix' ? 'Pagamento PIX' : 'Pagamento em Dinheiro');
        setEtapa('formulario');
    };

    const handleSalvarPagamento = async (event) => {
        event.preventDefault();
        
        if (!valor) {
            alert('Por favor, insira um valor válido.');
            return;
        }

        setLoading(true);

        const valorNumerico = converterValorParaNumero(valor);
        
        if (isNaN(valorNumerico) || valorNumerico <= 0) {
            alert('Por favor, insira um valor numérico válido maior que zero.');
            setLoading(false);
            return;
        }

        const lancamentoPagamento = { 
            descricao: descricao, 
            valor: -valorNumerico // Negativo para pagamento
        };

        try {
            const response = await fetch(`http://localhost:3000/clientes/${clienteId}/lancamentos`, {
                method: 'POST', 
                headers: { 'Content-Type': 'application/json' }, 
                body: JSON.stringify(lancamentoPagamento)
            });
            
            if (!response.ok) throw new Error('Erro ao registrar pagamento');
            
            await response.json();
            aoSalvar();
            aoFechar();
        } catch (error) {
            console.error('Erro ao registrar pagamento:', error);
            alert('Erro ao registrar pagamento. Tente novamente.');
        } finally {
            setLoading(false);
        }
    };

    const handleGerarQrCode = () => {
        const valorNumerico = converterValorParaNumero(valor);
        if (isNaN(valorNumerico) || valorNumerico <= 0) {
            alert('Por favor, insira um valor válido para gerar o PIX.');
            return;
        }

        const payload = gerarPayloadPix(CHAVE_PIX, NOME_RECEBEDOR, CIDADE_RECEBEDOR, valorNumerico.toFixed(2));
        setPayloadPix(payload);
        setEtapa('qrcode');
    };

    const handleConfirmarRecebimento = () => {
        handleSalvarPagamento(new Event('submit'));
    };

    // Estilos padronizados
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
            textAlign: 'center'
        },
        methodButtons: {
            display: 'flex',
            flexDirection: 'column',
            gap: '12px',
            marginBottom: '24px'
        },
        methodButton: {
            padding: '16px 24px',
            border: 'none',
            borderRadius: '12px',
            fontSize: '16px',
            fontWeight: '600',
            cursor: 'pointer',
            transition: 'all 0.2s ease',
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
            borderColor: '#10b981',
            boxShadow: '0 0 0 3px rgba(16, 185, 129, 0.1)'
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
            background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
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
        qrCodeContainer: {
            textAlign: 'center',
            padding: '20px'
        },
        qrCodeInfo: {
            margin: '1.5rem 0',
            fontSize: '1.1rem',
            lineHeight: '1.6'
        },
        payloadText: {
            wordBreak: 'break-all',
            fontSize: '0.8rem',
            background: '#f8fafc',
            padding: '12px',
            borderRadius: '8px',
            marginTop: '1rem',
            border: '1px solid #e2e8f0',
            fontFamily: 'monospace'
        },
        valorPreview: {
            marginTop: '8px',
            fontSize: '1rem',
            fontWeight: '600',
            color: '#10b981',
            textAlign: 'center',
            padding: '8px',
            backgroundColor: '#f0fdf4',
            borderRadius: '6px',
            border: '1px solid #bbf7d0'
        }
    };

    const isFormValid = descricao.trim().length > 0 && valor.length > 0;

    return (
        <div style={styles.modalOverlay} onClick={aoFechar}>
            <div style={styles.modalContent} onClick={e => e.stopPropagation()}>
                
                {/* ETAPA 1: Escolha do método */}
                {etapa === 'escolha' && (
                    <div>
                        <h2 style={styles.title}>Como o cliente vai pagar?</h2>
                        
                        <div style={styles.methodButtons}>
                            <button
                                style={{
                                    ...styles.methodButton,
                                    background: 'linear-gradient(135deg, #10b981, #059669)',
                                    color: 'white'
                                }}
                                onClick={() => selecionarMetodo('dinheiro')}
                            >
                                💵 Em Dinheiro
                            </button>
                            <button
                                style={{
                                    ...styles.methodButton,
                                    background: 'linear-gradient(135deg, #00aae4, #0088cc)',
                                    color: 'white'
                                }}
                                onClick={() => selecionarMetodo('pix')}
                            >
                                📱 Via PIX
                            </button>
                        </div>
                        
                        <div style={styles.formActions}>
                            <button 
                                type="button" 
                                style={{
                                    ...styles.button,
                                    ...styles.cancelButton
                                }}
                                onClick={aoFechar}
                            >
                                Cancelar
                            </button>
                        </div>
                    </div>
                )}

                {/* ETAPA 2: Formulário de pagamento */}
                {etapa === 'formulario' && (
                    <form onSubmit={metodo === 'dinheiro' ? handleSalvarPagamento : (e) => { e.preventDefault(); handleGerarQrCode(); }} style={styles.form}>
                        <h2 style={styles.title}>
                            Registrar Pagamento ({metodo === 'dinheiro' ? '💵 Dinheiro' : '📱 PIX'})
                        </h2>
                        
                        <div style={styles.formGroup}>
                            <label style={styles.label}>
                                Descrição *
                            </label>
                            <input 
                                type="text" 
                                value={descricao} 
                                onChange={e => setDescricao(e.target.value)} 
                                required 
                                placeholder={metodo === 'dinheiro' ? 'Ex: Pagamento em dinheiro' : 'Ex: Pagamento via PIX'}
                                style={styles.input}
                                onFocus={(e) => {
                                    e.target.style.outline = 'none';
                                    e.target.style.borderColor = '#10b981';
                                    e.target.style.boxShadow = '0 0 0 3px rgba(16, 185, 129, 0.1)';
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
                                    placeholder="Digite o valor..."
                                    style={{
                                        ...styles.input,
                                        ...styles.valorInput
                                    }}
                                    onFocus={(e) => {
                                        e.target.style.outline = 'none';
                                        e.target.style.borderColor = '#10b981';
                                        e.target.style.boxShadow = '0 0 0 3px rgba(16, 185, 129, 0.1)';
                                    }}
                                    onBlur={(e) => {
                                        e.target.style.borderColor = '#e2e8f0';
                                        e.target.style.boxShadow = 'none';
                                    }}
                                />
                            </div>
                            
                            {valor && (
                                <div style={styles.valorPreview}>
                                    Valor: R$ {valor}
                                </div>
                            )}
                        </div>
                        
                        <div style={styles.formActions}>
                            <button 
                                type="button" 
                                style={{
                                    ...styles.button,
                                    ...styles.cancelButton
                                }}
                                onClick={() => setEtapa('escolha')}
                                disabled={loading}
                            >
                                Voltar
                            </button>
                            
                            {metodo === 'dinheiro' ? (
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
                                        '💾 Salvar Pagamento'
                                    )}
                                </button>
                            ) : (
                                <button 
                                    type="submit" 
                                    style={{
                                        ...styles.button,
                                        ...styles.submitButton,
                                        ...(!isFormValid ? styles.submitButtonDisabled : {})
                                    }}
                                    disabled={!isFormValid}
                                >
                                    📱 Gerar PIX
                                </button>
                            )}
                        </div>
                    </form>
                )}

                {/* ETAPA 3: QR Code PIX */}
                {etapa === 'qrcode' && (
                    <div style={styles.qrCodeContainer}>
                        <h2 style={styles.title}>Pague com PIX</h2>
                        
                        <div style={styles.qrCodeInfo}>
                            <div style={{ marginBottom: '16px' }}>
                                <span style={{ color: '#64748b' }}>Valor a Pagar:</span><br />
                                <strong style={{ fontSize: '1.5rem', color: '#10b981' }}>
                                    R$ {converterValorParaNumero(valor).toFixed(2)}
                                </strong>
                            </div>
                            <div>
                                <span style={{ color: '#64748b' }}>Recebedor:</span><br />
                                <strong>{NOME_RECEBEDOR}</strong>
                            </div>
                        </div>
                        
                        <p style={{ color: '#64748b', marginBottom: '20px' }}>
                            Aponte a câmera do seu celular ou use o Copia e Cola
                        </p>
                        
                        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '20px' }}>
                            <QRCodeSVG 
                                value={payloadPix} 
                                size={220}
                                level="M"
                                includeMargin={true}
                            />
                        </div>
                        
                        <div style={styles.payloadText}>
                            {payloadPix}
                        </div>
                        
                        <div style={{
                            ...styles.formActions,
                            justifyContent: 'center',
                            marginTop: '24px'
                        }}>
                            <button 
                                type="button" 
                                style={{
                                    ...styles.button,
                                    ...styles.cancelButton
                                }}
                                onClick={() => setEtapa('formulario')}
                            >
                                Voltar
                            </button>
                            <button 
                                type="button" 
                                style={{
                                    ...styles.button,
                                    background: 'linear-gradient(135deg, #10b981, #059669)',
                                    color: 'white'
                                }}
                                onClick={handleConfirmarRecebimento}
                                disabled={loading}
                            >
                                {loading ? (
                                    <>
                                        <div style={styles.loadingSpinner}></div>
                                        Salvando...
                                    </>
                                ) : (
                                    '✅ Confirmar Recebimento'
                                )}
                            </button>
                        </div>
                    </div>
                )}

            </div>
            
            <style jsx>{`
                @keyframes spin {
                    0% { transform: rotate(0deg); }
                    100% { transform: rotate(360deg); }
                }
            `}</style>
        </div>
    );
}

export default ModalPagamento;