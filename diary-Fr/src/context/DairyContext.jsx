import { createContext, useState, useEffect } from 'react';

export const DairyContext = createContext();

export const DairyProvider = ({ children }) => {
  const [cattle, setCattle] = useState([]);
  const [milkRecords, setMilkRecords] = useState([]);
  const [products, setProducts] = useState([]);
  const [productInventory, setProductInventory] = useState([]);
  const [expenses, setExpenses] = useState([]);
  const [sales, setSales] = useState([]);
  const [healthRecords, setHealthRecords] = useState([]);
  const [qualityTests, setQualityTests] = useState([]);
  const [invoices, setInvoices] = useState([]);
  const [payments, setPayments] = useState([]);

  // Load data from localStorage on mount
  useEffect(() => {
    const savedCattle = localStorage.getItem('dairy_cattle');
    const savedRecords = localStorage.getItem('dairy_milkRecords');
    const savedProducts = localStorage.getItem('dairy_products');
    const savedInventory = localStorage.getItem('dairy_productInventory');
    const savedExpenses = localStorage.getItem('dairy_expenses');
    const savedSales = localStorage.getItem('dairy_sales');
    const savedHealth = localStorage.getItem('dairy_healthRecords');
    const savedQualityTests = localStorage.getItem('dairy_qualityTests');
    const savedInvoices = localStorage.getItem('dairy_invoices');
    const savedPayments = localStorage.getItem('dairy_payments');
    
    if (savedCattle) setCattle(JSON.parse(savedCattle));
    if (savedRecords) setMilkRecords(JSON.parse(savedRecords));
    if (savedProducts) setProducts(JSON.parse(savedProducts));
    if (savedInventory) setProductInventory(JSON.parse(savedInventory));
    if (savedExpenses) setExpenses(JSON.parse(savedExpenses));
    if (savedSales) setSales(JSON.parse(savedSales));
    if (savedHealth) setHealthRecords(JSON.parse(savedHealth));
    if (savedQualityTests) setQualityTests(JSON.parse(savedQualityTests));
    if (savedInvoices) setInvoices(JSON.parse(savedInvoices));
    if (savedPayments) setPayments(JSON.parse(savedPayments));
  }, []);

  // Save all data to localStorage
  useEffect(() => {
    localStorage.setItem('dairy_cattle', JSON.stringify(cattle));
  }, [cattle]);

  useEffect(() => {
    localStorage.setItem('dairy_milkRecords', JSON.stringify(milkRecords));
  }, [milkRecords]);

  useEffect(() => {
    localStorage.setItem('dairy_products', JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem('dairy_productInventory', JSON.stringify(productInventory));
  }, [productInventory]);

  useEffect(() => {
    localStorage.setItem('dairy_expenses', JSON.stringify(expenses));
  }, [expenses]);

  useEffect(() => {
    localStorage.setItem('dairy_sales', JSON.stringify(sales));
  }, [sales]);

  useEffect(() => {
    localStorage.setItem('dairy_healthRecords', JSON.stringify(healthRecords));
  }, [healthRecords]);

  useEffect(() => {
    localStorage.setItem('dairy_qualityTests', JSON.stringify(qualityTests));
  }, [qualityTests]);

  useEffect(() => {
    localStorage.setItem('dairy_invoices', JSON.stringify(invoices));
  }, [invoices]);

  useEffect(() => {
    localStorage.setItem('dairy_payments', JSON.stringify(payments));
  }, [payments]);

  // Cattle operations
  const addCattle = (animal) => {
    const newAnimal = {
      id: Date.now(),
      ...animal,
      dateAdded: new Date().toISOString(),
    };
    setCattle([...cattle, newAnimal]);
    return newAnimal.id;
  };

  const updateCattle = (id, updatedData) => {
    setCattle(cattle.map(animal => animal.id === id ? { ...animal, ...updatedData } : animal));
  };

  const deleteCattle = (id) => {
    setCattle(cattle.filter(animal => animal.id !== id));
    setMilkRecords(milkRecords.filter(record => record.cattleId !== id));
  };

  // Milk record operations
  const addMilkRecord = (record) => {
    const newRecord = {
      id: Date.now(),
      ...record,
      date: new Date().toISOString(),
    };
    setMilkRecords([...milkRecords, newRecord]);
  };

  const deleteMilkRecord = (id) => {
    setMilkRecords(milkRecords.filter(record => record.id !== id));
  };

  const getMilkRecordsByCattle = (cattleId) => {
    return milkRecords.filter(record => record.cattleId === cattleId);
  };

  // Analytics
  const getTotalMilkProduction = () => {
    return milkRecords.reduce((sum, record) => sum + (parseFloat(record.amount) || 0), 0);
  };

  const getTodayMilkProduction = () => {
    const today = new Date().toISOString().split('T')[0];
    return milkRecords
      .filter(record => record.date.split('T')[0] === today)
      .reduce((sum, record) => sum + (parseFloat(record.amount) || 0), 0);
  };

  const getAverageMilkPerCattle = () => {
    if (cattle.length === 0) return 0;
    const total = getTotalMilkProduction();
    return (total / cattle.length).toFixed(2);
  };

  // Product operations
  const addProduct = (product) => {
    const newProduct = {
      id: Date.now(),
      ...product,
      dateAdded: new Date().toISOString(),
    };
    setProducts([...products, newProduct]);
    return newProduct.id;
  };

  const updateProduct = (id, updatedData) => {
    setProducts(products.map(product => product.id === id ? { ...product, ...updatedData } : product));
  };

  const deleteProduct = (id) => {
    setProducts(products.filter(product => product.id !== id));
    setProductInventory(productInventory.filter(inv => inv.productId !== id));
  };

  // Product inventory operations
  const addInventoryRecord = (record) => {
    const newRecord = {
      id: Date.now(),
      ...record,
      date: new Date().toISOString(),
    };
    setProductInventory([...productInventory, newRecord]);
  };

  const deleteInventoryRecord = (id) => {
    setProductInventory(productInventory.filter(inv => inv.id !== id));
  };

  const getInventoryByProduct = (productId) => {
    return productInventory.filter(inv => inv.productId === productId);
  };

  const getProductQuantity = (productId) => {
    const records = getInventoryByProduct(productId);
    return records.reduce((total, inv) => {
      if (inv.type === 'produced') {
        return total + (parseFloat(inv.quantity) || 0);
      } else if (inv.type === 'sold') {
        return total - (parseFloat(inv.quantity) || 0);
      }
      return total;
    }, 0);
  };

  const getTotalProductionValue = () => {
    return products.reduce((sum, product) => {
      const quantity = getProductQuantity(product.id);
      return sum + (quantity * (parseFloat(product.pricePerUnit) || 0));
    }, 0);
  };

  const getTodayProduction = () => {
    const today = new Date().toISOString().split('T')[0];
    return productInventory
      .filter(inv => inv.type === 'produced' && inv.date.split('T')[0] === today)
      .reduce((sum, inv) => sum + (parseFloat(inv.quantity) || 0), 0);
  };

  // Expense operations
  const addExpense = (expense) => {
    const newExpense = {
      id: Date.now(),
      ...expense,
      date: new Date().toISOString(),
    };
    setExpenses([...expenses, newExpense]);
  };

  const deleteExpense = (id) => {
    setExpenses(expenses.filter(exp => exp.id !== id));
  };

  const getTotalExpenses = () => {
    return expenses.reduce((sum, exp) => sum + (parseFloat(exp.amount) || 0), 0);
  };

  const getTodayExpenses = () => {
    const today = new Date().toISOString().split('T')[0];
    return expenses
      .filter(exp => exp.date.split('T')[0] === today)
      .reduce((sum, exp) => sum + (parseFloat(exp.amount) || 0), 0);
  };

  const getExpensesByCategory = () => {
    return expenses.reduce((acc, exp) => {
      acc[exp.category] = (acc[exp.category] || 0) + parseFloat(exp.amount);
      return acc;
    }, {});
  };

  // Sales operations
  const addSale = (sale) => {
    const newSale = {
      id: Date.now(),
      ...sale,
      date: new Date().toISOString(),
    };
    setSales([...sales, newSale]);
  };

  const deleteSale = (id) => {
    setSales(sales.filter(sale => sale.id !== id));
  };

  const getTotalRevenue = () => {
    return sales.reduce((sum, sale) => sum + (parseFloat(sale.amount) || 0), 0);
  };

  const getTodayRevenue = () => {
    const today = new Date().toISOString().split('T')[0];
    return sales
      .filter(sale => sale.date.split('T')[0] === today)
      .reduce((sum, sale) => sum + (parseFloat(sale.amount) || 0), 0);
  };

  const getNetProfit = () => {
    return getTotalRevenue() - getTotalExpenses();
  };

  // Health records operations
  const addHealthRecord = (record) => {
    const newRecord = {
      id: Date.now(),
      ...record,
      date: new Date().toISOString(),
    };
    setHealthRecords([...healthRecords, newRecord]);
  };

  const deleteHealthRecord = (id) => {
    setHealthRecords(healthRecords.filter(rec => rec.id !== id));
  };

  const getHealthRecordsByCattle = (cattleId) => {
    return healthRecords.filter(rec => rec.cattleId === cattleId);
  };

  // Quality testing operations
  const addQualityTest = (test) => {
    const newTest = {
      id: Date.now(),
      ...test,
      date: new Date().toISOString(),
    };
    setQualityTests([...qualityTests, newTest]);
  };

  const deleteQualityTest = (id) => {
    setQualityTests(qualityTests.filter(test => test.id !== id));
  };

  const getQualityTestsByCattle = (cattleId) => {
    return qualityTests.filter(test => test.cattleId === cattleId);
  };

  const getAverageQuality = () => {
    if (qualityTests.length === 0) return null;
    const avgFat = qualityTests.reduce((sum, t) => sum + parseFloat(t.fatPercentage || 0), 0) / qualityTests.length;
    const avgProtein = qualityTests.reduce((sum, t) => sum + parseFloat(t.proteinPercentage || 0), 0) / qualityTests.length;
    return {
      avgFat: avgFat.toFixed(2),
      avgProtein: avgProtein.toFixed(2),
    };
  };

  // Invoice operations
  const createInvoice = (invoice) => {
    const newInvoice = {
      id: Date.now(),
      invoiceNumber: `INV-${Date.now()}`,
      ...invoice,
      status: 'pending',
      createdDate: new Date().toISOString(),
    };
    setInvoices([...invoices, newInvoice]);
    return newInvoice.id;
  };

  const updateInvoice = (id, updatedData) => {
    setInvoices(invoices.map(invoice => invoice.id === id ? { ...invoice, ...updatedData } : invoice));
  };

  const deleteInvoice = (id) => {
    setInvoices(invoices.filter(invoice => invoice.id !== id));
  };

  const getInvoiceById = (id) => {
    return invoices.find(invoice => invoice.id === id);
  };

  const getTotalPendingAmount = () => {
    return invoices
      .filter(inv => inv.status === 'pending')
      .reduce((sum, inv) => sum + (parseFloat(inv.totalAmount) || 0), 0);
  };

  const getInvoicesByStatus = (status) => {
    return invoices.filter(inv => inv.status === status);
  };

  // Payment operations
  const addPayment = (payment) => {
    const newPayment = {
      id: Date.now(),
      ...payment,
      date: new Date().toISOString(),
    };
    setPayments([...payments, newPayment]);
    
    // Update invoice status if fully paid
    if (payment.invoiceId) {
      const invoice = getInvoiceById(payment.invoiceId);
      if (invoice) {
        const totalPaid = payments
          .filter(p => p.invoiceId === payment.invoiceId)
          .reduce((sum, p) => sum + (parseFloat(p.amount) || 0), 0) + (parseFloat(payment.amount) || 0);
        
        if (totalPaid >= parseFloat(invoice.totalAmount)) {
          updateInvoice(payment.invoiceId, { status: 'paid' });
        } else {
          updateInvoice(payment.invoiceId, { status: 'partial' });
        }
      }
    }
    
    return newPayment.id;
  };

  const deletePayment = (id) => {
    const payment = payments.find(p => p.id === id);
    setPayments(payments.filter(p => p.id !== id));
    
    // Update invoice status
    if (payment && payment.invoiceId) {
      const invoice = getInvoiceById(payment.invoiceId);
      if (invoice) {
        const totalPaid = payments
          .filter(p => p.invoiceId === payment.invoiceId && p.id !== id)
          .reduce((sum, p) => sum + (parseFloat(p.amount) || 0), 0);
        
        if (totalPaid === 0) {
          updateInvoice(payment.invoiceId, { status: 'pending' });
        } else if (totalPaid < parseFloat(invoice.totalAmount)) {
          updateInvoice(payment.invoiceId, { status: 'partial' });
        }
      }
    }
  };

  const getPaymentsByInvoice = (invoiceId) => {
    return payments.filter(payment => payment.invoiceId === invoiceId);
  };

  const getTotalPayments = () => {
    return payments.reduce((sum, payment) => sum + (parseFloat(payment.amount) || 0), 0);
  };

  const getTodayPayments = () => {
    const today = new Date().toISOString().split('T')[0];
    return payments
      .filter(payment => payment.date.split('T')[0] === today)
      .reduce((sum, payment) => sum + (parseFloat(payment.amount) || 0), 0);
  };

  const getPaymentsByMethod = () => {
    return payments.reduce((acc, payment) => {
      acc[payment.method] = (acc[payment.method] || 0) + parseFloat(payment.amount);
      return acc;
    }, {});
  };

  return (
    <DairyContext.Provider value={{
      cattle,
      milkRecords,
      products,
      productInventory,
      expenses,
      sales,
      healthRecords,
      qualityTests,
      invoices,
      payments,
      addCattle,
      updateCattle,
      deleteCattle,
      addMilkRecord,
      deleteMilkRecord,
      getMilkRecordsByCattle,
      getTotalMilkProduction,
      getTodayMilkProduction,
      getAverageMilkPerCattle,
      addProduct,
      updateProduct,
      deleteProduct,
      addInventoryRecord,
      deleteInventoryRecord,
      getInventoryByProduct,
      getProductQuantity,
      getTotalProductionValue,
      getTodayProduction,
      addExpense,
      deleteExpense,
      getTotalExpenses,
      getTodayExpenses,
      getExpensesByCategory,
      addSale,
      deleteSale,
      getTotalRevenue,
      getTodayRevenue,
      getNetProfit,
      addHealthRecord,
      deleteHealthRecord,
      getHealthRecordsByCattle,
      addQualityTest,
      deleteQualityTest,
      getQualityTestsByCattle,
      getAverageQuality,
      createInvoice,
      updateInvoice,
      deleteInvoice,
      getInvoiceById,
      getTotalPendingAmount,
      getInvoicesByStatus,
      addPayment,
      deletePayment,
      getPaymentsByInvoice,
      getTotalPayments,
      getTodayPayments,
      getPaymentsByMethod,
    }}>
      {children}
    </DairyContext.Provider>
  );
};
