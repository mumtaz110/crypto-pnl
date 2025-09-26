import { useState } from 'react';

export default function Home() {
  const [entryPrice, setEntryPrice] = useState('');
  const [exitPrice, setExitPrice] = useState('');
  const [positionSize, setPositionSize] = useState('');
  const [leverage, setLeverage] = useState('');
  const [direction, setDirection] = useState('long');
  const [result, setResult] = useState(null);

  const calculatePnL = () => {
    const entry = parseFloat(entryPrice);
    const exit = parseFloat(exitPrice);
    const size = parseFloat(positionSize);
    const lev = parseFloat(leverage);

    if (isNaN(entry) || isNaN(exit) || isNaN(size) || isNaN(lev)) {
      alert('Please enter valid numbers');
      return;
    }

    let pnl = 0;
    if (direction === 'long') {
      pnl = (exit - entry) * size * lev / entry;
    } else {
      pnl = (entry - exit) * size * lev / entry;
    }

    const roi = (pnl / (size)) * 100;

    setResult({
      pnl: pnl.toFixed(2),
      roi: roi.toFixed(2),
    });
  };

  return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="bg-white shadow-md rounded-2xl p-8 w-full max-w-md">
        <h1 className="text-2xl font-bold text-center mb-6">📊 PnL Leverage Calculator</h1>
        <div className="space-y-4">
          <div>
            <label className="block mb-1">Entry Price</label>
            <input type="number" value={entryPrice} onChange={e => setEntryPrice(e.target.value)}
              className="w-full border rounded-md p-2" />
          </div>
          <div>
            <label className="block mb-1">Exit Price</label>
            <input type="number" value={exitPrice} onChange={e => setExitPrice(e.target.value)}
              className="w-full border rounded-md p-2" />
          </div>
          <div>
            <label className="block mb-1">Position Size ($)</label>
            <input type="number" value={positionSize} onChange={e => setPositionSize(e.target.value)}
              className="w-full border rounded-md p-2" />
          </div>
          <div>
            <label className="block mb-1">Leverage (x)</label>
            <input type="number" value={leverage} onChange={e => setLeverage(e.target.value)}
              className="w-full border rounded-md p-2" />
          </div>
          <div>
            <label className="block mb-1">Direction</label>
            <select value={direction} onChange={e => setDirection(e.target.value)}
              className="w-full border rounded-md p-2">
              <option value="long">Long</option>
              <option value="short">Short</option>
            </select>
          </div>
          <button onClick={calculatePnL}
            className="w-full bg-blue-600 text-white p-2 rounded-md hover:bg-blue-700">
            Calculate PnL
          </button>
        </div>
        {result && (
          <div className="mt-6 p-4 bg-slate-100 rounded-md">
            <p><strong>Profit/Loss (PnL):</strong> ${result.pnl}</p>
            <p><strong>ROI:</strong> {result.roi}%</p>
          </div>
        )}
      </div>
    </div>
  );
}
