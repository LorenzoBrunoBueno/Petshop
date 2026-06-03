import { useState, useEffect } from 'react';
import MainLayout from '../../layouts/mainLayout';
import { ownerService, petService } from "../../services/resourcesService";
import './index.css';

export default function Dashboard(){

    const [pets, setPets] = useState([]);
    const [owners, setOwners] = useState([]);
    const [loading, setLoading] = useState(false);

    async function loadData() {
    try{
        setLoading(true)
        const petsData = await petService.list();
        const ownersData = await ownerService.list();

        setPets(petsData);
        setOwners(ownersData);

    }catch(e){
        console.log(e)
    }finally{
        setLoading(false);
    }
    }

    useEffect(() => {
        loadData();
    }, [])

    if (loading) {
        return <p>Carregando dados...</p>;
    }

    return(
        <>
        <MainLayout/>
        <h1>Dashboard</h1>
        <div className='sectionContainer'>
            <div className='sectionList'>
                {owners.length === 0 ? (
                    <p>Nenhum dono encontrado!</p>
                ) : (
                    <table border="1" cellPadding="5">
                        <thead>
                            <tr>
                                <th>Nome</th>
                                <th>Documento</th>
                                <th>Telefone</th>
                                <th>Email</th>
                            </tr>
                        </thead>

                        <tbody>
                            {owners.map((owner) => (
                                console.log("Pessoa", owner),
                                <tr key={owner.id}>
                                    <td>{owner.name}</td>
                                    <td>{owner.document}</td>
                                    <td>{owner.phone}</td>
                                    <td>{owner.email}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}
            </div>

            <div className='sectionList'>
                {pets.length === 0 ? (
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
                            </tr>
                        </thead>

                        <tbody>
                            {pets.map((pet) => (
                                <tr key={pet.id}>
                                    <td>{pet.name}</td>
                                    <td>{pet.species}</td>
                                    <td>{pet.breed}</td>
                                    <td>{pet.size}</td>
                                    <td>{pet.owner?.name || "-"}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}
            </div>
        </div>
        
        </>
    )
}