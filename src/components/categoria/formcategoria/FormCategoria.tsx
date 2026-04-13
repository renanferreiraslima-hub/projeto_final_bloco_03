import { useEffect, useState, type ChangeEvent, type FormEvent } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ClipLoader } from "react-spinners";
import type Categoria from "../../../models/Categoria";
import { atualizar, buscar, cadastrar } from "../../../services/Service";

function FormCategoria() {

    const navigate = useNavigate();
    const { id } = useParams<{ id: string }>();

    const [categoria, setCategoria] = useState<Categoria>({} as Categoria);
    const [isLoading, setIsLoading] = useState<boolean>(false);

    async function buscarPorId(id: string) {
        try {
            // Removido o cabeçalho de Authorization
            await buscar(`/categorias/${id}`, setCategoria, {});
        } catch (error: any) {
            console.error("Erro ao buscar categoria:", error);
        }
    }

    useEffect(() => {
        if (id !== undefined) {
            buscarPorId(id);
        }
    }, [id]);

    function atualizarEstado(e: ChangeEvent<HTMLInputElement>) {
        setCategoria({
            ...categoria,
            [e.target.name]: e.target.value
        });
    }

    function retornar() {
        navigate("/categorias");
    }

    async function gerarNovoCategoria(e: FormEvent<HTMLFormElement>) {
        e.preventDefault();
        setIsLoading(true);

        if (id !== undefined) {
            try {
                // Removido o cabeçalho de Authorization
                await atualizar(`/categorias`, categoria, setCategoria, {});
                alert('O Categoria foi atualizado com sucesso!');
            } catch (error: any) {
                alert('Erro ao atualizar o categoria.');
            }
        } else {
            try {
                // Removido o cabeçalho de Authorization
                await cadastrar(`/categorias`, categoria, setCategoria, {});
                alert('O Categoria foi cadastrado com sucesso!');
            } catch (error: any) {
                alert('Erro ao cadastrar o categoria.');
            }
        }

        setIsLoading(false);
        retornar();
    }

    return (
        <div className="container flex flex-col items-center justify-center mx-auto">
            <h1 className="text-4xl text-center my-8">
                {id === undefined ? 'Cadastrar Categoria' : 'Editar Categoria'}
            </h1>

            <form className="w-1/2 flex flex-col gap-4" onSubmit={gerarNovoCategoria} >
                <div className="flex flex-col gap-2">
                    <label htmlFor="nome">Descrição do Categoria</label>
                    <input
                        type="text"
                        placeholder="Descreva aqui seu categoria"
                        name='nome'
                        className="border-2 border-slate-700 rounded p-2"
                        value={categoria.nome || ''} // Fallback para evitar erro de componente não controlado
                        onChange={atualizarEstado}
                    />
                </div>
                <button
                    className="rounded text-slate-100 bg-indigo-400 hover:bg-indigo-800 w-1/2 py-2 mx-auto flex justify-center"
                    type="submit"
                    disabled={isLoading}
                >
                    {isLoading ? 
                        <ClipLoader color="#ffffff" size={24} /> : 
                        <span>{id === undefined ? 'Cadastrar' : 'Atualizar'}</span>
                    }
                </button>
            </form>
        </div>
    );
}

export default FormCategoria;