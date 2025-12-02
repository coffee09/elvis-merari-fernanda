document.addEventListener('DOMContentLoaded', () => {
    // Cargar todos los datos al inicio por defecto
    cargarDatos('./MOCK_DATA.json');
});

function cargarDatos(url) {
    const contenedor = document.getElementById('contenedor-tabla');
    contenedor.innerHTML = '<p>Cargando datos...</p>';

    fetch(url)
        .then(response => {
            if (!response.ok) throw new Error("Error en la petición");
            return response.json();
        })
        .then(data => {
            renderizarTabla(data);
        })
        .catch(error => {
            console.error(error);
            contenedor.innerHTML = `<p style="color: red;">Error: ${error.message}</p>`;
        });
}

function renderizarTabla(data) {
    const contenedor = document.getElementById('contenedor-tabla');
    
    if (!data || data.length === 0) {
        contenedor.innerHTML = '<p>No se encontraron resultados para este filtro.</p>';
        return;
    }

    const table = document.createElement('table');
    const thead = document.createElement('thead');
    const tbody = document.createElement('tbody');
    
    // Generar encabezados automáticamente según las claves del JSON
    const headers = Object.keys(data[0]);
    const headerRow = document.createElement('tr');
    headers.forEach(header => {
        const th = document.createElement('th');
        th.textContent = header.toUpperCase();
        headerRow.appendChild(th);
    });
    thead.appendChild(headerRow);

    // Generar filas
    data.forEach(item => {
        const row = document.createElement('tr');
        headers.forEach(header => {
            const td = document.createElement('td');
            td.textContent = item[header];
            row.appendChild(td);
        });
        tbody.appendChild(row);
    });

    table.appendChild(thead);
    table.appendChild(tbody);
    
    contenedor.innerHTML = '';
    contenedor.appendChild(table);
}