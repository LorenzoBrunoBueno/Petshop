import { useEffect, useState } from "react";
import { ownerService } from "../../services/resourcesService.jsx";
import '../../styles/registerPage.css';
import MainLayout from '../../layouts/mainLayout';


const emptyForm = {
    name: '',
    document: '',
    phone: '',
    email: '',
    address: ''
};

const ProgressButton = "buttonProgress";
const RegressButton = "buttonRegress";
    
export default function OwnersPage(){
    const [owners, setOwners] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');
    const [form, setForm] = useState(emptyForm);
    const [editingOwner, setEditingOwner] = useState(null);
    const [detailOwner, setDetailOwner] = useState(null);
    const [message, setMessage] = useState('');

    async function loadOwners() {
        try{
            setLoading(true);
            const data = await ownerService.list();
            setOwners(data);
            console.log(data)
        }catch(e){
            setMessage("Erro ao carregar Donos!", e)
        }finally{
            setLoading(false)
        }
    }

    useEffect(() => {
        loadOwners();
    }, [])

    function handleChangeEvent(event){
        const {name, value} = event.target;

        setForm({
            ...form,
            [name]: value
        });
    }

    function clearForm(){
        setForm(emptyForm);
        setEditingOwner(null);
    }

    async function  handleSubmit(event) {
        event.preventDefault();

        if(!form.name || !form.document || !form.phone || !form.email || !form.address){
            setMessage("Preencha todos os campos!");
            console.log(form.name+form.document+form.phone+form.email+form.address);
            return
        }

        try{
            if(editingOwner){
                await ownerService.update(editingOwner.id, form);
                setMessage("Dono atualizado com sucesso!");
            }else{
                await ownerService.create(form);
                setMessage("Dono cadastrado com sucesso!");
            }

            clearForm();
            loadOwners();
        }catch(e){
            setMessage("Erro ao salvar dono!", e);
        }       
    }

    function handleEdit(owner){
        setEditingOwner(owner);

        setForm({
            name: owner.name || '',
            document: owner.document || '',
            phone: owner.phone || '',
            email: owner.email || '',
            address: owner.address || ''
        });
    }

    async function handleDetails(owner){
        try{
            const data = await ownerService.getByID(owner.id);
            setDetailOwner(data);
        }catch(e){
            setMessage("Erro ao carregar detalhes!")
        }
    }

    async function handleDelete(owner) {
        const confirmDelete = window.confirm(`Deseja excluir ${owner.name}?`);
        
        if(!confirmDelete) return;

        try{
            await ownerService.remove(owner.id);
            setMessage("Dono excluido com sucesso!");
            loadOwners();
        }catch(e){
            setMessage("Erro ao excluir a conta!");
        }
    }

    const filteredOwners = owners.filter((owner) => {
        const term = search.toLowerCase();
        console.log(owner);
        return(
            owner.name?.toLowerCase().includes(term) ||
            owner.document?.toLowerCase().includes(term) ||
            owner.phone?.toLowerCase().includes(term) ||
            owner.email?.toLowerCase().includes(term) ||
            owner.address?.toLowerCase().includes(term)
        )
    })

    if(loading){
        return <p>Carregando donos...</p>;
    }

    return (
        <div>
            <MainLayout/>
            <h1 className="title">Donos</h1>
            <p>Gerencie os responsáveis pelos pets cadastrados.</p>
            
            {message && <p>{message}</p>}

            <hr />

            {/* Formularios */}

            <h2 className="title">{editingOwner ? "Editar Dono" : "Cadastrar Dono"}</h2>

            <form onSubmit={handleSubmit}>
                <div>
                    <label>Nome</label>
                    <input name="name" value={form.name} onChange={handleChangeEvent} />
                </div>
                
                <div>
                    <label>Documento</label>
                    <input name="document" value={form.document} onChange={handleChangeEvent} />
                </div>

                <div>
                    <label>Telefone</label>
                    <input name="phone" value={form.phone} onChange={handleChangeEvent} />
                </div>
                
                <div>
                    <label>Email</label>
                    <input type="email" name="email" value={form.email} onChange={handleChangeEvent} />
                </div>
                
                <div>
                    <label>Endereço</label>
                    <input name="address" value={form.address} onChange={handleChangeEvent} />
                </div>
                
                <br />

                <button className={ProgressButton} type="submit">
                    {editingOwner ? 'Salvar Alterações' : "Cadastrar Dono"}
                </button>

                {editingOwner && (
                    <button className={RegressButton} type="button" onClick={clearForm}>
                        Cancelar
                    </button>
                )}
            </form>

            <h2 className="title">Lista de Donos</h2>
            
            <input className="inputFilter" placeholder="Buscar por nome, documento, telefone ou email" value={search} onChange={(event) => setSearch(event.target.value)} />
            
            <br />
            <br />

            {filteredOwners.length === 0 ? (
                <p>Nenhum dono encontrado!</p>
            ) : (
                <table border="1" cellPadding="5">
                    <thead>
                        <tr>
                            <th>Nome</th>
                            <th>Documento</th>
                            <th>Telefone</th>
                            <th>Email</th>
                            <th>Ações</th>
                        </tr>
                    </thead>

                    <tbody>
                        {filteredOwners.map((owner) => (
                            console.log("Pessoa", owner),
                            <tr key={owner.id}>
                                <td>{owner.name}</td>
                                <td>{owner.document}</td>
                                <td>{owner.phone}</td>
                                <td>{owner.email}</td>
                                <td>
                                    <button className={ProgressButton} onClick={() => setDetailOwner(owner)}>Detalhes</button>
                                    <button className={ProgressButton} onClick={() => handleEdit(owner)}>Editar</button>
                                    <button className={RegressButton} onClick={() => handleDelete(owner)}>Excluir</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}

            {detailOwner && (
                <div>
                    <hr />

                    <h2>Detalhes do dono</h2>

                    <p><strong>Nome:</strong>{detailOwner.name}</p>
                    <p><strong>Documento:</strong>{detailOwner.document}</p>
                    <p><strong>Telefone:</strong>{detailOwner.phone}</p>
                    <p><strong>Email:</strong>{detailOwner.email}</p>
                    <p><strong>Endereço:</strong>{detailOwner.address}</p>

                    <h3>Pets Vinculados</h3>

                    {detailOwner.pets?.length > 0 ? (
                        <ul>
                            {detailOwner.pets.map((pet) => (
                                <li key={pet.id}>{pet.name}</li>
                            ))}
                        </ul>
                    ) : (
                        <p>Nenhum pet vinculado!</p>
                    )}

                    <button className={RegressButton} onClick={() => setDetailOwner(null)}>
                        Fechar Detalhes
                    </button>
                </div>
            )}

        </div>

        
    )



}