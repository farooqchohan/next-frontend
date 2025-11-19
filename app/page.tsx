'use client';
import { useState, useEffect } from 'react';

const COLORS = ['red', 'yellow', 'green', 'blue', 'pink', 'grey'] as const;

interface Box {
  id: number;
  height: number;
  width: number;
  color: string;
  created_at?: string;
  updated_at?: string;
}

type Color = typeof COLORS[number];

export default function Home() {
  const [boxes, setBoxes] = useState<Box[]>([]);
  const [displayColors, setDisplayColors] = useState<Color[]>([...COLORS]);
  const [currentOrder, setCurrentOrder] = useState<Color[]>([...COLORS]);

  useEffect(() => {
    fetchBoxes();
    const interval = setInterval(fetchBoxes, 6000);
    return () => clearInterval(interval);
  }, []);

  const fetchBoxes = async () => {
    try {
      const response = await fetch('http://localhost:8000/api/boxes');
      const data: Box[] = await response.json();
      setBoxes(data);
    } catch (error) {
      console.error('Error fetching boxes:', error);
    }
  };

  const handleShuffleColors = async () => {
    try {
      const response = await fetch('http://localhost:8000/api/boxes/shuffle', {
        method: 'POST',
      });
      const data = await response.json();
      setDisplayColors(data.colors);
      setCurrentOrder(data.colors);
    } catch (error) {
      console.error('Error shuffling colors:', error);
    }
  };

  const handleSortBoxes = () => {
    const sortedBoxes = [...boxes].sort((a, b) => {
      return currentOrder.indexOf(a.color as Color) - currentOrder.indexOf(b.color as Color);
    });
    setBoxes(sortedBoxes);
  };

  return (
    <div className="p-5 font-sans">
      <h1 className="text-2xl font-bold mb-4">Box Generator</h1>
      <div className="mb-5">
        <h3 className="text-lg font-semibold mb-2">Color Array:</h3>
        <div className="flex gap-2 mb-3 flex-wrap">
          {displayColors.map((color, index) => (
            <div
              key={index}
              className="px-3 py-2 rounded font-bold capitalize"
              style={{
                backgroundColor: color,
                color: ['yellow', 'pink'].includes(color) ? 'black' : 'white',
              }}
            >
              {color}
            </div>
          ))}
        </div>
      </div>

      <div className="mb-5 flex gap-3 flex-wrap">
        <button
          onClick={handleShuffleColors}
          className="px-4 py-2 bg-blue-500 text-white rounded cursor-pointer hover:bg-blue-600 transition-colors"
        >
          Shuffle Colors
        </button>
        <button
          onClick={handleSortBoxes}
          className="px-4 py-2 bg-green-500 text-white rounded cursor-pointer hover:bg-green-600 transition-colors"
        >
          Sort Boxes
        </button>
      </div>

      <div className="mt-5">
        <h3 className="text-lg font-semibold mb-2">Boxes ({boxes.length}):</h3>
        <div className="flex flex-wrap gap-3 mt-3">
          {boxes.map((box) => (
            <div
              key={box.id}
              className="flex items-center justify-center border border-gray-800 font-bold capitalize"
              style={{
                height: `${box.height}px`,
                width: `${box.width}px`,
                backgroundColor: box.color,
                color: ['yellow', 'pink'].includes(box.color) ? 'black' : 'white',
              }}
            >
              {box.color}
            </div>
          ))}
        </div>
      </div>

      <div className="mt-5 p-3 bg-gray-100 rounded">
        <p className="mb-1">
          <strong>Scheduler Status:</strong>{' '}
          {boxes.length >= 16 ? 'Stopped (Email Sent)' : 'Running - Checking every minute'}
        </p>
      </div>
    </div>
  );
}