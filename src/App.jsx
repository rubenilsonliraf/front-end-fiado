// src/App.jsx - LOGO AJUSTADA COM LUCIDE REACT
import React, { useState } from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { Plus, Users, DollarSign, Search } from 'lucide-react';
import './App.css'; 
import logo from './assets/logo.jpg';
import FormularioCliente from './components/FormularioCliente.jsx';

function App() {
    const [isFormVisible, setIsFormVisible] = useState(false);
    const [clientesUpdated, setClientesUpdated] = useState(0); // ← ADICIONE ESTE ESTADO
    const location = useLocation();

    // Função para atualizar a lista de clientes
    const handleClienteSalvo = () => {
        setClientesUpdated(prev => prev + 1); // ← INCREMENTA O CONTADOR
        setIsFormVisible(false);
    };

    // Conteúdo da página inicial (Dashboard)
    const Dashboard = () => (
        <div className="dashboard-container">
            <div className="welcome-content">
                <img 
                    src={logo} 
                    alt="Logo PVDC" 
                    className="welcome-logo" 
                />
                <h1 className="welcome-title">Bem-vindo ao Painel de Controle PVDC!</h1>
                <p className="welcome-message">
                    Utilize a barra de navegação acima para acessar as funcionalidades do sistema.
                </p>
                <div className="welcome-features">
                    <div className="feature-card">
                        <div className="feature-icon">
                            <Users className="lucid-icon" />
                        </div>
                        <h3>Clientes e Dívidas</h3>
                        <p>Gerencie clientes e acompanhe débitos</p>
                    </div>
                    <div className="feature-card">
                        <div className="feature-icon">
                            <DollarSign className="lucid-icon" />
                        </div>
                        <h3>Vendas do Dia</h3>
                        <p>Registre e acompanhe vendas diárias</p>
                    </div>
                    <div className="feature-card">
                        <div className="feature-icon">
                            <Search className="lucid-icon" />
                        </div>
                        <h3>Consulta de Vendas</h3>
                        <p>Consulte vendas por período</p>
                    </div>
                </div>
            </div>
        </div>
    );

    return (
        <div className="app-container">
            {/* Modal do Formulário de Cliente */}
            {isFormVisible && (
                <FormularioCliente
                    aoFechar={() => setIsFormVisible(false)}
                    aoSalvar={handleClienteSalvo} // ← USE A NOVA FUNÇÃO
                />
            )}

            {/* CABEÇALHO */}
            <header className="header-main">
                <div className="header-content">
                    {/* TÍTULO À ESQUERDA */}
                    <div className="header-branding">
                        <img src={logo} alt="Logo PVDC" className="logo" />
                        <h1 className="header-title">Painel de Controle PVDC</h1>
                    </div>

                    {/* BOTÕES À DIREITA */}
                    <nav className="header-actions">
                        <button 
                            className={`btn-action btn-primary ${isActiveLink('/cadastro') ? 'active' : ''}`}
                            onClick={() => setIsFormVisible(true)}
                        >
                            <Plus className="lucid-icon" />
                            Cadastrar Novo Cliente
                        </button>
                        <Link 
                            to="/clientes" 
                            className={`btn-action btn-primary ${isActiveLink('/clientes') ? 'active' : ''}`}
                        >
                            <Users className="lucid-icon" />
                            Clientes e Dívidas
                        </Link>
                        <Link 
                            to="/vendas-diarias" 
                            className={`btn-action btn-primary ${isActiveLink('/vendas-diarias') ? 'active' : ''}`}
                        >
                            <DollarSign className="lucid-icon" />
                            Vendas do Dia
                        </Link>
                        <Link 
                            to="/consulta-vendas" 
                            className={`btn-action btn-primary ${isActiveLink('/consulta-vendas') ? 'active' : ''}`}
                        >
                            <Search className="lucid-icon" />
                            Consultar Vendas
                        </Link>
                    </nav>
                </div>
            </header>
            
            {/* CONTEÚDO DA PÁGINA */}
            <main className="main-content">
                {location.pathname === '/' ? <Dashboard /> : <Outlet context={{ clientesUpdated }} />}
            </main>

            {/* RODAPÉ */}
            <footer className="footer-main">
                <p>
                    &copy; {new Date().getFullYear()} PVDC - Painel de Controle de Vendas e Dívidas2.
                </p>
                <p className="footer-version">
                    Versão 1.2
                </p>
            </footer>
        </div>
    );

    // Função para verificar se o link está ativo
    function isActiveLink(path) {
        return location.pathname === path;
    }
}

export default App;