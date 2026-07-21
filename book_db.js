
const arrBooks = [
    {   id: 1,
         name: 'Book 1', 
         category: 'children', 
         price: 10.99, 
         isBorowed: false, 
         arrBorowes: [{date: '2023-01-01', clientId: 1},{date: '2023-01-02', clientId: 2 }]
    },
    {   id: 2, 
        name: 'Book 2', 
        category: 'adult', 
        price: 30.99, 
        isBorowed: true, 
        arrBorowes: [{date: '2026-01-01', clientId: 2},{date: '2023-07-02', clientId: 2 }]
    },
    {   id: 3, 
        name: 'Book 3', 
        category: 'adult', 
        price: 20.99, 
        isBorrowed: false, 
        arrBorowes: [{date: '2025-01-01', clientId: 1},{date: '2023-01-02', clientId: 2 }]
    }
];
export default arrBooks;