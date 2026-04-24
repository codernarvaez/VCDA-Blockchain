import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom';
import App from './App';

// Mock Web3 y el contrato importado para evitar la conexión real durante las pruebas
jest.mock('./contracts/StorageCAD.json', () => ({
  abi: [],
  networks: {
    '11155111': {
      address: '0x1234567890123456789012345678901234567890'
    }
  }
}));

jest.mock('./getWeb3', () => () => Promise.resolve({
  eth: {
    getAccounts: () => Promise.resolve(['0x123']),
    net: { getId: () => Promise.resolve(11155111) },
    Contract: jest.fn().mockImplementation(() => ({
      methods: {
        owner: () => ({ call: () => Promise.resolve('0x123') }),
        numbersCADs: () => ({ call: () => Promise.resolve(1) }),
        findHash: () => ({ call: () => Promise.resolve(false) }),
        registerCAD: () => ({ send: () => Promise.resolve(true) }),
        validateCAD: () => ({ call: () => Promise.resolve(true) })
      }
    })),
    getBalance: () => Promise.resolve('1000000000000000000')
  },
  utils: {
    fromWei: () => '1'
  }
}));

describe('Pruebas unitarias a: <App />', () => {
  test('Renderizar <App /> y mostrar título', async () => {
    render(<App />);
    expect(await screen.findByText(/Validación de autenticidad de los certificados académicos digitales/i)).toBeInTheDocument();
  });

});
