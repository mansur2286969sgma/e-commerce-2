const API = '/api';
let productsCache = [];

// Simple fetch helper
async function request(path, options = {}) {
  const res = await fetch(API + path, {
    headers: { 'Content-Type': 'application/json' },
    ...options
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || 'Request failed');
  return data;
}

function showNotice(message, isError = false) {
  const box = document.getElementById('noticeBox');
  box.textContent = message;
  box.className = isError ? 'notice-box error' : 'notice-box';
  box.style.display = 'block';
  setTimeout(() => { box.style.display = 'none'; }, 3500);
}

// Tab switching
document.querySelectorAll('.tab').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.tab, .panel').forEach((el) => el.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById(btn.dataset.tab).classList.add('active');
  });
});

// Load all data
async function loadAll() {
  try {
    const [health, customers, employees, products, orders] = await Promise.all([
      request('/health'),
      request('/customers'),
      request('/employees'),
      request('/products'),
      request('/orders')
    ]);

    document.getElementById('healthStatus').textContent = health.success ? 'API Online' : 'Offline';
    productsCache = products.data;

    renderOrderDropdowns(customers.data, products.data);
    renderOrders(orders.data);
    renderProducts(products.data);
    renderCustomers(customers.data);
    renderEmployees(employees.data);
  } catch (err) {
    document.getElementById('healthStatus').textContent = 'Offline';
    showNotice(err.message, true);
  }
}

// --- ORDERS ---
function renderOrderDropdowns(customers, products) {
  const custSelect = document.getElementById('orderCustomer');
  custSelect.innerHTML = '<option value="">Select customer...</option>' +
    customers.map((c) => `<option value="${c._id}">${c.name}</option>`).join('');

  const prodSelect = document.getElementById('orderProduct');
  prodSelect.innerHTML = '<option value="">Select product...</option>' +
    products.map((p) => `<option value="${p._id}">${p.name} ($${p.price} | stock: ${p.stock})</option>`).join('');

  updateEstimatedTotal();
}

function updateEstimatedTotal() {
  const prodId = document.getElementById('orderProduct').value;
  const qty = Number(document.getElementById('orderQty').value) || 0;
  const prod = productsCache.find((p) => p._id === prodId);
  const total = prod ? prod.price * qty : 0;
  document.getElementById('orderTotal').textContent = `$${total.toFixed(2)}`;
}

document.getElementById('orderProduct').addEventListener('change', updateEstimatedTotal);
document.getElementById('orderQty').addEventListener('input', updateEstimatedTotal);

document.getElementById('orderForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  try {
    await request('/orders', {
      method: 'POST',
      body: JSON.stringify({
        customerId: document.getElementById('orderCustomer').value,
        items: [{
          productId: document.getElementById('orderProduct').value,
          quantity: Number(document.getElementById('orderQty').value)
        }]
      })
    });
    showNotice('Order placed');
    e.target.reset();
    loadAll();
  } catch (err) {
    showNotice(err.message, true);
  }
});

function renderOrders(orders) {
  document.getElementById('ordersBody').innerHTML = orders.map((o) => `
    <tr>
      <td>${o.customer?.name || 'Deleted'}</td>
      <td>${o.items.map((i) => `${i.productName} x${i.quantity}`).join(', ')}</td>
      <td>$${o.totalAmount.toFixed(2)}</td>
      <td>
        <select onchange="changeOrderStatus('${o._id}', this.value)">
          ${['Pending', 'Processing', 'Completed', 'Cancelled'].map((s) =>
            `<option value="${s}" ${o.status === s ? 'selected' : ''}>${s}</option>`
          ).join('')}
        </select>
      </td>
      <td><button class="btn-danger" onclick="removeItem('/orders/${o._id}')">Delete</button></td>
    </tr>
  `).join('');
}

async function changeOrderStatus(id, status) {
  try {
    await request(`/orders/${id}/status`, { method: 'PATCH', body: JSON.stringify({ status }) });
    showNotice(`Order status updated to ${status}`);
    loadAll();
  } catch (err) {
    showNotice(err.message, true);
  }
}

// --- PRODUCTS ---
document.getElementById('productForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  try {
    await request('/products', {
      method: 'POST',
      body: JSON.stringify({
        name: document.getElementById('prodName').value,
        category: document.getElementById('prodCategory').value || 'General',
        price: Number(document.getElementById('prodPrice').value),
        stock: Number(document.getElementById('prodStock').value)
      })
    });
    showNotice('Product added');
    e.target.reset();
    loadAll();
  } catch (err) {
    showNotice(err.message, true);
  }
});

function renderProducts(products) {
  document.getElementById('productsBody').innerHTML = products.map((p) => `
    <tr>
      <td>${p.name}</td>
      <td>${p.category}</td>
      <td>$${p.price.toFixed(2)}</td>
      <td>
        ${p.stock}
        <button class="btn-light" onclick="adjustStock('${p._id}', 1)">+1</button>
        <button class="btn-light" onclick="adjustStock('${p._id}', -1)">-1</button>
      </td>
      <td><button class="btn-danger" onclick="removeItem('/products/${p._id}')">Delete</button></td>
    </tr>
  `).join('');
}

async function adjustStock(id, adjustment) {
  try {
    await request(`/products/${id}/inventory`, {
      method: 'PATCH',
      body: JSON.stringify({ adjustment })
    });
    loadAll();
  } catch (err) {
    showNotice(err.message, true);
  }
}

// --- CUSTOMERS ---
document.getElementById('customerForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  try {
    await request('/customers', {
      method: 'POST',
      body: JSON.stringify({
        name: document.getElementById('custName').value,
        email: document.getElementById('custEmail').value,
        phone: document.getElementById('custPhone').value,
        address: document.getElementById('custAddress').value
      })
    });
    showNotice('Customer added');
    e.target.reset();
    loadAll();
  } catch (err) {
    showNotice(err.message, true);
  }
});

function renderCustomers(customers) {
  document.getElementById('customersBody').innerHTML = customers.map((c) => `
    <tr>
      <td>${c.name}</td>
      <td>${c.email}</td>
      <td>${c.phone || '-'}</td>
      <td>${c.address || '-'}</td>
      <td><button class="btn-danger" onclick="removeItem('/customers/${c._id}')">Delete</button></td>
    </tr>
  `).join('');
}

// --- EMPLOYEES ---
document.getElementById('employeeForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  try {
    await request('/employees', {
      method: 'POST',
      body: JSON.stringify({
        name: document.getElementById('empName').value,
        email: document.getElementById('empEmail').value,
        role: document.getElementById('empRole').value,
        department: document.getElementById('empDept').value || 'Sales'
      })
    });
    showNotice('Employee added');
    e.target.reset();
    loadAll();
  } catch (err) {
    showNotice(err.message, true);
  }
});

function renderEmployees(employees) {
  document.getElementById('employeesBody').innerHTML = employees.map((emp) => `
    <tr>
      <td>${emp.name}</td>
      <td>${emp.email}</td>
      <td>${emp.role}</td>
      <td>${emp.department}</td>
      <td><button class="btn-danger" onclick="removeItem('/employees/${emp._id}')">Delete</button></td>
    </tr>
  `).join('');
}

// Generic delete
async function removeItem(path) {
  try {
    await request(path, { method: 'DELETE' });
    showNotice('Deleted');
    loadAll();
  } catch (err) {
    showNotice(err.message, true);
  }
}

loadAll();
