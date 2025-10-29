import { useState } from "react";
import CreateTaskList from "./components/CreateTaskList";
import TaskList from "./components/TaskList";
import './App.css';


export default function App() {
  const [lists, setLists] = useState([]);

  function handleAddList(newList) {
    setLists(prev => [...prev, newList]);
  }

  function handleUpdateList(updatedList) {
    setLists(prev => prev.map(l => (l.id === updatedList.id ? updatedList : l)));
  }

  function handleDeleteList(listId) {
    setLists(prev => prev.filter(l => l.id !== listId));
  }

  return (
    <div className="app-container">
      
      <h1 className="header-logo"> 🏁 FinishLine 🏁</h1>

      <CreateTaskList onAddList={handleAddList} />

      <section className="list-display">
        {lists.map((list) => (
          <TaskList
            key={list.id}
            list={list}
            onUpdateList={handleUpdateList}
            onDeleteList={handleDeleteList}
          />
        ))}
      </section>
    </div>
  );
}
