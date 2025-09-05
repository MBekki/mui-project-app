import UTable from '../../components/UTable';

const data = [
    {
        id: 1,
        name: 'John Doe',
        email: 'johndoe@gmail.com',
        phone: { number: '911235678', homeNumber: '123' },
    },
    {
        id: 2,
        name: 'Jane Smith',
        email: 'johnsmith@gmail.com',
        phone: { number: '911235678', homeNumber: '123' },
    },
];

const Admins = () => {
    const handleDelete = id => {
        console.log('Delete', id);
    };
    const handleEdit = id => {
        console.log('Edit', id);
    };
    return (
        <div>
            Admins
            <br />
            <br />
            <UTable
                numeric
                data={data}
                header={['Name', 'Email', 'Phone']}
                body={['name', 'email', 'phone.number']}
                handleDelete={handleDelete}
                handleEdit={handleEdit}
            />
        </div>
    );
};
export default Admins;
