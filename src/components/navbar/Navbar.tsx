import { Link } from "react-router-dom"
import { MagnifyingGlass, User, ShoppingCart, Plus } from "@phosphor-icons/react"

function Navbar() {
    return (
        <div className='w-full bg-indigo-900 text-white flex justify-center'>
            <div className="container flex items-center justify-start py-4 px-8 gap-10">
                
                <Link to='/home' className="flex items-center gap-2.5">
                    <div className="bg-red-600 rounded-md p-1.5 flex items-center justify-center">
                        <Plus size={24} weight="bold" className="text-white" />
                    </div>
                    <span className="text-xl font-extrabold uppercase tracking-tight">FARMÁCIA</span>
                </Link>

                <div className="relative flex items-center w-full max-w-xl bg-white rounded-full border-2 border-cyan-100 overflow-hidden">
                    <input
                        type="text"
                        placeholder="Procurar"
                        className="w-full px-5 py-2 text-gray-800 focus:outline-none"
                    />
                    <button className="bg-blue-600 p-2 mr-1 rounded-full text-white">
                        <MagnifyingGlass size={20} weight="bold" />
                    </button>
                </div>

                <div className='flex items-center gap-6 ml-auto whitespace-nowrap'>
                    <Link to='/produtos' className='hover:text-cyan-100 text-sm'>Produtos</Link>
                    <Link to='/categorias' className='hover:text-cyan-100 text-sm'>Categorias</Link>
                    <Link to='/cadastrarcategoria' className='hover:text-cyan-100 text-sm'>Cadastrar Categoria</Link>
                    <Link to='/cadastrarproduto' className='hover:text-cyan-100 text-sm'>Cadastrar Produto</Link>
                    
                    <div className="flex items-center gap-4 ml-4">
                        <User size={32} weight="light" className="cursor-pointer hover:text-cyan-100" />
                        <ShoppingCart size={32} weight="light" className="cursor-pointer hover:text-cyan-100" />
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Navbar