import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Footer from './components/footer/Footer'
import Navbar from './components/navbar/Navbar'
import DeletarProduto from './components/produto/deletarproduto/DeletarProduto'
import FormProduto from './components/produto/formproduto/FormProduto'
import ListaProdutos from './components/produto/listaprodutos/ListaProdutos'
import DeletarCategoria from './components/categoria/deletarcategoria/DeletarCategoria'
import FormCategoria from './components/categoria/formcategoria/FormCategoria'
import ListaCategorias from './components/categoria/listacategorias/ListaCategorias'
import Home from './pages/home/Home'

function App() {
	return (
		<BrowserRouter>
			<Navbar />
			<div className="min-h-[80vh]">
				<Routes>
					{/* A rota principal agora é a Home */}
					<Route path="/" element={<Home />} />
					<Route path="/home" element={<Home />} />
					
					{/* Rotas de Categorias */}
					<Route path="/categorias" element={<ListaCategorias />} />
					<Route path="/cadastrarcategoria" element={<FormCategoria />} />
					<Route path="/editarcategoria/:id" element={<FormCategoria />} />
					<Route path="/deletarcategoria/:id" element={<DeletarCategoria />} />
					
					{/* Rotas de Produtos/Produtos */}
					<Route path="/produtos" element={<ListaProdutos />} />
					<Route path="/cadastrarproduto" element={<FormProduto />} />
					<Route path="/editarproduto/:id" element={<FormProduto />} />
					<Route path="/deletarproduto/:id" element={<DeletarProduto />} />
				</Routes>
			</div>
			<Footer />
		</BrowserRouter>
	)
}

export default App