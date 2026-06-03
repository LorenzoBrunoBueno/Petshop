import { useEffect, useState } from "react";
import { ownerService, petService } from "../../services/resourcesService";
import MainLayout from '../../layouts/mainLayout';
import '../../styles/registerPage.css';


const emptyForm = {
    name: '',
    species: '',
    breed: '',
    size: 'small',
    age: '',
    weight: '',
    notes: '',
    ownerId: ''
}

const ProgressButton = "buttonProgress"
const RegressButton = "buttonRegress"

export default function PetsPage(){
    const [pets, setPets] = useState([]);
    const [owners, setOwners] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setsearch] = useState('');
    const [form, setForm] = useState(emptyForm);
    const [editingPet, setEditingPet] = useState(null);
    const [detailPet, setDetailPet] = useState(null);
    const [message, setMessage] = useState('');

    async function loadData() {
    try{
        setLoading(true)
        const petsData = await petService.list();
        const ownersData = await ownerService.list();

        setPets(petsData);
        setOwners(ownersData);

    }catch(e){
        setMessage("Erro ao carregar dados!");
    }finally{
        setLoading(false);
    }
    }

    async function checkregisteredOwners(){
        const registeredOwners = await petService.list();
        if (!registeredOwners){
            setMessage("Sem Donos cadastrados! Para cadastrar um Pets, é necessário que o Dono já esteja cadastrado!");
        }
    }

    function handleChangeEvent(event){
        const {name, value} = event.target;

        setForm({
            ...form,
            [name]: value
        });
    }

    async function clearForm(){
        setForm(emptyForm)
        setEditingPet(null);
    }

    function getSizeText(size){
        if(size === 'small') return "Pequeno";
        if(size === 'medium') return "Médio";
        if(size === 'large') return "Grande";

        return size
    }

    function formattedDate(date){
        if(!date) return '-';

        return new Date(date).toLocaleString('pt-BR');
    }

    function formattedMoney(value){
        if(!value) return "R$ 0,00";

        return Number(value).toLocaleString('pt-BR', {
            style: 'currency',
            currency: 'BRL'
        });
    }

    function getStatusText(status){
        if(status === 'scheduled') return 'Agendado';
        if(status === 'in_progress') return 'Em andamento';
        if(status === 'completed') return 'Concluído';
        if(status === 'canceled') return 'Cancelado';
        
        return status;
    }

    async function handleSubmit(event) {
        event.preventDefault();

        if(
            !form.name ||
            !form.species ||
            !form.breed ||
            !form.ownerId ||
            !form.age ||
            !form.weight 
        ){
            setMessage("Preencha todos os campos obrigatórios!")
            return;
        }

        if (Number(form.weight) <= 0){
            setMessage("O Peso do animal deve ser maior que zero!");
            return
        }

        const payload = {
            name: form.name,
            species: form.species,
            breed: form.breed,
            size: form.size,
            age: Number(form.age),
            weight: Number(form.weight),
            notes: form.notes,
            ownerId: Number(form.ownerId)
        };


        try{
            if(editingPet){
                await petService.update(editingPet.id, payload);
                setMessage("Pet Atualizado com Sucesso!");
            }else{
                await petService.create(payload);
                setMessage("Pet Cadastrad com Sucesso!");
            }

            clearForm();
            loadData();
        }catch(e){
            setMessage("Erro ao salvar Pet");
            console.log(e)
            console.log(payload);
        }
    }

    function handleEdit(pet){
        setEditingPet(pet);

        setForm({
            name: pet.name || '',
            species: pet.species || '',
            breed: pet.breed || '',
            size: pet.size || "small",
            age: String(pet.age || ""),
            weight: String(pet.weight || ""),
            notes: pet.notes || '',
            ownerId: String(pet.ownerId || '')
        })
    }

    async function handleDetails(pet){
        try{
            const data = await petService.getByID(pet.id);
            setDetailPet(data);
        }catch(e){
            setMessage("Erro ao carregar detalhes do pet!", e);
        }
    }

    async function  handleDelete(pet) {
        const confirmDelete = window.confirm(
            `Deseja excluir ${pet.name}?`
        )

        if(!confirmDelete) return;

        try{
            await petService.remove(pet.id);
            setMessage("Pet excluido com sucesso!");
            loadData();
        }catch(e){
            setMessage("Erro ao excluir o pet!", e);
        }
    }

    const filteredPets = pets.filter((pet) => {
        const term = search.toLowerCase();

        return(
            pet.name?.toLowerCase().includes(term) ||
            pet.species?.toLowerCase().includes(term) ||
            pet.breed?.toLowerCase().includes(term) ||
            pet.owner?.toLowerCase().includes(term)
        );
    });

    useEffect(() => {
        checkregisteredOwners();
        loadData();
    }, [])

    if (loading) {
        return <p>Carregando pets...</p>;
    }

    return (
        <div>
            <MainLayout/>
            <h1 className="title">Pets</h1>
            {}<p>Cadastre e acompanhe os animais atendidos pelo petshop!</p>
            {message && <p>{message}</p>}

            <br />

            <hr />

            <h2>{editingPet ? 'Editar Pet' : 'Novo Pet'}</h2>
            <form onSubmit={handleSubmit}>
                <div>
                    <label>Nome</label>
                    <input name="name" value={form.name} onChange={handleChangeEvent}/>
                </div>
                <div>
                    <label>Espécie</label>
                    <input name="species" value={form.species} onChange={handleChangeEvent}/>
                </div>
                <div>
                    <label>Raça</label>
                    <input name="breed" value={form.breed} onChange={handleChangeEvent}/>
                </div>
                <div>
                    <label>Tamanho</label>
                    <input name="size" value={form.size} onChange={handleChangeEvent}/>
                </div>
                <div>
                    <label>Age</label>
                    <input name="age" value={form.age} onChange={handleChangeEvent}/>
                </div>
                <div>
                    <label>Peso</label>
                    <input name="weight" value={form.weight} onChange={handleChangeEvent}/>
                </div>
                <div>
                    <label>Nota</label>
                    <input name="notes" value={form.notes} onChange={handleChangeEvent}/>
                </div>
                <button className={ProgressButton} type="submit">{editingPet ? "Editar Pet" : "Cadastrar Pet"}</button>

                {editingPet && (
                    <button className={RegressButton} type="button" onClick={clearForm}>
                        Cancelar
                    </button>
                )}

            </form>


            <select name="ownerId" value={form.ownerId} onChange={handleChangeEvent}>
                <option value="">Selecione</option>
                {owners.map((owner) => (
                    <option key={owner.id} value={owner.id}>
                        {owner.name}
                    </option>
                ))}    
            </select>

            <br />
            <br />
            <br />

            
            <input className="inputFilter" placeholder="Buscar por nome, espécie, raça ou dono" value={search} onChange={(event) => setsearch(event.target.value)}/>

            {filteredPets.length === 0 ? (
                <p>Nenhum Pet Encontrado!</p>
            ) : (
                <table border="1" cellPadding="5">
                    <thead>
                        <tr>
                            <th>Nome</th>
                            <th>Espécie</th>
                            <th>Raça</th>
                            <th>Porte</th>
                            <th>Dono</th>
                            <th>Ações</th>
                        </tr>
                    </thead>

                    <tbody>
                        {filteredPets.map((pet) => (
                            <tr key={pet.id}>
                                <td>{pet.name}</td>
                                <td>{pet.species}</td>
                                <td>{pet.breed}</td>
                                <td>{getSizeText(pet.size)}</td>
                                <td>{pet.owner?.name || "-"}</td>
                                <td>
                                    <button className={ProgressButton} onClick={() => handleDetails(pet)}>Detalhes</button>
                                    <button className={ProgressButton} onClick={() => handleEdit(pet)}>Editar</button>
                                    <button className={RegressButton} onClick={() => handleDelete(pet)}>Excluir</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}

            {detailPet && (
                <div>
                    <hr />
                    <h2>Detalhes do pet</h2>

                    <p><strong>Nome:</strong> {detailPet.name}</p>
                    <p><strong>Dono:</strong> {detailPet.owner?.name || "-"}</p>
                    <p><strong>Espécie:</strong> {detailPet.species}</p>
                    <p><strong>Raça:</strong> {detailPet.breed}</p>
                    <p><strong>Porte:</strong> {getSizeText(detailPet.size)}</p>
                    <p><strong>Peso:</strong> {detailPet.weight} kg</p>
                    <p><strong>Observações:</strong> {detailPet.notes || "Sem observações"}</p>

                    <button className={RegressButton} onClick={() => setDetailPet(null)}>
                        Fechar Detalhes
                    </button>
                </div>
            )}



        </div>
    );
} 

