const App = () => {
    const [data, setData] = React.useState({ clients: [], environments: [], services: [], logging_monitoring: [] });
    const [selectedClient, setSelectedClient] = React.useState('');
    const [selectedEnvironment, setSelectedEnvironment] = React.useState('');
    const [activeTab, setActiveTab] = React.useState('audit');

    const [newClient, setNewClient] = React.useState('');
    const [newEnvironment, setNewEnvironment] = React.useState('');
    const [newService, setNewService] = React.useState('');
    const [newBestPractice, setNewBestPractice] = React.useState({ serviceId: '', description: '' });
    const [newLoggingMonitoring, setNewLoggingMonitoring] = React.useState({ name: '', description: '' });

    const fetchData = () => {
        fetch('http://localhost:5000/api/data')
            .then(res => res.json())
            .then(data => setData(data));
    };

    React.useEffect(() => {
        fetchData();
    }, []);

    const handleAuditCheck = (serviceId, bestPracticeId, checked) => {
        fetch('http://localhost:5000/api/audit', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ clientId: selectedClient, environmentId: selectedEnvironment, serviceId, bestPracticeId, checked })
        }).then(fetchData);
    };

    const handleAddItem = (type, item) => {
        let url = `http://localhost:5000/api/${type}`;
        if (type === 'best_practices') {
            url = `http://localhost:5000/api/services/${item.serviceId}/best_practices`;
        }

        fetch(url, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(item)
        }).then(fetchData);
    };

    const handleDeleteItem = (type, id, serviceId) => {
        let url = `http://localhost:5000/api/${type}/${id}`;
        if (type === 'best_practices') {
            url = `http://localhost:5000/api/services/${serviceId}/best_practices/${id}`;
        }

        fetch(url, { method: 'DELETE' }).then(fetchData);
    };

    const exportToCSV = (data, filename) => {
        const headers = Object.keys(data[0]);
        const csv = [
            headers.join(','),
            ...data.map(row => headers.map(header => JSON.stringify(row[header])).join(','))
        ].join('\n');

        const blob = new Blob([csv], { type: 'text/csv' });
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.setAttribute('hidden', '');
        a.setAttribute('href', url);
        a.setAttribute('download', filename);
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
    };

    return (
        <div className="container mx-auto p-4">
            <header className="bg-white shadow-md rounded-lg p-6 mb-8">
                <h1 className="text-4xl font-bold text-gray-800">AWS Auditing Tool</h1>
                <p className="text-gray-600">An internal tool to ensure compliance with AWS best practices.</p>
            </header>

            <div className="bg-white shadow-md rounded-lg p-6 mb-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <label htmlFor="client" className="block text-sm font-medium text-gray-700">Client Name</label>
                        <select id="client" onChange={e => setSelectedClient(e.target.value)} className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md">
                            <option value="">Select Client</option>
                            {data.clients.map(client => <option key={client.id} value={client.id}>{client.name}</option>)}
                        </select>
                    </div>
                    <div>
                        <label htmlFor="environment" className="block text-sm font-medium text-gray-700">Environment</label>
                        <select id="environment" onChange={e => setSelectedEnvironment(e.target.value)} className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md">
                            <option value="">Select Environment</option>
                            {data.environments.map(env => <option key={env.id} value={env.id}>{env.name}</option>)}
                        </select>
                    </div>
                </div>
            </div>

            <div className="bg-white shadow-md rounded-lg">
                <div className="border-b border-gray-200">
                    <nav className="-mb-px flex space-x-8 px-6" aria-label="Tabs">
                        <button onClick={() => setActiveTab('audit')} className={`${activeTab === 'audit' ? 'border-indigo-500 text-indigo-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'} whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm`}>Audit Checklist</button>
                        <button onClick={() => setActiveTab('logs')} className={`${activeTab === 'logs' ? 'border-indigo-500 text-indigo-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'} whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm`}>Logs and Monitoring</button>
                        <button onClick={() => setActiveTab('admin')} className={`${activeTab === 'admin' ? 'border-indigo-500 text-indigo-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'} whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm`}>Admin</button>
                    </nav>
                </div>

                <div className="p-6">
                    {activeTab === 'audit' && (
                        <div>
                            <button onClick={() => exportToCSV(data.services.flatMap(s => s.best_practices), 'audit_report.csv')} className="bg-indigo-600 text-white px-4 py-2 rounded-md mb-4">Export to CSV</button>
                            {data.services.map(service => (
                                <div key={service.id} className="mb-6">
                                    <h3 className="text-xl font-semibold text-gray-800 mb-2">{service.name}</h3>
                                    <ul className="divide-y divide-gray-200">
                                        {service.best_practices.map(bp => (
                                            <li key={bp.id} className="py-2 flex items-center">
                                                <input type="checkbox" checked={bp.checked} onChange={e => handleAuditCheck(service.id, bp.id, e.target.checked)} className="h-4 w-4 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500" />
                                                <label className="ml-3 block text-gray-700">{bp.description}</label>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            ))}
                        </div>
                    )}

                    {activeTab === 'logs' && (
                        <div>
                             <button onClick={() => exportToCSV(data.logging_monitoring, 'logging_monitoring_report.csv')} className="bg-indigo-600 text-white px-4 py-2 rounded-md mb-4">Export to CSV</button>
                            <h3 className="text-xl font-semibold text-gray-800 mb-2">Logging and Monitoring Services</h3>
                            <ul className="divide-y divide-gray-200">
                                {data.logging_monitoring.map(lm => (
                                    <li key={lm.id} className="py-2 flex items-center">
                                        <input type="checkbox" checked={lm.checked} onChange={e => handleAuditCheck(null, lm.id, e.target.checked)} className="h-4 w-4 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500" />
                                        <label className="ml-3 block text-gray-700"><b>{lm.name}:</b> {lm.description}</label>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    )}

                    {activeTab === 'admin' && (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <div>
                                <h3 className="text-xl font-semibold text-gray-800 mb-4">Manage Clients</h3>
                                <div className="space-y-2 mb-4">
                                    {data.clients.map(c => <div key={c.id} className="flex items-center justify-between"><span>{c.name}</span><button onClick={() => handleDeleteItem('clients', c.id)} className="text-red-500">Delete</button></div>)}
                                </div>
                                <input type="text" value={newClient} onChange={e => setNewClient(e.target.value)} placeholder="New Client Name" className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md" />
                                <button onClick={() => handleAddItem('clients', { name: newClient })} className="mt-2 bg-indigo-600 text-white px-4 py-2 rounded-md">Add Client</button>
                            </div>

                            <div>
                                <h3 className="text-xl font-semibold text-gray-800 mb-4">Manage Environments</h3>
                                <div className="space-y-2 mb-4">
                                    {data.environments.map(e => <div key={e.id} className="flex items-center justify-between"><span>{e.name}</span><button onClick={() => handleDeleteItem('environments', e.id)} className="text-red-500">Delete</button></div>)}
                                </div>
                                <input type="text" value={newEnvironment} onChange={e => setNewEnvironment(e.target.value)} placeholder="New Environment Name" className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md" />
                                <button onClick={() => handleAddItem('environments', { name: newEnvironment })} className="mt-2 bg-indigo-600 text-white px-4 py-2 rounded-md">Add Environment</button>
                            </div>

                            <div>
                                <h3 className="text-xl font-semibold text-gray-800 mb-4">Manage Services</h3>
                                <div className="space-y-2 mb-4">
                                    {data.services.map(s => <div key={s.id} className="flex items-center justify-between"><span>{s.name}</span><button onClick={() => handleDeleteItem('services', s.id)} className="text-red-500">Delete</button></div>)}
                                </div>
                                <input type="text" value={newService} onChange={e => setNewService(e.target.value)} placeholder="New Service Name" className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md" />
                                <button onClick={() => handleAddItem('services', { name: newService })} className="mt-2 bg-indigo-600 text-white px-4 py-2 rounded-md">Add Service</button>
                            </div>

                            <div>
                                <h3 className="text-xl font-semibold text-gray-800 mb-4">Manage Best Practices</h3>
                                <select onChange={e => setNewBestPractice({ ...newBestPractice, serviceId: e.target.value })} className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md">
                                    <option value="">Select Service</option>
                                    {data.services.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
                                </select>
                                <input type="text" value={newBestPractice.description} onChange={e => setNewBestPractice({ ...newBestPractice, description: e.target.value })} placeholder="New Best Practice Description" className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md" />
                                <button onClick={() => handleAddItem('best_practices', newBestPractice)} className="mt-2 bg-indigo-600 text-white px-4 py-2 rounded-md">Add Best Practice</button>
                            </div>

                             <div>
                                <h3 className="text-xl font-semibold text-gray-800 mb-4">Manage Logging & Monitoring</h3>
                                 <div className="space-y-2 mb-4">
                                    {data.logging_monitoring.map(lm => <div key={lm.id} className="flex items-center justify-between"><span>{lm.name}</span><button onClick={() => handleDeleteItem('logging_monitoring', lm.id)} className="text-red-500">Delete</button></div>)}
                                </div>
                                <input type="text" value={newLoggingMonitoring.name} onChange={e => setNewLoggingMonitoring({ ...newLoggingMonitoring, name: e.target.value })} placeholder="New Item Name" className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md" />
                                <input type="text" value={newLoggingMonitoring.description} onChange={e => setNewLoggingMonitoring({ ...newLoggingMonitoring, description: e.target.value })} placeholder="New Item Description" className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md" />
                                <button onClick={() => handleAddItem('logging_monitoring', newLoggingMonitoring)} className="mt-2 bg-indigo-600 text-white px-4 py-2 rounded-md">Add Item</button>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

ReactDOM.render(<App />, document.getElementById('root'));