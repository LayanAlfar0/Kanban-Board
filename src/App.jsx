import KanbanBoard from '../src/components/KanbanBoard';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

function App() {
  return(
    <>
      <KanbanBoard />
      <ToastContainer position="bottom-right" autoClose={3000} />
    </>
  );
  
}

export default App;
