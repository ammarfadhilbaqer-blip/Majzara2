import React, { useState } from 'react';
import type { Page, Animal, ProcessingRecord, InventoryItem, Order, OrderItem, OrderStatus, VaccinationRecord } from './types';
import { AnimalStatus } from './types';
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import Livestock from './pages/Livestock';
import Processing from './pages/Processing';
import Inventory from './pages/Inventory';
import Orders from './pages/Orders';
import Accounting from './pages/Accounting';
import GoogleCloud from './pages/GoogleCloud';
import Vaccinations from './pages/Vaccinations';
import Invoicing from './pages/Invoicing';
import Login from './pages/Login';

// --- MOCK DATA (Centralized) ---

const mockLivestockData: Animal[] = [
  { id: '1', tagId: 'A-0123', species: 'بقر', weight: 450, source: 'مزرعة الشمال', arrivalDate: '2024-07-25', status: AnimalStatus.InPen, breed: 'هولشتاين', birthDate: '2022-01-15', vaccinationRecords: [{id: 'vac1', date: '2024-07-01', vaccine: 'لقاح الحمى القلاعية', administeredBy: 'د. علي'}] },
  { id: '2', tagId: 'S-8871', species: 'غنم', weight: 60, source: 'مستورد', arrivalDate: '2024-07-26', status: AnimalStatus.InPen, breed: 'عواسي', birthDate: '2023-03-20', vaccinationRecords: [] },
  { id: '3', tagId: 'A-0124', species: 'بقر', weight: 510, source: 'مزرعة الشمال', arrivalDate: '2024-07-25', status: AnimalStatus.Quarantined, breed: 'براهمان', birthDate: '2021-11-10' },
  { id: '4', tagId: 'C-3345', species: 'جمل', weight: 700, source: 'سوق الإبل', arrivalDate: '2024-07-22', status: AnimalStatus.Processed, breed: 'مجاهيم', birthDate: '2019-05-01' },
  { id: '5', tagId: 'S-8872', species: 'غنم', weight: 55, source: 'مستورد', arrivalDate: '2024-07-26', status: AnimalStatus.InPen, breed: 'عربي', birthDate: '2023-04-02', vaccinationRecords: [{id: 'vac2', date: '2024-07-10', vaccine: 'لقاح الجدري', administeredBy: 'فني المختبر'}] },
  { id: '6', tagId: 'A-0120', species: 'بقر', weight: 450, source: 'مزرعة الجنوب', arrivalDate: '2024-07-20', status: AnimalStatus.Processed },
  { id: '7', tagId: 'S-8860', species: 'غنم', weight: 45, source: 'مستورد', arrivalDate: '2024-07-21', status: AnimalStatus.Processed },
];

const mockProcessingLogData: ProcessingRecord[] = [
  { id: '1', animalTagId: 'A-0120', processingDate: '2024-07-28', butcher: 'أحمد محمود', carcassWeight: 280, yield: 62.2 },
  { id: '2', animalTagId: 'S-8860', processingDate: '2024-07-28', butcher: 'علي حسن', carcassWeight: 25, yield: 55.5 },
  { id: '4', animalTagId: 'C-3345', processingDate: '2024-07-27', butcher: 'أحمد محمود', carcassWeight: 410, yield: 58.6 },
];

const mockInventoryData: InventoryItem[] = [
  { id: '1', name: 'لحم بقر', quantity: 150, unit: 'كجم', storageLocation: 'ثلاجة #1', lastUpdated: '2024-07-28' },
  { id: '2', name: 'لحم غنم', quantity: 80, unit: 'كجم', storageLocation: 'ثلاجة #3', lastUpdated: '2024-07-28' },
  { id: '3', name: 'لحم جمل', quantity: 30, unit: 'كجم', storageLocation: 'مجمد #1', lastUpdated: '2024-07-27' },
];

const mockOrdersData: Order[] = [
    { id: 'ORD-001', customer: 'مطعم الأصالة', orderDate: '2024-07-28', items: [{ name: 'لحم بقر', quantity: 10, unitPrice: 15000, total: 150000 }], status: 'تم التوصيل' as OrderStatus, total: 150000 },
    { id: 'ORD-002', customer: 'هايبر ماركت', orderDate: '2024-07-28', items: [{ name: 'لحم غنم', quantity: 20, unitPrice: 12000, total: 240000 }], status: 'تم الشحن' as OrderStatus, total: 240000 },
    { id: 'ORD-003', customer: 'محمد علي', orderDate: '2024-07-27', items: [{ name: 'لحم غنم', quantity: 3, unitPrice: 15000, total: 45000 }], status: 'قيد التجهيز' as OrderStatus, total: 45000 },
];

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>('dashboard');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loginError, setLoginError] = useState('');

  // Centralized state management
  const [livestock, setLivestock] = useState<Animal[]>(mockLivestockData);
  const [processingLog, setProcessingLog] = useState<ProcessingRecord[]>(mockProcessingLogData);
  const [inventory, setInventory] = useState<InventoryItem[]>(mockInventoryData);
  const [orders, setOrders] = useState<Order[]>(mockOrdersData);
  
    // --- AUTHENTICATION HANDLERS ---
  const handleLogin = (username, password) => {
    // NOTE: In a real application, this should be an API call to a secure backend.
    // Storing credentials in the frontend is insecure.
    if (username === 'admin' && password === 'password123') {
        setIsLoggedIn(true);
        setLoginError('');
        setCurrentPage('dashboard'); // Reset to dashboard on login
    } else {
        setLoginError('اسم المستخدم أو كلمة المرور غير صحيحة.');
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
  };
  
  // --- Integrated State Handlers ---

  // LIVESTOCK
  const handleAddAnimal = (newAnimalData: Omit<Animal, 'id'>) => {
    const newAnimal = { ...newAnimalData, id: crypto.randomUUID() };
    setLivestock(prev => [newAnimal, ...prev]);
  };
  const handleUpdateAnimal = (updatedAnimal: Animal) => {
    setLivestock(prev => prev.map(a => a.id === updatedAnimal.id ? updatedAnimal : a));
  };
  const handleDeleteAnimal = (animalId: string) => {
    setLivestock(prev => prev.filter(a => a.id !== animalId));
  };
  
  // VACCINATIONS (managed via livestock state)
  const handleAddVaccination = (animalId: string, newRecordData: Omit<VaccinationRecord, 'id'>) => {
    const newRecord = { ...newRecordData, id: crypto.randomUUID() };
    setLivestock(prev => prev.map(animal => 
      animal.id === animalId 
        ? { ...animal, vaccinationRecords: [...(animal.vaccinationRecords || []), newRecord] }
        : animal
    ));
  };
  const handleUpdateVaccination = (animalId: string, updatedRecord: VaccinationRecord) => {
     setLivestock(prev => prev.map(animal => 
      animal.id === animalId 
        ? { ...animal, vaccinationRecords: (animal.vaccinationRecords || []).map(v => v.id === updatedRecord.id ? updatedRecord : v) }
        : animal
    ));
  };
  const handleDeleteVaccination = (animalId: string, recordId: string) => {
    setLivestock(prev => prev.map(animal => 
      animal.id === animalId 
        ? { ...animal, vaccinationRecords: (animal.vaccinationRecords || []).filter(v => v.id !== recordId) }
        : animal
    ));
  };


  // PROCESSING
  const handleAddProcessingRecord = (newRecordData: Omit<ProcessingRecord, 'id'>) => {
    const newRecord = { ...newRecordData, id: crypto.randomUUID() };
    setProcessingLog(prev => [newRecord, ...prev]);

    setLivestock(prev => prev.map(animal => 
      animal.tagId === newRecord.animalTagId ? { ...animal, status: AnimalStatus.Processed } : animal
    ));

    const animal = livestock.find(a => a.tagId === newRecord.animalTagId);
    if (animal) {
      const inventoryItemName = `لحم ${animal.species}`;
      setInventory(prev => {
        const existingItem = prev.find(item => item.name === inventoryItemName);
        if (existingItem) {
          return prev.map(item => 
            item.name === inventoryItemName 
              ? { ...item, quantity: item.quantity + newRecord.carcassWeight, lastUpdated: new Date().toISOString().split('T')[0] } 
              : item
          );
        } else {
          return [...prev, { id: crypto.randomUUID(), name: inventoryItemName, quantity: newRecord.carcassWeight, unit: 'كجم', storageLocation: 'ثلاجة المعالجة', lastUpdated: new Date().toISOString().split('T')[0] }];
        }
      });
    }
  };
  const handleDeleteProcessingRecord = (recordId: string) => {
    const recordToDelete = processingLog.find(r => r.id === recordId);
    if (!recordToDelete) return;
    
    setProcessingLog(prev => prev.filter(r => r.id !== recordId));

    const animal = livestock.find(a => a.tagId === recordToDelete.animalTagId);
    if (animal) {
      const inventoryItemName = `لحم ${animal.species}`;
      setInventory(prev => prev.map(item => 
        item.name === inventoryItemName 
          ? { ...item, quantity: Math.max(0, item.quantity - recordToDelete.carcassWeight), lastUpdated: new Date().toISOString().split('T')[0] }
          : item
      ));
    }
  };
  const handleUpdateProcessingRecord = (updatedRecord: ProcessingRecord) => {
    const originalRecord = processingLog.find(r => r.id === updatedRecord.id);
    if (!originalRecord) return;

    const weightDifference = updatedRecord.carcassWeight - originalRecord.carcassWeight;
    setProcessingLog(prev => prev.map(r => r.id === updatedRecord.id ? updatedRecord : r));
    
    const animal = livestock.find(a => a.tagId === updatedRecord.animalTagId);
     if (animal) {
        const inventoryItemName = `لحم ${animal.species}`;
        setInventory(prev => prev.map(item => 
            item.name === inventoryItemName
            ? { ...item, quantity: Math.max(0, item.quantity + weightDifference), lastUpdated: new Date().toISOString().split('T')[0] }
            : item
        ));
    }
  };

  // INVENTORY (Manual Adjustments)
  const handleAddInventoryItem = (newItemData: Omit<InventoryItem, 'id'>) => {
      setInventory(prev => [{...newItemData, id: crypto.randomUUID()}, ...prev]);
  };
  const handleUpdateInventoryItem = (updatedItem: InventoryItem) => {
      setInventory(prev => prev.map(i => i.id === updatedItem.id ? updatedItem : i));
  };
  const handleDeleteInventoryItem = (itemId: string) => {
      setInventory(prev => prev.filter(i => i.id !== itemId));
  };

  // ORDERS
  const handleAddOrder = (newOrderData: Omit<Order, 'id'>) => {
     const newIdNumber = Math.max(0, ...orders.map(o => parseInt(o.id.split('-')[1]))) + 1;
     const newId = `ORD-${String(newIdNumber).padStart(3, '0')}`;
     const newOrder = { ...newOrderData, id: newId };
     setOrders(prev => [newOrder, ...prev]);

     if (newOrder.status === 'قيد التجهيز') {
        let tempInventory = [...inventory];
        newOrder.items.forEach(orderItem => {
            tempInventory = tempInventory.map(invItem => 
                invItem.name === orderItem.name 
                ? { ...invItem, quantity: Math.max(0, invItem.quantity - orderItem.quantity) }
                : invItem
            );
        });
        setInventory(tempInventory);
     }
  };
  const handleDeleteOrder = (orderId: string) => {
    const order = orders.find(o => o.id === orderId);
    if (!order) return;

    if (order.status === 'قيد التجهيز' || order.status === 'قيد الانتظار') {
        let tempInventory = [...inventory];
        order.items.forEach(orderItem => {
            tempInventory = tempInventory.map(invItem => 
                invItem.name === orderItem.name 
                ? { ...invItem, quantity: invItem.quantity + orderItem.quantity }
                : invItem
            );
        });
        setInventory(tempInventory);
    }
    setOrders(prev => prev.filter(o => o.id !== orderId));
  };
  const handleUpdateOrder = (updatedOrder: Order) => {
    const originalOrder = orders.find(o => o.id === updatedOrder.id);
    if (!originalOrder) return;

    let tempInventory = [...inventory];
    const isOriginalActive = originalOrder.status === 'قيد التجهيز';
    const isUpdateActive = updatedOrder.status === 'قيد التجهيز';

    // Revert original quantities if it was active
    if (isOriginalActive) {
      originalOrder.items.forEach(item => {
        tempInventory = tempInventory.map(inv => inv.name === item.name ? { ...inv, quantity: inv.quantity + item.quantity } : inv);
      });
    }

    // Deduct new quantities if update is active
    if (isUpdateActive) {
      updatedOrder.items.forEach(item => {
        tempInventory = tempInventory.map(inv => inv.name === item.name ? { ...inv, quantity: Math.max(0, inv.quantity - item.quantity) } : inv);
      });
    }

    setInventory(tempInventory);
    setOrders(prev => prev.map(o => o.id === updatedOrder.id ? updatedOrder : o));
  };
  const handleUpdateOrderStatus = (orderId: string, newStatus: OrderStatus) => {
    const order = orders.find(o => o.id === orderId);
    if (!order) return;
    const oldStatus = order.status;

    let inventoryChanges: ((inv: InventoryItem[]) => InventoryItem[])[] = [];

    // Moving from active to cancelled -> Return stock
    if (oldStatus === 'قيد التجهيز' && newStatus === 'ملغي') {
        inventoryChanges.push(inv => {
            let tempInv = [...inv];
            order.items.forEach(item => {
                tempInv = tempInv.map(invItem => invItem.name === item.name ? {...invItem, quantity: invItem.quantity + item.quantity} : invItem);
            });
            return tempInv;
        });
    }
    // Moving from pending to processing -> Deduct stock
    else if (oldStatus === 'قيد الانتظار' && newStatus === 'قيد التجهيز') {
        inventoryChanges.push(inv => {
            let tempInv = [...inv];
            order.items.forEach(item => {
                tempInv = tempInv.map(invItem => invItem.name === item.name ? {...invItem, quantity: Math.max(0, invItem.quantity - item.quantity)} : invItem);
            });
            return tempInv;
        });
    }
    
    if (inventoryChanges.length > 0) {
        setInventory(prev => inventoryChanges.reduce((currentInv, change) => change(currentInv), prev));
    }
    
    setOrders(prev => prev.map(o => o.id === orderId ? { ...o, status: newStatus } : o));
  };


  const renderContent = () => {
    switch (currentPage) {
      case 'dashboard':
        return <Dashboard />;
      case 'livestock':
        return <Livestock 
          livestock={livestock}
          onAdd={handleAddAnimal}
          onUpdate={handleUpdateAnimal}
          onDelete={handleDeleteAnimal}
        />;
      case 'processing':
        return <Processing 
          processingLog={processingLog}
          livestock={livestock}
          onAdd={handleAddProcessingRecord}
          onUpdate={handleUpdateProcessingRecord}
          onDelete={handleDeleteProcessingRecord}
        />;
      case 'inventory':
        return <Inventory 
          inventory={inventory}
          onAdd={handleAddInventoryItem}
          onUpdate={handleUpdateInventoryItem}
          onDelete={handleDeleteInventoryItem}
        />;
      case 'orders':
        return <Orders
          orders={orders}
          inventory={inventory}
          onAdd={handleAddOrder}
          onUpdate={handleUpdateOrder}
          onDelete={handleDeleteOrder}
          onStatusChange={handleUpdateOrderStatus}
        />;
      case 'accounting':
        return <Accounting />;
      case 'vaccinations':
        return <Vaccinations 
          livestock={livestock}
          onAddVaccination={handleAddVaccination}
          onUpdateVaccination={handleUpdateVaccination}
          onDeleteVaccination={handleDeleteVaccination}
        />;
      case 'invoicing':
        return <Invoicing />;
      case 'google-cloud':
        return <GoogleCloud 
          livestock={livestock}
          processingLog={processingLog}
          inventory={inventory}
          orders={orders}
        />;
      default:
        return <Dashboard />;
    }
  };

  if (!isLoggedIn) {
    return <Login onLogin={handleLogin} error={loginError} />;
  }

  return (
    <div className="bg-gray-100 min-h-screen flex">
      <Sidebar currentPage={currentPage} setCurrentPage={setCurrentPage} onLogout={handleLogout} />
      <main className="flex-1 p-8 overflow-y-auto print:p-4 print:overflow-visible">
        {renderContent()}
      </main>
    </div>
  );
};

export default App;