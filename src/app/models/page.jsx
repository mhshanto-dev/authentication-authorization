

const ModelsPage = async () => {
    const res = await fetch("http://localhost:8000/models",{next:{revalidate:20}});
   const models = await res.json();
   console.log(models);

    return (
        <div>
            <h1>Models page</h1>
            <div className="grid grid-cols-3 gap-5">
                {
                    models.map(model =>
                    <div className="border p-5" key={model.id} >
                        <h1>{model.id}</h1>
                        <h2 className="font-extrabold">{model.title}</h2>
                        <p>{model.description}</p>
                        <p className="text-xl text-green-500">{model.price}</p>
                        <p>{model.status}</p>
                    </div>)
                }
            </div>
        </div>
    );
};

export default ModelsPage;