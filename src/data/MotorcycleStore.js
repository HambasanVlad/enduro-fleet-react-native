// "View model"-ul aplicației: ține lista de motociclete în memorie
// și singurul loc din care lista se poate modifica.
//
// Fiecare operație atinge DOAR elementul afectat:
//   add    -> adaugă un singur obiect la final
//   update -> înlocuiește un singur obiect, pe aceeași poziție, cu același id
//   remove -> primește DOAR id-ul și scoate acel obiect
// Celelalte obiecte rămân exact aceleași (aceeași referință), așa că
// rândurile lor din listă nu se redesenează.

import { createContext, useCallback, useContext, useMemo, useReducer } from 'react';

const sampleData = [
  { id: 1, model: 'KTM 300 EXC', vinNumber: 'VBKEXC300N0000001', engineHours: 145.5, oilHours: 4, pistonHours: 32, issues: '' },
  { id: 2, model: 'KTM 250 EXC', vinNumber: 'VBKEXC250N0000002', engineHours: 210, oilHours: 11.5, pistonHours: 85, issues: 'Clutch slipping on steep climbs.' },
  { id: 3, model: 'KTM 350 EXC-F', vinNumber: 'VBKEXC350N0000003', engineHours: 62, oilHours: 9, pistonHours: 62, issues: '' },
  { id: 4, model: 'Husqvarna TE 300', vinNumber: 'VBKTE300N00000004', engineHours: 98, oilHours: 2, pistonHours: 18, issues: 'Front brake lever is loose.' },
  { id: 5, model: 'Husqvarna TE 250', vinNumber: 'VBKTE250N00000005', engineHours: 30, oilHours: 6, pistonHours: 30, issues: '' },
];

const initialState = {
  motorcycles: sampleData,
  nextId: 6,
};

// Reducer = funcție care primește starea veche + o acțiune și întoarce starea nouă.
function reducer(state, action) {
  switch (action.type) {
    case 'add': {
      const created = { ...action.motorcycle, id: state.nextId };
      return { motorcycles: [...state.motorcycles, created], nextId: state.nextId + 1 };
    }
    case 'update': {
      const updated = action.motorcycle;
      return {
        ...state,
        motorcycles: state.motorcycles.map((m) => (m.id === updated.id ? updated : m)),
      };
    }
    case 'remove': {
      return {
        ...state,
        motorcycles: state.motorcycles.filter((m) => m.id !== action.id),
      };
    }
    default:
      return state;
  }
}

const MotorcycleContext = createContext(null);

// Învelește toată aplicația (vezi src/app/_layout.js), ca toate ecranele
// să folosească ACEEAȘI listă.
export function MotorcycleProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  const add = useCallback((motorcycle) => dispatch({ type: 'add', motorcycle }), []);
  const update = useCallback((motorcycle) => dispatch({ type: 'update', motorcycle }), []);
  const remove = useCallback((id) => dispatch({ type: 'remove', id }), []);

  const value = useMemo(
    () => ({
      motorcycles: state.motorcycles,
      add,
      update,
      remove,
      find: (id) => state.motorcycles.find((m) => m.id === id),
    }),
    [state.motorcycles, add, update, remove],
  );

  return <MotorcycleContext.Provider value={value}>{children}</MotorcycleContext.Provider>;
}

// Orice ecran scrie: const { motorcycles, add } = useMotorcycles();
export function useMotorcycles() {
  const store = useContext(MotorcycleContext);
  if (!store) throw new Error('useMotorcycles must be used inside MotorcycleProvider');
  return store;
}
