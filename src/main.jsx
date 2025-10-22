// src/main.jsx - CÓDIGO FINAL COM CONTEÚDO DA HOME INJETADO

import React from 'react';
import ReactDOM from 'react-dom/client';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';

import App from './App.jsx'; 
import logo from './assets/logo.jpg'; // <-- IMPORTAÇÃO DA LOGO NECESSÁRIA AQUI
import ListaClientes from './components/ListaClientes.jsx';
import DetalhesCliente from './components/DetalhesCliente.jsx';
import TelaVendaDiaria from './components/TelaVendaDiaria.jsx';
import ConsultaVendasDiarias from './components/ConsultaVendasDiarias.jsx';

import './index.css';

// Componente Anônimo para a Home (Injetado)
const HomeContent = () => (
    <>
        <h2>Bem-vindo!</h2>
        <p>Utilize a barra de navegação acima para acessar as funcionalidades do sistema.</p>
        <img src={logo} alt="Logo PVDC" className="logo-main-content" />
    </>
);

const router = createBrowserRouter([
  { 
      path: "/", 
      element: <App />, // App é o Layout (Header/Footer/Outlet)
      children: [
          // Rota index (Home)
          { index: true, element: <HomeContent /> }, // <-- USANDO O COMPONENTE ANÔNIMO
          // Rotas filhas
          { path: "clientes", element: <ListaClientes /> },
          { path: "clientes/:id", element: <DetalhesCliente /> },
          { path: "vendas-diarias", element: <TelaVendaDiaria /> },
          { path: "consulta-vendas", element: <ConsultaVendasDiarias /> }
      ]
  },
]);

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>,
);