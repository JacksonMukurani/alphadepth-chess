import React from 'react'; 
import ChessBoard from './ChessBoard'; 
import { Analytics } from '@vercel/analytics/react';
 
function App() { 
  return (
    <div>
      <h1>?? AlphaDepth Chess Analysis</h1>
      <ChessBoard />
      <Analytics />
    </div>
  ); 
} 
 
export default App; 
