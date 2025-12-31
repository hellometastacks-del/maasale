function renderTable() {
    const tbody = document.getElementById('productTableBody');
    tbody.innerHTML = '';

    Object.values(products).forEach(product => {
        // Calculate price display (e.g., "₹120 - ₹2500")
        let priceDisplay = 'N/A';
        if (product.variants) {
            const prices = Object.values(product.variants);
            const minPrice = Math.min(...prices);
            const maxPrice = Math.max(...prices);
            priceDisplay = `₹${minPrice} - ₹${maxPrice}`;
        } else if (product.price) {
            priceDisplay = `₹${product.price}`;
        }

        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td><img src="${product.imageSrc}" alt="${product.name}" class="thumbnail"></td>
            <td>${product.name}</td>
            <td>${priceDisplay}</td>
            <td>
                <button class="btn btn-edit" onclick="editProduct('${product.id}')">Edit</button>
                <button class="btn btn-delete" onclick="deleteProduct('${product.id}')">Delete</button>
            </td>
        `;
        tbody.appendChild(tr);
    });
}

function openModal(id = null) {
    const modal = document.getElementById('productModal');
    const title = document.getElementById('modalTitle');
    const form = document.getElementById('productForm');

    modal.classList.add('active');

    // Clear variants
    document.getElementById('variants-container').innerHTML = '';

    if (id) {
        const product = products[id];
        title.innerText = 'Edit Product';
        document.getElementById('productId').value = product.id;
        document.getElementById('name').value = product.name;
        document.getElementById('description').value = product.description;
        document.getElementById('imageSrc').value = product.imageSrc;

        if (product.imageSrc) {
            document.getElementById('imagePreview').src = product.imageSrc;
            document.getElementById('imagePreview').style.display = 'block';
        } else {
            document.getElementById('imagePreview').style.display = 'none';
        }

        // Populate variants
        if (product.variants) {
            // Sort keys if possible or just iterate
            Object.entries(product.variants).forEach(([weight, price]) => {
                addVariantRow(weight, price);
            });
        }
    } else {
        title.innerText = 'Add New Product';
        form.reset();
        document.getElementById('productId').value = '';
        document.getElementById('imagePreview').style.display = 'none';
        addVariantRow('200g', ''); // Default row
    }
}

function addVariantRow(weight = '', price = '') {
    const container = document.getElementById('variants-container');
    const div = document.createElement('div');
    div.classList.add('variant-row');
    div.style.display = 'flex';
    div.style.gap = '10px';
    div.style.marginBottom = '5px';
    div.style.alignItems = 'center';

    div.innerHTML = `
        <input type="text" placeholder="Weight (e.g. 200g)" class="variant-weight" value="${weight}" required style="flex: 1;">
        <input type="number" placeholder="Price" class="variant-price" value="${price}" required style="flex: 1;">
        <button type="button" class="btn btn-delete" onclick="this.parentElement.remove()" style="padding: 0.5rem; height: 100%;">&times;</button>
    `;
    container.appendChild(div);
}

function handleImageUpload(input) {
    if (input.files && input.files[0]) {
        const reader = new FileReader();
        reader.onload = function (e) {
            document.getElementById('imageSrc').value = e.target.result;
            document.getElementById('imagePreview').src = e.target.result;
            document.getElementById('imagePreview').style.display = 'block';
        }
        reader.readAsDataURL(input.files[0]);
    }
}

function closeModal() {
    document.getElementById('productModal').classList.remove('active');
}

function handleFormSubmit(event) {
    event.preventDefault();

    const id = document.getElementById('productId').value;
    const name = document.getElementById('name').value;
    const description = document.getElementById('description').value;
    const imageSrc = document.getElementById('imageSrc').value;

    const variants = {};
    document.querySelectorAll('.variant-row').forEach(row => {
        const weight = row.querySelector('.variant-weight').value.trim();
        const price = parseInt(row.querySelector('.variant-price').value);
        if (weight && !isNaN(price)) {
            variants[weight] = price;
        }
    });

    if (Object.keys(variants).length === 0) {
        alert("Please add at least one variant.");
        return;
    }

    if (id) {
        // Edit existing
        products[id] = { ...products[id], name, description, imageSrc, variants };
        delete products[id].price; // Ensure old price field is gone
    } else {
        // Add new
        const newId = 'p' + (Object.keys(products).length + 1) + Date.now();
        products[newId] = { id: newId, name, description, imageSrc, variants };
    }

    saveAndRefresh();
    closeModal();
}

function editProduct(id) {
    openModal(id);
}

function deleteProduct(id) {
    if (confirm('Are you sure you want to delete this product?')) {
        delete products[id];
        saveAndRefresh();
    }
}

function saveAndRefresh() {
    try {
        localStorage.setItem('products', JSON.stringify(products));
        renderTable();
    } catch (e) {
        if (e.name === 'QuotaExceededError' || e.name === 'NS_ERROR_DOM_QUOTA_REACHED') {
            alert("Storage Limit Exceeded! The image might be too large. Please try a smaller image or fewer products.");
        } else {
            alert("Error saving data: " + e.message);
        }
        console.error("Save error:", e);
    }
}

// Initial Render
renderTable();

// Close modal when clicking outside
window.onclick = function (event) {
    const modal = document.getElementById('productModal');
    if (event.target == modal) {
        closeModal();
    }
}
